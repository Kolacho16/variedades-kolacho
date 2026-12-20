import { mkdir, copyFile, rm } from 'node:fs/promises';
const files=['index.html','manifest.webmanifest','icon.svg','sw.js','auth.js','supabase-config.js','catalog.js'];
await rm(new URL('./www',import.meta.url),{recursive:true,force:true});
await mkdir(new URL('./www',import.meta.url),{recursive:true});
for(const file of files) await copyFile(new URL('./'+file,import.meta.url),new URL('./www/'+file,import.meta.url));
console.log('MUSI K web assets copied to www/');
