// Synthetic image backup format, not a production backup/restore tool.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
export const jpegLimit=5*1024*1024;
export const imageDigest=bytes=>createHash('sha256').update(bytes).digest('hex');
export function createManifest(key,bytes){
 assert(/^[a-f0-9]{32}\.jpg$/.test(key),'Invalid synthetic JPEG key');
 assert(Buffer.isBuffer(bytes)&&bytes.length>=4&&bytes.length<=jpegLimit&&bytes[0]===255&&bytes[1]===216&&bytes.at(-2)===255&&bytes.at(-1)===217,'Invalid JPEG envelope');
 return {format:'TBB16_SYNTHETIC_JPEG_BACKUP',key,contentType:'image/jpeg',bytes:bytes.length,sha256:imageDigest(bytes)};
}
export function verifyBackup(manifest,bytes,expectedKey){
 assert(manifest&&manifest.key===expectedKey,'Unexpected key');
 const computed=createManifest(expectedKey,bytes);
 for(const field of ['format','key','contentType','bytes','sha256'])assert.equal(manifest[field],computed[field],field+' mismatch');
 return computed;
}
