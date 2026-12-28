import { cp, mkdir } from 'node:fs/promises';
await mkdir('_site',{recursive:true});
for(const name of ['index.html','assets','sfondo','sound']) {
  await cp(name,'_site/'+name,{recursive:true});
}
