import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm,readFile} from 'node:fs/promises';
import {existsSync,readFileSync} from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {discoverPg,cleanEnv,localPsqlArgs,sequence,executePg} from '../tools/tbb08-postgres.mjs';

test('only complete existing PostgreSQL binary set accepted; Windows paths supported',()=>{
 const dir='C:\\Program Files\\PostgreSQL\\17\\bin';
 const args={platform:'win32',env:{PATH:dir},exists:p=>p.startsWith(dir+'\\')};
 const found=discoverPg(args);assert.equal(found.psql,dir+'\\psql.exe');
 assert.equal(discoverPg({...args,exists:p=>p.startsWith(dir+'\\')&&!p.endsWith('initdb.exe')}),null);
 assert.equal(discoverPg({...args,env:{PATH:dir,TBB_PG_BIN:'C:\\missing'}}),null);
 assert.throws(()=>discoverPg({...args,env:{TBB_PG_BIN:'bin'}}),/absolute/);
});
test('no PG, Supabase or DATABASE_URL environment is inherited',()=>{
 assert.deepEqual(cleanEnv({PATH:'/usr/bin',PGHOST:'remote',PGOPTIONS:'bad',PGPASSWORD:'PRIVATE',DATABASE_URL:'remote',SUPABASE_SERVICE_ROLE_KEY:'PRIVATE',SystemRoot:'C:\\Windows'}),{PATH:'/usr/bin',SystemRoot:'C:\\Windows'});
});
test('connections pinned to loopback, generated test identity and psql startup files disabled',()=>{
 const args=localPsqlArgs(54321,'tbb_lab_000000000000',['-c','show server_version']);
 assert.deepEqual(args.slice(0,12),['-X','-w','-v','ON_ERROR_STOP=1','-h','127.0.0.1','-p','54321','-U','tbb_lab_000000000000','-d','postgres']);
 assert.throws(()=>localPsqlArgs(5432,'postgres'),/database user/);
 assert.throws(()=>localPsqlArgs(0,'tbb_lab_000000000000'),/port/);
});
test('SQL sequence is explicit, complete, ordered and excludes production/notification deployment',()=>{
 assert.deepEqual(sequence.map(x=>x[1]),[
  'tools/tbb08-postgres-fixture.sql','supabase/setup.sql','supabase/messages.sql','supabase/notifications.sql',
  'supabase/staged/tbb02_catalog.sql','supabase/staged/tbb02_notify.sql','supabase/staged/tbb02_activate.sql',
  'supabase/staged/tbb12_message_rate.sql','supabase/staged/tbb13_photo_owner.sql','tests/tbb02-catalog.test.sql','tests/tbb08-integration.test.sql','tests/tbb12-rate.test.sql','supabase/staged/tbb18_photo_retirement.sql','tests/tbb18-retirement.test.sql'
 ]);
 for(const [,file] of sequence)assert(existsSync(new URL('../'+file,import.meta.url)));
});
test('integration SQL requires disposable fixture marker, uses transaction rollback and 26 named assertions',()=>{
 const sql=readFileSync(new URL('tbb08-integration.test.sql',import.meta.url),'utf8');
 assert.match(sql,/begin;[\s\S]*TBB08_DISPOSABLE_CLUSTER_REQUIRED/);
 assert.match(sql,/rollback;\s*$/);
 assert.equal([...sql.matchAll(/(?:select|perform) tbb08_assert\.ok\(/g)].length,26);
 assert.match(sql,/set local role anon/);
 assert.match(sql,/set local role authenticated/);
 assert.match(sql,/set local role service_role/);
});
test('runner checks new data_directory before applying any fixture or staged SQL',()=>{
 const s=readFileSync(new URL('../tools/tbb08-postgres.mjs',import.meta.url),'utf8');
 assert(s.indexOf('normalizeDir(identity[1])!==normalizeDir(cluster)')<s.indexOf('for(const [name,file] of sequence)'));
 assert.match(s,/randomBytes\(32\)/);assert.match(s,/'scram-sha-256'/);assert.match(s,/'127\.0\.0\.1'/);
 assert.match(s,/pg_ctl,\['-D',cluster,'-m','fast'/);
});
test('no installed database returns BLOCKED, with no SQL steps or synthetic results',async()=>{
 const dir=await mkdtemp(path.join(os.tmpdir(),'tbb08-blocked-'));
 try{
  const report=await executePg({binaries:null,outputDir:dir});
  assert.equal(report.status,'BLOCKED');assert.equal(report.steps.length,0);
  assert.equal(report.sqlAssertions.length,0);assert.match(report.reason,/no software download/);
  assert.deepEqual(JSON.parse(await readFile(path.join(dir,'tbb08-postgres-evidence.json'),'utf8')),report);
 }finally{await rm(dir,{recursive:true,force:true})}
});
