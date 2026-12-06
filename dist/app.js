const $=s=>document.querySelector(s), db=window.ESB;
let lang='en';try{lang=localStorage.getItem('esb-lang')||'en'}catch{}if(!['ru','en'].includes(lang))lang='en';
const t=(ru,en)=>lang==='ru'?ru:en;
const categories=[['items','Предметы','Items','◇','Материалы, оружие и инструменты','Materials, weapons and tools'],['blocks','Блоки','Blocks','▧','Строительство и рабочие станции','Building and crafting stations'],['mobs','Мобы','Mobs','♧','Обитатели мира','Creatures of the world'],['bosses','Боссы','Bosses','♜','Испытания и прогрессия','Challenges and progression'],['structures','Структуры','Structures','⌂','Места для исследования','Places to explore'],['mechanics','Механики','Mechanics','⚙','Как устроен игровой мир','How the game works']];
const name=id=>db.items[id]?.name[lang]||id;
const link=(route,label)=>`<a href="#/${route}">${label}</a>`;
const candySprite=id=>id==='jelly_candy'?' data-candy-sprite="candy"':id==='white_dye'?' data-candy-sprite="dye"':'';
const icon=id=>{
 const item=db.items[id];
 if(!item?.image)return '';
 if(id==='live_spruce_pressure_plate' && item.renderBounds){
  const [x,y,right,bottom]=item.renderBounds,[width,height]=item.renderSize;
  return `<svg class="item-icon" viewBox="${x} ${y} ${right-x} ${bottom-y}" aria-hidden="true" focusable="false"><image href="${item.image}" width="${width}" height="${height}"/></svg>`;
 }
 return `<img${candySprite(id)} class="item-icon" src="${item.image}" alt="">`;
};
const itemLink=id=>link('article/'+id,name(id));
function articleVisual(id){
 const item=db.items[id];
 if(item.renderVariants)return `<div class="render-variants">${item.renderVariants.map(v=>{const [x,y,r,b]=v.bounds,[width,height]=v.size,w=r-x,h=b-y;return `<figure><figcaption>${v.label[lang]}</figcaption><div class="object-view supplied-render"><div class="render-window" style="width:${Math.min(190,190*w/h)}px;aspect-ratio:${w}/${h}"><img src="${v.image}" alt="${v.label[lang]}" style="width:${100*width/w}%;height:${100*height/h}%;left:${-100*x/w}%;top:${-100*y/h}%"></div></div></figure>`}).join('')}</div>`;
 if(!item.cardImage)return `<div class="object-view"><img${candySprite(id)} src="${item.image}" alt="${name(id)}"></div>`;
 const [x,y,right,bottom]=item.renderBounds,[width,height]=item.renderSize,w=right-x,h=bottom-y;
 const image=`<div class="render-window" style="width:${Math.min(210,210*w/h)}px;aspect-ratio:${w}/${h}"><img src="${item.cardImage}" alt="${name(id)}" style="width:${100*width/w}%;height:${100*height/h}%;left:${-100*x/w}%;top:${-100*y/h}%"></div>`;
 return `<div class="object-view supplied-render">${image}</div>${item.activeImage?`<details class="render-active"><summary>${t('Активное состояние','Active state')}</summary><img src="${item.activeImage}" alt="${name(id)} — ${t('активное состояние','active state')}"></details>`:''}`;
}
function slot(id,count=1) {
 const label = id ? `${name(id)}${count>1 ? ` × ${count}` : ''}` : '';
 const content = `${id&&db.items[id]?.image ? `<img${candySprite(id)} src="${db.items[id].image}" alt="${name(id)}">` : ''}${count>1 ? `<b>${count}</b>` : ''}`;
 return id&&db.articles[id] ? `<a class="slot" href="#/article/${id}" title="${label}" aria-label="${label}">${content}</a>` : `<span class="slot"${id ? ` title="${label}"` : ''}>${content}</span>`;
}
function grid(ids){return `<div class="grid">${Array.from({length:9},(_,i)=>slot(ids[i])).join('')}</div>`}
const recipes = db.recipes;
function footer(){return `<footer>Every Single Beast Wiki · ESB 0.0.2 · Minecraft 26.3<br>${t('Не является официальным продуктом Minecraft.','Not an official Minecraft product.')} · <a href="https://github.com/Prost0Iva/rESB" target="_blank" rel="noopener">${t('Исходный код датапака','Datapack source code')} ↗</a></footer>`}
function home(){return `<div class="eyebrow">Every Single Beast</div><div class="title-line"><h1>${t('Вики по датапаку ESB','The ESB datapack wiki')}</h1><span class="tag">0.0.2</span></div><p class="lead">${t('Блоки, существа и новые испытания в мире Minecraft. Всё о содержимом Every Single Beast — в одном справочнике.','Blocks, creatures and new challenges in Minecraft. Your reference for the world of Every Single Beast.')}</p><h2 id="content">${t('Содержимое датапака','Explore the datapack')}</h2><div class="categories">${categories.map(c=>`<a class="category" href="#/${c[0]}"><span class="symbol" aria-hidden="true">${c[3]}</span><span><strong>${t(c[1],c[2])}</strong><small>${t(c[4],c[5])}</small></span><span class="arrow">→</span></a>`).join('')}</div><div class="two-col"><section><h2 id="download">${t('Скачать и установить','Download & install')}</h2><p class="small">Minecraft: Java Edition 26.3<br>Every Single Beast 0.0.2</p><a class="button-link primary" href="https://modrinth.com/datapack/esb/version/0.0.2" target="_blank" rel="noopener">${t('Скачать ESB 0.0.2','Download ESB 0.0.2')} ↗</a>${link('install',t('Инструкция по установке →','Installation guide →'))}</section><section><h2 id="updates">${t('Обновление 0.0.2','Update 0.0.2')}</h2><div class="news"><strong>ESB 0.0.2</strong><p>${t('Версия 0.0.2 вышла 6 декабря 2026 года: Шелест, алхимия, четыре посоха и новые награды.','Version 0.0.2 was released on December 6, 2026: Rustling, alchemy, four staffs and new rewards.')}</p></div>${link('updates',t('История обновлений →','Update history →'))}</section></div><h2 id="about">${t('О Every Single Beast','About Every Single Beast')}</h2><p>${t('Every Single Beast — датапак, в основе которого развитие через сражения с боссами, новые существа, блоки и предметы для исследования мира Minecraft.','Every Single Beast introduces boss progression, creatures, blocks and items to discover in Minecraft.')}</p>`}
function blocks(){let ids=Object.keys(db.articles).filter(id=>!db.articles[id].category).sort((a,b)=>name(a).localeCompare(name(b),lang));let last='';return `<div class="breadcrumb">${link('home',t('Главная','Home'))} / ${t('Содержимое','Content')}</div><h1>${t('Блоки','Blocks')}</h1><p class="lead">${t('Блоки Every Single Beast в алфавитном порядке.','Every Single Beast blocks in alphabetical order.')}</p><p class="notice">${t('Блоки живой ели, рабочие станции и медные блоки.','Live spruce blocks, workstations and copper blocks.')}</p>${ids.map(id=>{let letter=name(id)[0].toUpperCase(),heading=letter!==last?`<h2 class="letter" id="letter-${letter}">${letter}</h2>`:'';last=letter;return heading+`<ul class="item-list"><li>${icon(id)}${itemLink(id)}</li></ul>`}).join('')}`}
function article(id) {
  const entry = db.articles[id];
  if (!entry) return empty(t('Статья не найдена', 'Article not found'));
  if (entry.forms) return bossFormsArticle(id);
  if (['mobs','bosses'].includes(entry.category)) return mobArticle(id);
  if (entry.category === 'items') return itemArticle(id);
  if (['mechanics','structures'].includes(entry.category)) return mechanicArticle(id);
  const madeBy = recipes.filter(recipe => recipe.result === id);
  const usedBy = recipes.filter(recipe => recipeUses(recipe,id));
  const stationRecipes = recipes.filter(recipe => recipe.station === id);
  const method = madeBy.length ? t('Крафт', 'Crafting') : id === 'live_spruce_log' ? t('Добыча с мобов', 'Mob drops') : id === 'live_spruce_stripped' ? t('Обтёсывание', 'Stripping') : t('Превращение верстака', 'Table transformation');
  return `<div class="breadcrumb">${link('home',t('Главная','Home'))} / ${link('blocks',t('Блоки','Blocks'))} / ${['live_crafting_table','copper_furnace','alchemy_table'].includes(id) ? t('Рабочие станции','Crafting stations') : id.startsWith('live_spruce_') ? t('Живая ель','Live spruce') : t('Медные блоки','Copper blocks')}</div>
    <h1>${name(id)}</h1>
    <aside class="infobox"><h3>${name(id)}</h3>${articleVisual(id)}
      <dl><div><dt>${t('Категория','Category')}</dt><dd>${link('blocks',t('Блоки','Blocks'))}</dd></div>
      <div><dt>${t('Версия датапака','Datapack version')}</dt><dd>0.0.2</dd></div>
      <div><dt>${t('Получение','Obtaining')}</dt><dd>${method}</dd></div>
      ${madeBy.length ? `<div><dt>${t('Выход рецепта','Recipe output')}</dt><dd>${madeBy[0].count}</dd></div>` : ''}</dl></aside>
    <p class="article-summary">${entry.summary[lang]}</p>
    <h2 id="obtaining">${t('Получение','Obtaining')}</h2><p>${entry.obtaining[lang]}</p>
    ${madeBy.length ? `<div class="clear"></div><div class="recipe-variants">${madeBy.map(recipeCard).join('')}</div>` : ''}
    <h2 id="usage">${t('Использование','Usage')}</h2><p>${entry.usage[lang]}</p>
    <div class="clear"></div>
    ${usedBy.length ? `<h2 id="crafting-ingredient">${t('Используется в рецептах','Crafting ingredient')}</h2>${recipeTable(usedBy)}` : ''}
    ${stationRecipes.length ? `<h2 id="station-recipes">${t('Рецепты','Recipes')}</h2><p>${t('На этой странице собраны рецепты предметов и блоков, уже описанных в вики. Список будет дополняться вместе с новыми статьями.','This page lists recipes for items and blocks already documented in the wiki. The list will grow as new articles are added.')}</p>${recipeTable(stationRecipes)}` : ''}
    <h2 id="related">${t('См. также','See also')}</h2><ul class="related-list">${entry.related.map(related => `<li>${icon(related)}${itemLink(related)}</li>`).join('')}</ul>`;
}

function recipeCard(recipe) {
  return `<div class="recipe-box">${recipeDiagram(recipe)}<span class="recipe-arrow" aria-hidden="true">→</span>${slot(recipe.result,recipe.count)}
    <div class="recipe-label">${itemLink(recipe.station)}${recipe.shapeless ? `<br>${t('Рецепт без формы','Shapeless recipe')}` : ''}
    <div class="ingredient-list" data-recipe-ingredients="${recipes.indexOf(recipe)}">${ingredients(recipe)}</div></div></div>`;
}

function ingredients(recipe) {
  const counts = {};
  recipe.grid.filter(Boolean).forEach(id => counts[id] = (counts[id] || 0) + 1);
  if(recipe.kind==='alchemy')counts[recipe.input.id]=recipe.input.count;
  return Object.entries(counts).map(([id,count]) => `${recipe.result==='jelly_candy' && id.endsWith('_dye') ? `<span data-candy-dye-name>${name(id)}</span>` : db.articles[id] ? itemLink(id) : name(id)} × ${count}`).join('<br>');
}

function recipeTable(list) {
  const sorted = [...list].sort((a,b) => name(a.result).localeCompare(name(b.result),lang));
  return `<div class="table-scroll"><table class="recipes"><thead><tr><th scope="col">${t('Результат','Result')}</th><th scope="col">${t('Рецепт','Recipe')}</th><th scope="col">${t('Ингредиенты','Ingredients')}</th></tr></thead><tbody>${sorted.map(recipe => `<tr><td>${itemLink(recipe.result)}<br><span class="small">× ${recipe.count}</span></td><td>${recipeDiagram(recipe)}${recipe.shapeless ? `<span class="small">${t('Без формы','Shapeless')}</span>` : ''}</td><td><div data-recipe-ingredients="${recipes.indexOf(recipe)}">${ingredients(recipe)}</div><br><span class="recipe-label">${itemLink(recipe.station)}</span></td></tr>`).join('')}</tbody></table></div>`;
}

function mobList(category='mobs') {
 const ids=Object.keys(db.articles).filter(id=>db.articles[id].category===category).sort((a,b)=>name(a).localeCompare(name(b),lang));
 const title=category==='bosses'?t('Боссы','Bosses'):t('Мобы','Mobs');
 return `<div class="breadcrumb">${link('home',t('Главная','Home'))} / ${t('Содержимое','Content')}</div><h1>${title}</h1><p class="lead">${category==='bosses'?t('Призыв, атаки и награды за победу над боссами Every Single Beast.','Summoning, attacks and rewards for defeating Every Single Beast bosses.'):t('Существа Every Single Beast: где встречаются, как себя ведут и что с них выпадает.','Every Single Beast creatures: where to find them, how they behave and what they drop.')}</p><ul class="item-list">${ids.map(id=>`<li>${icon(id)}${itemLink(id)}</li>`).join('')}</ul>`;
}
function number(value) { return new Intl.NumberFormat(lang,{maximumFractionDigits:2}).format(value); }
function attackTable(entry) {
 return `<div class="table-scroll"><table class="recipes"><thead><tr><th scope="col">${t('Атака','Attack')}</th><th scope="col">${t('Базовый урон','Base damage')}</th></tr></thead><tbody>${entry.attacks.map(a=>`<tr><th scope="row">${a.name[lang]}</th><td>${number(a.rawDamage)}</td></tr>`).join('')}</tbody></table></div>`;
}
function lootTable(entry) {
 return `<div class="table-scroll"><table class="recipes loot-table"><thead><tr><th scope="col">${t('Предмет','Item')}</th><th scope="col">${t('Количество','Quantity')}</th><th scope="col">${t('Шанс','Chance')}</th></tr></thead><tbody>${entry.loot.map(row=>{const chance=(row.dropChance ?? (row.poolChance*(row.min===0?1-1/(row.max-row.min+1):1)))*100;return `<tr><th scope="row">${lootItemLink(row)}</th><td>${row.min===row.max?row.min:`${row.min}–${row.max}`}</td><td>${number(chance)}%</td></tr>`}).join('')}</tbody></table></div>`;
}
function mobArticle(id) {
 const entry=db.articles[id]; const category=entry.category; const categoryName=category==='bosses'?t('Боссы','Bosses'):t('Мобы','Mobs');
 return `<div class="breadcrumb">${link('home',t('Главная','Home'))} / ${link(category,categoryName)}</div><h1>${name(id)}</h1><aside class="infobox"><h3>${name(id)}</h3>${articleVisual(id)}<dl><div><dt>${t('Категория','Category')}</dt><dd>${link(category,categoryName)}</dd></div><div><dt>${t('Версия датапака','Datapack version')}</dt><dd>0.0.2</dd></div>${entry.health?`<div><dt>${t('Здоровье','Health')}</dt><dd>${entry.health} (${entry.health/2} ♥)</dd></div>`:''}</dl></aside><p class="article-summary">${entry.summary[lang]}</p><h2 id="spawning">${category==='bosses'?t('Призыв','Summoning'):t('Появление','Spawning')}</h2><p>${entry.spawn[lang]}</p><h2 id="behavior">${t('Поведение','Behavior')}</h2><p>${entry.behavior[lang]}</p><div class="clear"></div>${entry.attacks.some(attack=>attack.rawDamage>0)?`<h2 id="combat">${t('Здоровье и урон','Health and damage')}</h2><p>${t('Здоровье','Health')}: <strong>${entry.health}</strong> (${entry.health/2} ♥).</p>${attackTable(entry)}${entry.combatNote?`<p>${entry.combatNote[lang]}</p>`:''}`:''}<h2 id="drops">${t('Добыча','Drops')}</h2>${lootTable(entry)}${entry.variant?`<h2 id="variant">${entry.variant.name[lang]}</h2><p>${entry.variant.note[lang]}</p>${lootTable(entry.variant)}`:''}${entry.related.length?`<h2 id="related">${t('См. также','See also')}</h2><ul class="related-list">${entry.related.map(other=>`<li>${icon(other)}${itemLink(other)}</li>`).join('')}</ul>`:''}`;
}

function lootItemLink(row) {
 const id=row.id || Object.keys(db.articles).find(id=>db.items[id].name.ru===row.name.ru);
 return id?itemLink(id):row.name[lang];
}
function itemList() {
 const ids=Object.keys(db.articles).filter(id=>db.articles[id].category==='items').sort((a,b)=>name(a).localeCompare(name(b),lang));
 return `<div class="breadcrumb">${link('home',t('Главная','Home'))} / ${t('Содержимое','Content')}</div><h1>${t('Предметы','Items')}</h1><p class="lead">${t('Материалы, снаряжение и другие предметы ESB.','Materials, equipment and other ESB items.')}</p><ul class="item-list">${ids.map(id=>`<li>${icon(id)}${itemLink(id)}</li>`).join('')}</ul>`;
}
function itemArticle(id) {
 const entry=db.articles[id],usedBy=recipes.filter(r=>recipeUses(r,id)),madeBy=recipes.filter(r=>r.result===id);
 const stats=[['stackSize',t('Размер стопки','Stack size')],['needleDamage',t('Урон иглы','Needle damage')],['alchemyDamage',t('Алхимический урон','Alchemy damage')],['sweepDamage',t('Урон одного взмаха','Damage per sweep')],['sweepInterval',t('Интервал взмахов, с','Sweep interval, s')],['magicCapacityBonus',t('Бонус маг. потенциала','Magic capacity bonus')],['nightRegenBonus',t('Восстановление ночью, ед./с','Night regeneration bonus/s')],['durability',t('Прочность','Durability')], ['nutrition',t('Сытость','Hunger restored')], ['saturation',t('Насыщение','Saturation')], ['eatTime',t('Время съедания, с','Eating time, s')],['armor',t('Броня','Armor')],['toughness',t('Твёрдость брони','Armor toughness')], ['spellDamage',t('Урон заклинания','Spell damage')], ['magicDamage',t('Урон снаряда (в грозу)','Projectile damage (in thunderstorms)')], ['magicCost',t('Расход маг. потенциала','Magic potential cost')], ['useInterval',t('Интервал применения, с','Use interval, s')], ['reach',t('Дальность атаки','Attack reach')], ['damage',t('Базовый урон','Base damage')], ['attackSpeed',t('Скорость атаки','Attack speed')], ['miningSpeed',t('Скорость добычи','Mining speed')], ['arrowCoefficient',t('Коэффициент урона стрел','Arrow damage coefficient')], ['chargedDamage',t('Урон в грозу','Damage in thunderstorms')], ['chargedMiningSpeed',t('Скорость добычи в грозу','Mining speed in thunderstorms')], ['chargedArrowCoefficient',t('Коэффициент стрел в грозу','Arrow coefficient in thunderstorms')], ['chargedArmor',t('Броня в грозу','Armor in thunderstorms')], ['chargedToughness',t('Твёрдость брони (в грозу)','Armor toughness (in thunderstorms)')]].filter(([key])=>entry[key]!==undefined && (!['toughness','chargedToughness'].includes(key) || entry[key]!==0)).map(([key,label])=>`<div><dt>${label}</dt><dd>${number(entry[key])}</dd></div>`).join('')+(entry.repair?`<div><dt>${t('Материал ремонта','Repair material')}</dt><dd>${entry.repair[lang]}</dd></div>`:'');
 return `<div class="breadcrumb">${link('home',t('Главная','Home'))} / ${link('items',t('Предметы','Items'))}</div><h1>${name(id)}</h1><aside class="infobox"><h3>${name(id)}</h3>${articleVisual(id)}<dl><div><dt>${t('Категория','Category')}</dt><dd>${link('items',t('Предметы','Items'))}</dd></div><div><dt>${t('Версия датапака','Datapack version')}</dt><dd>0.0.2</dd></div>${stats}${entry.effects?`<div><dt>${t('Эффекты','Effects')}</dt><dd>${entry.effects[lang]}</dd></div>`:''}</dl></aside><p class="article-summary">${entry.summary[lang]}</p><h2 id="obtaining">${t('Получение','Obtaining')}</h2><p>${entry.obtaining[lang]}</p>${madeBy.length?`<div class="clear"></div><div class="recipe-variants">${madeBy.map(recipeCard).join('')}</div>`:''}<h2 id="usage">${t('Использование','Usage')}</h2><p>${entry.usage[lang]}</p><div class="clear"></div>${usedBy.length?`<h2 id="recipes">${t('Рецепты в вики','Recipes in the wiki')}</h2>${recipeTable(usedBy)}`:''}<h2 id="related">${t('См. также','See also')}</h2><ul class="related-list">${entry.related.map(id=>`<li>${icon(id)}${itemLink(id)}</li>`).join('')}</ul>`;
}

function mechanicList(category='mechanics'){
 const title=category==='structures'?t('Структуры','Structures'):t('Механики','Mechanics');
 const ids=Object.keys(db.articles).filter(id=>db.articles[id].category===category).sort((a,b)=>name(a).localeCompare(name(b),lang));
 return `<div class="breadcrumb">${link('home',t('Главная','Home'))}</div><h1>${title}</h1><ul class="item-list">${ids.map(id=>`<li>${icon(id)}${itemLink(id)}</li>`).join('')}</ul>`;
}
function mechanicArticle(id){
 const entry=db.articles[id];
 const category=entry.category, title=category==='structures'?t('Структуры','Structures'):t('Механики','Mechanics');
 return `<div class="breadcrumb">${link('home',t('Главная','Home'))} / ${link(category,title)}</div><h1>${name(id)}</h1>${db.items[id].cardImage?`<aside class="infobox"><h3>${name(id)}</h3>${articleVisual(id)}<dl><div><dt>${t('Категория','Category')}</dt><dd>${link(category,title)}</dd></div><div><dt>${t('Версия датапака','Datapack version')}</dt><dd>0.0.2</dd></div></dl></aside>`:''}<p class="article-summary">${entry.summary[lang]}</p>${entry.sections.map(section=>`<h2 id="${section.id}">${section.title[lang]}</h2>${section.text?`<p>${section.text[lang]}</p>`:''}${section.loot?`<div class="clear"></div>${lootTable(section)}`:''}${section.effectItems?effectTable(section.effectItems):''}${section.recipeStation?recipeTable(recipes.filter(r=>r.station===section.recipeStation)):''}${section.figures?`<div class="mechanic-figures">${section.figures.map(figure=>`<figure><img src="${figure.src}" width="54" height="168" alt="${figure.caption[lang]}"><figcaption>${figure.caption[lang]}</figcaption></figure>`).join('')}</div>`:''}`).join('')}<h2 id="related">${t('См. также','See also')}</h2><ul class="related-list">${entry.related.map(other=>`<li>${icon(other)}${itemLink(other)}</li>`).join('')}</ul>`;
}

function empty(title){return `<div class="breadcrumb">${link('home',t('Главная','Home'))} / ${t('Содержимое','Content')}</div><h1>${title}</h1><p class="notice">${t('Раздел пока не наполнен. Сейчас доступны разделы блоков и мобов.','This section is not populated yet. The blocks and mobs sections are available now.')}</p><p>${link('blocks',t('Перейти к блокам →','Explore blocks →'))}</p>`}
function install(){return `<div class="breadcrumb">${link('home',t('Главная','Home'))}</div><h1>${t('Установка','Installation')}</h1><p>${t('Для ESB 0.0.2 необходим Minecraft: Java Edition 26.3 и ресурспак ESB.','ESB 0.0.2 requires Minecraft: Java Edition 26.3 and the ESB resource pack.')}</p><h2 id="steps">${t('Порядок установки','Installation steps')}</h2><ol><li>${t('Скачайте датапак и совместимый ресурспак со страницы проекта на Modrinth.','Download the datapack and a compatible resource pack from the project on Modrinth.')}</li><li>${t('Поместите архив датапака в папку datapacks нужного мира. В корне архива должен находиться pack.mcmeta.','Place the datapack archive in your world’s datapacks folder. The archive must contain pack.mcmeta at its root.')}</li><li>${t('Поместите ресурспак в папку resourcepacks и включите его в настройках игры.','Place the resource pack in resourcepacks and enable it in the game settings.')}</li><li>${t('Откройте мир заново, чтобы загрузить датапак.','Reopen the world to load the datapack.')}</li></ol><a class="button-link primary" href="https://modrinth.com/datapack/esb/version/0.0.2">ESB 0.0.2 · Modrinth ↗</a><p><a href="https://cdn.modrinth.com/data/fzVTuoiX/versions/MOlVEzpv/esb-26.3-0.0.2.zip">${t('Датапак 0.0.2','Datapack 0.0.2')}</a> · <a href="https://cdn.modrinth.com/data/fzVTuoiX/versions/MOlVEzpv/esb-rp-26.3-0.0.2.zip">${t('Ресурспак 0.0.2','Resource pack 0.0.2')}</a></p>`}
function updates(){return `<div class="breadcrumb">${link('home',t('Главная','Home'))}</div><h1>${t('История обновлений','Update history')}</h1><h2 id="current">0.0.2 <span class="tag">${t('Актуальная','Current')}</span></h2><p>Minecraft 26.3</p><ul><li>${t('Шелест: дневной и ночной варианты с разными атаками и наградами. Призыв проклятым ростком на скрипцевине.','Rustling: daytime and nighttime variants with different attacks and rewards. Summoned with a Cursed Sprout on a Creaking Heart.')}</li><li>${t('Алхимический стол, инъектор, железная игла, пустые колбы, семь боевых растворов и колба крови.','Alchemy Table, Injector, Iron Needle, Empty Vials, seven combat solutions and Blood Vial.')}</li><li>${t('Аметистовый, изумрудный, алмазный и ледяной посохи.','Amethyst, Emerald, Diamond and Icy Staffs.')}</li><li>${t('Смоляной катализатор, маска шелеста, жвала, гигантская глазалия и бледный лук.','Resin Catalyst, Rustling Mask, Mandibles, Giant Eyeblossom and Pale Bow.')}</li><li>${t('Расход гримуара увеличен с 45 до 95; заряженного кулака голема — с 60 до 90. Прочность нового медного лука увеличена с 384 до 448.','Grimoire cost increased from 45 to 95; charged Golem Fist cost from 60 to 90. New Copper Bow durability increased from 384 to 448.')}</li><li>${t('Ближний урон таёжного ростка увеличен с 2 до 3. Обновлены движения и прыжки медного голема; он не получает урон от падения.','Taiga Sapling melee damage increased from 2 to 3. Copper Golem movement and jumps were updated; it takes no fall damage.')}</li><li>${t('Костоклюв, Знобоклюв и таёжный росток реже издают звуки. Исправлена проверка рецепта кнопки из живой ели. Добавлено отображение брони на детских гуманоидных моделях.','Bonebeak, Frostybeak and Taiga Sapling make sounds less often. Live Spruce Button recipe matching was fixed. Armor now supports baby humanoid models.')}</li></ul><h2 id="previous">${t('Предыдущие выпуски','Earlier releases')}</h2><p>0.0.12 — ${t('исправления ошибок и оптимизация','bug fixes and optimizations')} · Minecraft 26.3</p><p>0.0.11 · 0.0.1 — Minecraft 26.3</p><p>0.0.05 — Minecraft 1.21.4</p><a href="https://modrinth.com/datapack/esb/versions">${t('Опубликованные выпуски на Modrinth','Published releases on Modrinth')} ↗</a>`}

function recipeUses(recipe,id){return recipe.grid.includes(id)||(recipe.variants||[]).some(g=>g.includes(id));}
function recipeDiagram(recipe){
 const index=recipes.indexOf(recipe);
 if(recipe.kind==='alchemy')return `<div class="alchemy-grid" aria-label="${t('Реагенты и 16 исходных колб','Reagents and 16 input vials')}"><div class="reagent-grid">${Array.from({length:4},(_,i)=>slot(recipe.reagents[i])).join('')}</div><span class="alchemy-plus">+</span>${slot(recipe.input.id,recipe.input.count)}</div>`;
 return `<div class="recipe-diagram" ${recipe.variants?.length>1?`data-recipe-cycle="${index}"`: ''}>${grid(recipe.grid)}</div>`;
}
function effectTable(ids){return `<div class="table-scroll"><table class="recipes"><thead><tr><th>${t('Колба','Vial')}</th><th>${t('Алхимический урон','Alchemy damage')}</th><th>${t('Эффекты','Effects')}</th></tr></thead><tbody>${ids.map(id=>`<tr><th>${icon(id)}${itemLink(id)}</th><td>${number(db.articles[id].alchemyDamage)}</td><td>${db.articles[id].effects[lang]}</td></tr>`).join('')}</tbody></table></div>`;}
function bossFormsArticle(id){
 const entry=db.articles[id];
 return `<div class="breadcrumb">${link('home',t('Главная','Home'))} / ${link('bosses',t('Боссы','Bosses'))}</div><h1>${name(id)}</h1><aside class="infobox"><h3>${name(id)}</h3>${articleVisual(id)}<dl><div><dt>${t('Версия датапака','Datapack version')}</dt><dd>0.0.2</dd></div>${entry.forms.map(form=>`<div><dt>${form.name[lang]}</dt><dd>${form.health} (${form.health/2} ♥)</dd></div>`).join('')}</dl></aside><p class="article-summary">${entry.summary[lang]}</p><h2 id="spawning">${t('Призыв','Summoning')}</h2><p>${entry.spawn[lang]}</p><h2 id="behavior">${t('Поведение','Behavior')}</h2><p>${entry.behavior[lang]}</p><div class="clear"></div>${entry.forms.map(form=>`<h2 id="${form.id}">${form.name[lang]}</h2><p>${form.text[lang]}</p><dl class="form-stats"><div><dt>${t('Здоровье','Health')}</dt><dd>${form.health} (${form.health/2} ♥)</dd></div><div><dt>${t('Броня','Armor')}</dt><dd>${form.armor}</dd></div><div><dt>${t('Сопротивление отбрасыванию','Knockback resistance')}</dt><dd>${number(form.knockbackResistance)}</dd></div></dl>${attackTable(form)}<h3>${t('Добыча','Drops')}</h3>${lootTable(form)}<p>${form.id==='day'?t('Маска и жвала — взаимоисключающие награды: за одну победу выпадает один из этих предметов.','The mask and Mandibles are mutually exclusive: one of the two drops per victory.'):t('Гигантская глазалия и бледный лук — взаимоисключающие награды: за одну победу выпадает один из этих предметов.','The Giant Eyeblossom and Pale Bow are mutually exclusive: one of the two drops per victory.')}</p>`).join('')}<h2 id="related">${t('См. также','See also')}</h2><ul class="related-list">${entry.related.map(other=>`<li>${icon(other)}${itemLink(other)}</li>`).join('')}</ul>`;
}

function render(){const route=location.hash.slice(2).split('?')[0]||'home';document.documentElement.lang=lang;$('#language').value=lang;$('#search').placeholder=t('Поиск по вики','Search the wiki');$('#search').setAttribute('aria-label',t('Поиск по вики','Search the wiki'));$('#theme').title=t('Переключить тему','Switch theme');$('#theme').setAttribute('aria-label',$('#theme').title);$('#menu').setAttribute('aria-label',t('Открыть меню','Open navigation'));$('#sidebar').innerHTML=`${link('home',t('Главная страница','Main page'))}<div class="nav-label">${t('Содержимое','Explore')}</div>${categories.map(c=>link(c[0],t(c[1],c[2]))).join('')}<div class="nav-label">${t('О датапаке','Datapack')}</div>${link('install',t('Установка','Installation'))}${link('updates',t('История обновлений','Update history'))}<a href="https://modrinth.com/datapack/esb/version/0.0.2" target="_blank" rel="noopener">Modrinth ↗</a><a href="https://github.com/Prost0Iva/rESB" target="_blank" rel="noopener">GitHub ↗</a><div class="version">Every Single Beast<br>0.0.2 · Minecraft 26.3</div>`;$('#sidebar').querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#/'+(route.startsWith('article/')?(db.articles[route.split('/')[1]]?.category||'blocks'):route)));$('#main').innerHTML=(route==='home'?home():route==='blocks'?blocks():route==='mobs'?mobList():route==='bosses'?mobList('bosses'):route==='items'?itemList():route==='mechanics'?mechanicList():route==='structures'?mechanicList('structures'):route.startsWith('article/')?article(route.split('/')[1]):route==='install'?install():route==='updates'?updates():empty(categories.find(c=>c[0]===route)?.[lang==='ru'?1:2]||t('Страница не найдена','Page not found')))+footer();document.title=($('#main h1')?.textContent||'ESB')+' — ESB Wiki';$('#toc').innerHTML=`<strong>${t('На этой странице','On this page')}</strong>`+Array.from($('#main').querySelectorAll('h2[id]')).map(h=>`<a href="#${h.id}" data-section="${h.id}">${h.textContent}</a>`).join('');$('#toc').querySelectorAll('a').forEach(a=>a.onclick=e=>{e.preventDefault();document.getElementById(a.dataset.section).scrollIntoView()});$('#sidebar').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');}
$('#language').onchange=e=>{lang=e.target.value;try{localStorage.setItem('esb-lang',lang)}catch{}render();search()};$('#theme').onclick=()=>{const v=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=v;try{localStorage.setItem('esb-theme',v)}catch{}};$('#menu').onclick=()=>{$('#sidebar').classList.toggle('open');$('#menu').setAttribute('aria-expanded',$('#sidebar').classList.contains('open'))};
function search(){const q=$('#search').value.trim().toLocaleLowerCase();if(!q){$('#results').hidden=true;return}const entries=[{route:'home',ru:'Главная',en:'Home'},...categories.map(c=>({route:c[0],ru:c[1],en:c[2]})),...Object.keys(db.articles).map(id=>({route:'article/'+id,...db.items[id].name,alias:id==='live_spruce_planks'?'доски живой ели':''}))];const found=entries.filter(x=>[x.ru,x.en,x.alias].filter(Boolean).some(v=>v.toLowerCase().includes(q)));$('#results').innerHTML=found.length?found.slice(0,12).map(x=>link(x.route,x[lang])).join(''):`<p>${t('Ничего не найдено','No results found')}</p>`;$('#results').hidden=false;}
$('#search').oninput=search;$('#search').onkeydown=e=>{if(e.key==='Enter'){const a=$('#results a');if(a)a.click()}if(e.key==='Escape'){$('#results').hidden=true;$('#search').blur()}};$('#results').onclick=()=>{$('#results').hidden=true;$('#search').value=''};document.addEventListener('click',e=>{if(!e.target.closest('.search-wrap'))$('#results').hidden=true});document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){e.preventDefault();$('#search').focus()}});window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});render();
$('.skip').onclick=e=>{e.preventDefault();$('#main').focus();$('#main').scrollIntoView()};

// One shared timer covers article images, lists and recipes, including route changes.
let chargedSpritesVisible=false;
setInterval(()=>{
 chargedSpritesVisible=!chargedSpritesVisible;
 for(const img of document.querySelectorAll('#main img')){
  const item=Object.values(db.items).find(item=>item.chargedImage && [item.image,item.chargedImage].includes(img.getAttribute('src')));
  if(item){
   img.classList.add('state-sprite');
   img.src=chargedSpritesVisible?item.chargedImage:item.image;
   img.classList.toggle('animated-charged-sprite',chargedSpritesVisible && ['assets/charged_copper_sword.png','assets/charged_copper_bow.png'].includes(item.chargedImage));
  }
 }
},1000);

let candyColorIndex=0;
setInterval(()=>{
 const colors=db.articles.jelly_candy?.colors;
 if(!colors)return;
 const color=colors[candyColorIndex++ % colors.length];
 for(const img of document.querySelectorAll('[data-candy-sprite]')){
  const dye=img.dataset.candySprite==='dye';
  img.src=`assets/${color}_${dye?'dye':'jelly_candy'}.png`;
  img.alt=dye?name(color+'_dye'):name('jelly_candy');
  if(img.parentElement.classList.contains('slot')){
   const label=img.alt+(dye?'':' × 4');
   img.parentElement.title=label;
   if(img.parentElement.hasAttribute('aria-label'))img.parentElement.setAttribute('aria-label',label);
  }
 }
 for(const label of document.querySelectorAll('[data-candy-dye-name]'))label.textContent=name(color+'_dye');
},1000);

// One timer cycles every visible recipe variant, including labels and links.
let recipeVariantIndex=0;
setInterval(()=>{
 const displays=document.querySelectorAll('[data-recipe-cycle]');
 if(!displays.length)return;
 recipeVariantIndex++;
 const indices=new Set(Array.from(displays,display=>Number(display.dataset.recipeCycle)));
 for(const index of indices){
  const recipe=recipes[index];
  recipe.grid=[...recipe.variants[recipeVariantIndex % recipe.variants.length]];
  for(const display of document.querySelectorAll(`[data-recipe-cycle="${index}"]`))display.innerHTML=grid(recipe.grid);
  for(const label of document.querySelectorAll(`[data-recipe-ingredients="${index}"]`))label.innerHTML=ingredients(recipe);
 }
},1000);
