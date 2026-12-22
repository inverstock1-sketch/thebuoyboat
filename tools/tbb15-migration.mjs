// Invoked ONLY by executePg after cluster identity verification. No connection strings,
// external services, real accounts, backups of production, or in-place downgrade.
import assert from 'node:assert/strict';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
export const migrationFiles=Object.freeze(['tbb02_catalog','tbb02_notify','tbb02_activate','tbb12_message_rate','tbb13_photo_owner','tbb18_photo_retirement'].map(x=>'supabase/staged/'+x+'.sql'));
const tables=['auth.users','public.sellers','public.profiles_private','public.conversations','public.messages','public.notify_prefs','public.push_subscriptions','public.notify_email_log','public.push_config','public.admins','storage.buckets','storage.objects'];
export const snapshotSql='select jsonb_build_object('+tables.map(t=>"'"+t+"',(select coalesce(jsonb_agg(to_jsonb(v) order by to_jsonb(v)::text),'[]'::jsonb) from "+t+" v)").join(',')+')';
const schemaSql="select jsonb_build_object('policies',(select jsonb_agg(to_jsonb(p) order by schemaname,tablename,policyname) from pg_policies p where schemaname in ('public','storage')),'realtime',(select jsonb_agg(to_jsonb(p) order by schemaname,tablename) from pg_publication_tables p where pubname='supabase_realtime'),'anonRaw',has_table_privilege('anon','public.sellers','select'),'catalog',to_regclass('public.seller_catalog')::text,'private_schema',to_regnamespace('tbb_private')::text)";
const sha=b=>createHash('sha256').update(b).digest('hex');
export async function runMigrationRehearsal({root,temp,psqlDb,backup,restore,onPass}){
 const scope='Native disposable PostgreSQL; synthetic database rows and photo metadata only. No real Storage objects, Supabase project, auth sessions or production rollback.';
 const report={name:'TBB-15 isolated migration and backup restore',scope,status:'FAIL',checks:[],timingsMs:[],backupSha256:null};
 const check=(ok,name)=>{assert(ok,name);report.checks.push(name);onPass(name)};
 const must=(r,label)=>{if(r.exit!==0)throw Error(label+' failed: '+(r.error||r.stderr||r.stdout).slice(-1000));return r.stdout.trim()};
 const query=(db,sql)=>must(psqlDb(db,['-A','-t','-q','-c',sql]),'Query '+db);
 const exec=(db,sql)=>must(psqlDb(db,['-c',sql]),'SQL '+db);
 const apply=(db,file)=>must(psqlDb(db,['-f',path.join(root,file)]),file);
 try{
  const empty=path.join(temp,'tbb15-empty.dump'),saved=path.join(temp,'tbb15-legacy.dump');
  must(backup('postgres',empty),'Backup original empty fixture');
  exec('postgres','create database tbb_migration template template0');
  must(restore('tbb_migration',empty),'Restore empty source');
  apply('tbb_migration','tools/tbb15-migration-seed.sql');
  const before=query('tbb_migration',snapshotSql),schema=query('tbb_migration',schemaSql),rows=JSON.parse(before);
  report.baselineCounts=Object.fromEntries(tables.map(t=>[t,rows[t].length]));
  report.beforeSha256=sha(before);
  check(rows['auth.users'].length===3&&rows['public.sellers'].length===1&&rows['public.messages'].length===1&&rows['storage.objects'].length===1,'Legacy fixture contains users, listings, messages and photo metadata');
  check(JSON.parse(schema).anonRaw===true,'Legacy anonymous raw permission reproduced in synthetic clone');
  must(backup('tbb_migration',saved),'Backup populated legacy fixture');
  report.backupSha256=sha(await readFile(saved));
  check(report.backupSha256.length===64,'Populated database backup produced and fingerprinted');
  const bad=psqlDb('tbb_migration',['-f',path.join(root,migrationFiles[2])]);
  check(bad.exit!==0&&bad.stderr.includes('catalog_missing')&&query('tbb_migration',schemaSql)===schema&&query('tbb_migration',snapshotSql)===before,'Out-of-order activation rejected without changing baseline');
  for(const file of migrationFiles){const start=Date.now();apply('tbb_migration',file);report.timingsMs.push({file,ms:Date.now()-start})}
  const after=query('tbb_migration',snapshotSql);report.afterSha256=sha(after);
  check(after===before,'All twelve legacy tables preserved byte-equivalent JSON rows after migration');
  const publicCatalog=query('tbb_migration',"set role anon; select data::text from public.seller_catalog;");
  check(['legacy-pump','legacy-boat','legacy-rental','legacy-biz'].every(x=>publicCatalog.includes(x))&&!publicCatalog.includes('PRIVATE_TBB15'),'Projected catalogue retains four listing categories without private marker');
  const denied=psqlDb('tbb_migration',['-A','-t','-q','-c','set role anon; select data from public.sellers;']);
  check(denied.exit!==0&&denied.stderr.includes('permission denied'),'Anonymous raw seller read denied after upgrade');
  check(query('tbb_migration',"select (select count(*) from tbb_private.message_rate_state where sender_id='00000000-0000-4000-8000-000000001502')||'|'||has_table_privilege('anon','public.seller_catalog','select')||'|'||(select count(*) from pg_publication_tables where pubname='supabase_realtime' and tablename='sellers')")==='1|true|0','Recent message ledger seeded and raw realtime removed');
  // Restore into a separate private database, never overwrite upgraded data or re-enable legacy permissions on a prepared public endpoint.
  exec('postgres','create database tbb_recovery template template0');
  must(restore('tbb_recovery',saved),'Restore populated backup into separate offline recovery DB');
  const recovered=query('tbb_recovery',snapshotSql);report.recoveredSha256=sha(recovered);
  check(recovered===before&&query('tbb_recovery',schemaSql)===schema,'Restored independent database exactly matches legacy rows and inspected policy/realtime state');
  check(query('tbb_migration',snapshotSql)===after&&JSON.parse(query('tbb_migration',schemaSql)).anonRaw===false&&query('postgres','select count(*) from auth.users')==='0','Recovery did not revert secured candidate or modify original empty fixture');
  report.status='PASS';
 }catch(e){report.reason=e.message.slice(0,1500)}
 return report;
}
