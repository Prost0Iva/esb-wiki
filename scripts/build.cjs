const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=file=>JSON.parse(fs.readFileSync(path.join(root,'content',file),'utf8'));
const catalog=read('catalog.json');
const articles=Object.assign({},...['articles.json','mobs.json','bosses.json','items.json','mechanics.json','structures.json','release-0.0.2.json'].map(read));
fs.mkdirSync(path.join(root,'dist'),{recursive:true});
fs.writeFileSync(path.join(root,'dist/data.js'),'window.ESB = '+JSON.stringify({...catalog,articles},null,2)+';','utf8');
console.log(`Built ${Object.keys(articles).length} bilingual articles and ${catalog.recipes.length} recipes.`);
