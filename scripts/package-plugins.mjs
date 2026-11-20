import { readdir, readFile, mkdir, writeFile, lstat } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const pkg=JSON.parse(await readFile(join(root,'package.json'),'utf8'));
const entries=[];
async function collect(directory) {
  for(const entry of (await readdir(directory,{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))) {
    const path=join(directory,entry.name);
    if(entry.isSymbolicLink()) throw new Error(`Refusing symlink: ${path}`);
    if(entry.isDirectory()) await collect(path);
    else if(entry.isFile()) entries.push({name:relative(root,path).replaceAll('\\','/'),bytes:await readFile(path)});
  }
}
await collect(join(root,'skills','smellcheck'));
for(const name of (await readdir(join(root,'rules'))).filter(name=>name.endsWith('.md'))) {
  const bundled=entries.find(entry=>entry.name===`skills/smellcheck/rules/${name}`);
  const canonical=await readFile(join(root,'rules',name));
  if(!bundled || bundled.bytes.toString('utf8').replace(/\r\n/g,'\n')!==canonical.toString('utf8').replace(/\r\n/g,'\n')) throw new Error(`Bundled rules are stale: ${name}. Run scripts/sync-skill-static.mjs before packaging.`);
}
for(const required of ['SKILL.md','LICENSE','rules/core.md','rules/audit.md','rules/claims.md']) {
  if(!entries.some(entry=>entry.name===`skills/smellcheck/${required}`)) throw new Error(`Missing bundled resource: ${required}`);
}
const description='Revise padded or AI-sounding prose while preserving the writer’s facts, meaning, and voice. For emails, posts, pages, essays, and other drafts.';
const common={name:'smellcheck',version:pkg.version,description,author:{name:'Catalyst Forge LLC',url:'https://catalystforge.com'},homepage:'https://smellcheck.dev',repository:'https://github.com/Catalyst-Forge-LLC/smellcheck',license:'MIT'};
const manifest={
  $schema:'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json',...common,
  extensions:{'com.openai':{interface:{displayName:'Smell Check',shortDescription:'Clear prose. Your voice.',longDescription:description+' Returns revised prose; asks for missing facts instead of inventing them. Does not identify whether a human or AI wrote a passage.',developerName:'Catalyst Forge LLC',category:'Productivity',capabilities:[],websiteURL:'https://smellcheck.dev',supportURL:'https://github.com/Catalyst-Forge-LLC/smellcheck/issues',defaultPrompt:'Use Smell Check on this draft. Keep my facts and voice; ask about missing facts.',composerIcon:'assets/logo.png',logo:'assets/logo.png'}}}
};
entries.push({name:'plugin.json',bytes:Buffer.from(JSON.stringify(manifest,null,2)+'\n')});
entries.push({name:'.claude-plugin/plugin.json',bytes:Buffer.from(JSON.stringify(common,null,2)+'\n')});
entries.push({name:'LICENSE',bytes:await readFile(join(root,'LICENSE'))});
const logo=join(root,'site/static/logo.png');
if(!(await lstat(logo)).isFile()) throw new Error('Missing logo');
entries.push({name:'assets/logo.png',bytes:await readFile(logo)});
entries.push({name:'README.md',bytes:Buffer.from('# Smell Check\n\n'+description+'\n\nUse the installed smellcheck skill on a named file or pasted text. The rules are bundled. No MCP server, API key, or product runtime is required.\n\nSource and examples: https://smellcheck.dev\n\nThis package is generated from the product repository; edit that source and rebuild.\n')});
entries.sort((a,b)=>a.name<b.name?-1:a.name>b.name?1:0);

// Stored ZIP with stable timestamps; no archiver dependency or external process.
function crc32(bytes) {let crc=0xffffffff;for(const byte of bytes){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}return (crc^0xffffffff)>>>0;}
const chunks=[],central=[];let offset=0;
for(const entry of entries) {
  const name=Buffer.from(entry.name),crc=crc32(entry.bytes),local=Buffer.alloc(30),record=Buffer.alloc(46);
  local.writeUInt32LE(0x04034b50,0);local.writeUInt16LE(20,4);local.writeUInt16LE(0x800,6);local.writeUInt16LE(33,12);
  local.writeUInt32LE(crc,14);local.writeUInt32LE(entry.bytes.length,18);local.writeUInt32LE(entry.bytes.length,22);local.writeUInt16LE(name.length,26);
  record.writeUInt32LE(0x02014b50,0);record.writeUInt16LE(20,4);record.writeUInt16LE(20,6);record.writeUInt16LE(0x800,8);record.writeUInt16LE(33,14);
  record.writeUInt32LE(crc,16);record.writeUInt32LE(entry.bytes.length,20);record.writeUInt32LE(entry.bytes.length,24);record.writeUInt16LE(name.length,28);record.writeUInt32LE(offset,42);
  chunks.push(local,name,entry.bytes);central.push(record,name);offset+=local.length+name.length+entry.bytes.length;
}
const directory=Buffer.concat(central),end=Buffer.alloc(22);
end.writeUInt32LE(0x06054b50,0);end.writeUInt16LE(entries.length,8);end.writeUInt16LE(entries.length,10);end.writeUInt32LE(directory.length,12);end.writeUInt32LE(offset,16);
const zip=Buffer.concat([...chunks,directory,end]);
const output=join(root,'dist/plugins');await mkdir(output,{recursive:true});
const filename=`smellcheck-${pkg.version}.zip`,zipHash=createHash('sha256').update(zip).digest('hex');
await writeFile(join(output,filename),zip);
await writeFile(join(output,'manifest.json'),JSON.stringify({version:pkg.version,archive:filename,sha256:zipHash,submissionState:'prepared-not-submitted',files:entries.map(entry=>({path:entry.name,sha256:createHash('sha256').update(entry.bytes).digest('hex')}))},null,2)+'\n');
console.log(`${join(output,filename)}\nSHA256 ${zipHash}\n${entries.length} files; prepared, not submitted or host-certified.`);
