import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createManifest,verifyBackup,imageDigest} from '../tools/tbb16-storage-recovery.mjs';
test('synthetic backup validates key, JPEG envelope, byte count, digest and tampering',()=>{
 const key='a'.repeat(32)+'.jpg',bytes=Buffer.from([255,216,12,34,255,217]),m=createManifest(key,bytes);
 assert.equal(m.sha256,imageDigest(bytes));assert.deepEqual(verifyBackup(m,bytes,key),m);
 const changed=Buffer.from(bytes);changed[2]=13;assert.throws(()=>verifyBackup(m,changed,key),/sha256/);
 assert.throws(()=>verifyBackup(m,bytes,'b'.repeat(32)+'.jpg'),/key/);
 assert.throws(()=>createManifest('../anything.jpg',bytes),/key/);
 assert.throws(()=>createManifest(key,Buffer.from('not jpeg')),/JPEG/);
});
