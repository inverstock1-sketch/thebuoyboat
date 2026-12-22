import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {migrationFiles,snapshotSql} from '../tools/tbb15-migration.mjs';
import {permitOrigin,expectedWebkit,sizes,executeWebkit} from '../tools/tbb15-webkit.mjs';
test('rehearsal uses explicit ordered migrations and fingerprints twelve legacy tables',()=>{
 assert.equal(migrationFiles.length,6);assert.match(migrationFiles[0],/catalog/);assert.match(migrationFiles[2],/activate/);assert.match(migrationFiles[4],/photo_owner/);assert.match(migrationFiles[5],/photo_retirement/);
 for(const table of ['auth.users','public.sellers','public.messages','storage.objects','public.push_subscriptions'])assert(snapshotSql.includes(table));
 assert.equal((snapshotSql.match(/jsonb_agg\(/g)||[]).length,12);
});
test('WebKit is distinct from physical Safari and fails closed without browser runtime',async()=>{
 const o='http://127.0.0.1:49152';assert(permitOrigin(o+'/x',o));assert(!permitOrigin('https://example.com',o));assert(!permitOrigin('http://127.0.0.1:49153',o));
 assert.equal(expectedWebkit,13);assert.equal(sizes.length,4);
 const r=await executeWebkit({});assert.equal(r.status,'BLOCKED');assert.equal(r.checks.length,0);
});

test('noninteractive toast cannot trap pointer or touch events over modal controls',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
 const asset=html.match(/href="(\/assets\/tbb-main\.[a-f0-9]+\.css)"/)[1];
 const css=readFileSync(new URL('..'+asset,import.meta.url),'utf8');
 assert.match(css,/\.toast\{[^}]*pointer-events:none/);
});
