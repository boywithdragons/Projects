import {readFile,writeFile,mkdir,cp} from 'node:fs/promises';
const projects=JSON.parse(await readFile('data/projects.json','utf8'));
const facts=JSON.parse(await readFile('data/repositories.json','utf8').catch(()=>'{"repositories":[]}'));
const archive=facts.repositories.filter(r=>r.name!=='Portfolio'&&r.name!=='Project'&&r.size>0&&!projects.some(p=>p.repo.toLowerCase()===r.name.toLowerCase())).map(r=>({id:r.name.toLowerCase(),title:r.name.replaceAll('-',' '),repo:r.name,category:'Repository',summary:r.description||'Explore the source repository and its documentation for the current implementation.',languages:r.language?[r.language]:[],tech:[],status:'Repository'}));
await mkdir('dist',{recursive:true});
await cp('src','dist',{recursive:true});
await writeFile('dist/projects-data.json',JSON.stringify({featured:projects,archive}));
for(const route of ['projects',...projects.map(p=>`projects/${p.id}`)]){await mkdir(`dist/${route}`,{recursive:true});await writeFile(`dist/${route}/index.html`,await readFile('src/index.html'));}
await writeFile('dist/404.html',await readFile('src/index.html'));
console.log(`Built ${projects.length} featured and ${archive.length} archive projects`);
