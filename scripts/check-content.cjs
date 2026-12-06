// Render every article in both languages without a browser, then check output links/assets.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),dist=path.join(root,'dist');
const elements=new Map();
function element(key){if(!elements.has(key))elements.set(key,{value:'',innerHTML:'',textContent:'',dataset:{},classList:{toggle(){},remove(){},contains(){return false}},setAttribute(){},querySelectorAll(){return []},focus(){},scrollIntoView(){}});return elements.get(key);}
const document={documentElement:{dataset:{},lang:''},title:'',activeElement:{tagName:'BODY'},querySelector:element,querySelectorAll(){return []},getElementById:element,addEventListener(){}};
const context={window:{addEventListener(){},scrollTo(){}},document,location:{hash:'#/home'},localStorage:{getItem(){return null},setItem(){}},setInterval(){},Intl,console};
vm.createContext(context);vm.runInContext(fs.readFileSync(path.join(dist,'data.js'),'utf8'),context);vm.runInContext(fs.readFileSync(path.join(dist,'app.js'),'utf8'),context);
const db=context.window.ESB;
assert.equal(Object.keys(db.articles).length,67);
assert.equal(db.recipes.filter(r=>r.kind==='alchemy').length,9);
assert.equal(db.recipes.length,42);
assert.equal(db.articles.grimoire.magicCost,95);assert.equal(db.articles.golem_fist.magicCost,90);assert.equal(db.articles.copper_bow.durability,448);
assert.equal(db.articles.rustling.forms.length,2);
const alchemy=db.recipes.find(r=>r.result==='alchemy_table');assert.equal(alchemy.variants.length,14);assert(alchemy.variants.some(g=>g.includes('live_spruce_planks')));
for(const [id,a] of Object.entries(db.articles)){
 assert.notEqual(a.category,'advancements');
 for(const other of a.related)assert(db.articles[other],`${id}: ${other}`);
 for(const lang of ['ru','en']){
  const html=vm.runInContext(`lang=${JSON.stringify(lang)};article(${JSON.stringify(id)})`,context);
  assert(!html.includes('undefined')&&!html.includes('\uFFFD'),id+' '+lang);
  for(const match of html.matchAll(/href="#\/article\/([^"#]+)"/g))assert(db.articles[match[1]],id+' -> '+match[1]);
  for(const match of html.matchAll(/(?:src|href)="(assets\/[^"#]+)"/g))assert(fs.existsSync(path.join(dist,match[1])),id+' asset '+match[1]);
 }
}
for(const [id,item] of Object.entries(db.items))for(const key of ['image','chargedImage','cardImage','activeImage'])if(item[key])assert(fs.existsSync(path.join(dist,item[key])),id+' '+key);
for(const recipe of db.recipes){
 for(const grid of recipe.variants||[recipe.grid])for(const id of grid)if(id)assert(db.items[id],id);
 if(recipe.kind==='alchemy'){assert.equal(recipe.input.count,16);assert.equal(recipe.count,16);}
}
// Swapping recipe variants must retain reverse links for every supported ingredient.
assert(vm.runInContext(`recipeUses(recipes.find(r=>r.result==='alchemy_table'),'live_spruce_planks')`,context));
for(const language of ['ru','en'])for(const page of ['home','blocks','itemList','mobList','mechanicList','install','updates']){
 const html=vm.runInContext(`lang=${JSON.stringify(language)};${page}()`,context);assert(!html.includes('undefined'),page);
}
console.log('PASS: 134 bilingual article renders; 42 recipes; internal links, asset paths, new stats and variant ingredients.');
