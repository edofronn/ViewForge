import { readdir, writeFile, mkdir } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
const root=resolve(process.argv[2] || '.');
async function list(folder, extensions) {
  const dir=resolve(root,folder);
  await mkdir(dir,{recursive:true});
  const entries=await readdir(dir,{withFileTypes:true});
  return entries.filter(e=>e.isFile() && extensions.includes(extname(e.name).toLowerCase()))
    .map(e=>e.name).sort((a,b)=>a.localeCompare(b));
}
const manifest={
  backgrounds:await list('sfondo',['.mp4','.webm','.mov']),
  sounds:await list('sound',['.mp3','.wav','.m4a','.ogg'])
};
await writeFile(resolve(root,'media.json'),JSON.stringify(manifest,null,2)+'\n');
console.log('Libreria aggiornata:',manifest.backgrounds.length,'video,',manifest.sounds.length,'suoni');
