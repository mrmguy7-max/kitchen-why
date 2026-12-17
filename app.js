"use strict";
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function icon(key){
 const paths={
 learn:'M12 6C8 3 5 3 2 4v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-3-1-6-1-10 2v14',
 recipes:'M5 8h14l-1 10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 8zm-3 0h20M7 5c2-1 8-1 10 0M11 3h2M2 11l3 1m17-1-3 1',
 watch:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M10 8l6 4-6 4z',
 swaps:'M3 8h17m-5-5 5 5-5 5m6 3H4m5 5-5-5 5-5',
 tools:'M9 3h6m-5 0v6L4 19c-.7 1 0 2 1 2h14c1 0 1.7-1 1-2L14 9V3M8 14h8',
 notes:'M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1 M3 7h4M3 12h4M3 17h4M11 8h5M11 12h4',
 settings:'M3 6h3m4 0h11M3 12h11m4 0h3M3 18h5m4 0h9M10 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M12 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 close:'M6 6l12 12m0-12L6 18',chevron:'m9 6 6 6-6 6',arrow:'M3 12h18m-6-6 6 6-6 6',
 mark:'M6 3h12v18l-6-4-6 4z',check:'m4 12 5 5L20 6',search:'M17 10A7 7 0 1 1 3 10a7 7 0 1 1 14 0m-2 5 6 6',link:'M9 5H5v14h14v-4m-7-3 8-8m-6 0h6v6'
 };
 return '<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="'+paths[key]+'"/></svg>'
}
const tabs={learn:'Learn',recipes:'Recipes',watch:'Watch',swaps:'Swaps',tools:'Tools',notes:'Notes'};
const findLesson=id=>LESSONS.find(x=>x.id===id);
const filmByLesson=Object.fromEntries(Object.keys(FILMS).map(k=>[FILMS[k].lesson,k]));
const ids=LESSONS.map(x=>x.id);
const keyName='kitchen-why:journal';
const blank=()=>({app:'kitchen-why',format:1,theme:'paper',size:'regular',saved:[],done:[],last:'',notes:{},answers:{},plans:{},prep:{}});
function clean(input){
 if(!input||input.app!=='kitchen-why'||input.format!==1||!Array.isArray(input.saved)||!Array.isArray(input.done)||!['paper','dark','auto'].includes(input.theme)||!['regular','large'].includes(input.size))throw Error('format');
 let d=blank();
 d.theme=input.theme;d.size=input.size;d.last=ids.includes(input.last)?input.last:'';
 for(let key of ['notes','answers','plans'])if(!input[key]||typeof input[key]!=='object'||Array.isArray(input[key]))throw Error('invalid');
 for(let id of ids){
  for(let k of ['saved','done'])if(input[k].includes(id))d[k].push(id);
  if(typeof input.notes[id]==='string'&&input.notes[id].trim())d.notes[id]=input.notes[id].slice(0,5000);
  if([0,1,2].includes(input.answers[id]))d.answers[id]=input.answers[id];
 }
 CHALLENGES.forEach(c=>{if([0,1,2].includes(input.plans[c.id]))d.plans[c.id]=input.plans[c.id]});
 for(const r of RECIPES){
  let seen=input.prep?.[r.id];
  if(Array.isArray(seen))d.prep[r.id]=r.ingredients.map((v,i)=>i).filter(i=>seen.includes(i));
 }
 return d;
}
let journal=blank();
try{const raw=localStorage.getItem(keyName);if(raw)journal=clean(JSON.parse(raw))}catch{$('#storage').hidden=false}
function save(){
 try{localStorage.setItem(keyName,JSON.stringify(journal));$('#storage').hidden=true;return true}catch{$('#storage').hidden=false;return false}
}
const countDone=()=>journal.done.length, countGood=()=>LESSONS.filter(x=>journal.answers[x.id]===x.answer).length;
let toastId;
function say(text){clearTimeout(toastId);$('#toast').textContent=text;toastId=setTimeout(()=>$('#toast').textContent='',2100)}
function go(route,label,cls='btn'){return '<a href="#'+route+'" class="'+cls+'">'+esc(label)+'</a>'}
function picture(art){return '<span class="art '+art+'"><img alt="" width="110" height="90" src="ink-'+art+'.webp"></span>'}
function ext(id){
 let [name,url,film]=SOURCES[id];
 return '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer" class="outside">'+(film?icon('watch'):'')+esc(name)+icon('link')+'</a>'
}
function sources(refs){return '<details class="sources"><summary>Sources & further reading</summary><p class="hint">These references open online. Some test kitchens limit access.</p>'+refs.map(ext).join('')+'</details>'}
function line(title,href,label){return '<div class="line"><h2>'+esc(title)+'</h2>'+(href?go(href,label+' →','textlink'):'')+'</div>'}
function tag(text){return '<div class="tag">'+esc(text)+'</div>'}
function heading(kicker,title,description){return '<div class="pagehead">'+tag(kicker)+'<h1>'+esc(title)+'</h1><p class="lead">'+esc(description)+'</p></div>'}
function tile(route,art,title,lead,badge=''){
 return '<a class="tile" href="#'+route+'">'+picture(art)+'<span class="tiletext">'+(badge?'<small>'+esc(badge)+'</small>':'')+'<strong>'+esc(title)+'</strong>'+(lead?'<span>'+esc(lead)+'</span>':'')+'</span>'+icon('chevron')+'</a>'
}
function lessonCard(l){
 return tile('lesson/'+l.id,l.art,l.title,'',[journal.done.includes(l.id)?'✓ Done':CHAPTERS[l.chapter],filmByLesson[l.id]?'Film':'',journal.saved.includes(l.id)?'Saved':''].filter(Boolean).join(' · '));
}
function caseCard(x){return tile('case/'+x.id,x.art,x.title,x.question)}
function toolCard(id){let [t,a,d]=TOOLS[id];return tile('tool/'+id,a,t,d)}
function trialCard(){return '<a class="challenge-call" href="#plan"><span>'+tag('Play • '+CHALLENGES.length+' challenges')+'<strong>Plan B</strong><span>No whisk, no flour, no broiler. What can still do the job?</span></span>'+icon('arrow')+'</a>'}
const filters={recipes:['',0],learn:['',0],swaps:['',0],cases:['',0]};
const jobs=Array.from(new Set(SWAPS.map(x=>x.job)));
function searchbar(section,placeholder,values=[]){
 let [q,k]=filters[section];
 return '<div class="searchline"><div class="search">'+icon('search')+'<input id="query" type="search" aria-label="'+esc(placeholder)+'" placeholder="'+esc(placeholder)+'" value="'+esc(q)+'" autocomplete="off" maxlength="100"></div>'+(values.length?select('filter',section==='learn'?'Chapter':section==='recipes'?'Category':'Ingredient role',values,k):'')+'</div><div class="match"><span id="matches" aria-live="polite"></span><button type="button" id="clear" class="quiet" hidden>Clear filters</button></div><div id="results"></div>';
}
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'');
function matches(obj,q){let full=norm(Object.values(obj).join(' '));return norm(q).trim().split(/\s+/).every(w=>full.includes(w))}
function filter(){
 let q=$('#query').value,k=Number($('#filter')?.value||0);
 filters[route]=[q,k];let list,how;
 if(route==='learn'){
  list=LESSONS.filter(l=>(!k||k===l.chapter+1)&&matches({...l,group:CHAPTERS[l.chapter]},q));how='lessons'
 }else if(route==='swaps'){
  list=SWAPS.filter(l=>(!k||jobs[k-1]===l.job)&&matches(l,q));how='swaps'
 }else if(route==='recipes'){list=RECIPES.filter(r=>(!k||groups[k-1]===(cookbook[r.id]?.[2]||'Other'))&&matches({...r,category:cookbook[r.id],tag:r.dairyFree?'Dairy-free':''},q));how='recipes'}else{list=CASES.filter(c=>matches(c,q));how='cases'}
 $('#clear').hidden=!(q||k);$('#matches').textContent=list.length+' '+(list.length===1?how.slice(0,-1):how);
 $('#results').innerHTML=list.length?'<div class="'+(route==='swaps'?'swaplist':'grid')+'">'+list.map(route==='learn'?lessonCard:route==='swaps'?swapCard:route==='recipes'?dishCard:caseCard).join('')+'</div>':'<p class="empty">No matches. Try one ingredient or clear the filters.</p>';
}
function home(){
 const last=journal.last&&findLesson(journal.last);
 return '<section class="hero"><div class="hero-info">'+tag('Technique film   /   16 seconds')+'<h1>Cut the onion.<br><i>Change the flavor.</i></h1><p>One onion, two directions. See why slicing from root to tip can give you a gentler bite.</p><a class="btn" href="#lesson/onion">'+icon('watch')+' Watch the cut</a></div><img src="onion-plate.webp" fetchpriority="high" alt="A red onion halved from root to stem beside lengthwise slices."></section>'+
 (last?'<a class="resume" href="#lesson/'+last.id+'"><b>Last visit</b><span>'+esc(last.title)+'</span>'+icon('arrow')+'</a>':'')+
 line("On the counter","cases","All cases")+'<div class="grid featured">'+caseCard(CASES[0])+toolCard('roux')+toolCard('fix')+'</div>'+
 '<div class="shelf">'+trialCard()+'<a class="swap-call" href="#swaps">'+tag('The ingredient finder')+'<strong>What can I use instead?</strong><span>'+SWAPS.length+' swaps by job, with the tradeoffs. →</span></a></div>'+
 line("Field guide","notes",countDone()+' of '+LESSONS.length+' complete')+searchbar("learn","Search lessons, e.g. pan, yeast",["All chapters",...CHAPTERS]);
}
function swaps(){
 return heading('Ingredient finder','Make a swap','Start with the job. An egg that binds a muffin and an egg white that holds a foam need different stand-ins.')+
 '<p class="alert">Check labels and shared equipment for allergens. A swap can introduce a different allergen, and brands vary.</p>'+
 searchbar('swaps','Find an ingredient or dish',['All roles',...jobs])
}
function swapCard(x){
 return '<details class="swap" data-id="'+x.id+'"><summary><span><small>'+esc(x.use)+' · '+esc(x.job)+'</small><strong>'+esc(x.from)+' <i>→</i> '+esc(x.to)+'</strong></span></summary><div class="detail"><h3>Start here</h3><p>'+esc(x.start)+'</p><h3>Why it works</h3><p>'+esc(x.why)+'</p><h3>Watch for</h3><p>'+esc(x.limit)+'</p>'+go('lesson/'+x.lesson,findLesson(x.lesson).title+' →','textlink')+ext(x.ref)+'</div></details>'
}
function watch(){
 return heading('Technique library','Watch it happen','Short, silent animations with captions. Each opens in its lesson with a step-by-step text version.')+'<div class="grid">'+Object.entries(FILMS).map(([id,x])=>'<a class="movie" href="#lesson/'+x.lesson+'"><img alt="" width="480" height="270" src="'+id+'-still.webp"><span>'+icon('watch')+esc(x.title)+'<small>0:16</small></span></a>').join('')+'</div>'+line('Watch a cook at work')+'<p>Online demonstrations from chefs and test kitchens.</p>'+Object.keys(SOURCES).filter(s=>SOURCES[s][2]).map(ext).join('')
}
function film(l){
 let k=filmByLesson[l.id];if(!k)return '';let f=FILMS[k];
 return '<section class="film"><video playsinline controls preload="none" poster="'+k+'-still.webp" src="'+k+'.mp4" aria-label="'+esc(f.title)+', silent captioned animation"></video><details><summary>Read the four steps</summary><ol>'+f.steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></details>'+l.refs.filter(s=>SOURCES[s][2]).map(ext).join('')+'</section>'
}
function options(list,choice,correct){
 return list.map((text,i)=>'<button class="option'+(choice===i?(choice===correct?' isright':' try'):'')+'" type="button" data-answer="'+i+'" aria-pressed="'+(choice===i)+'"><span>'+(choice===i?(choice===correct?'✓':'×'):'ABC'[i])+'</span>'+esc(text)+'</button>').join('')
}
function quiz(l){
 let choice=journal.answers[l.id];
 return tag('Check your thinking')+'<h3>'+esc(l.ask)+'</h3>'+options(l.choices,choice,l.answer)+'<div role="status">'+(choice!=null?'<p><b>'+(choice===l.answer?'Exactly. ':'Try another answer. ')+'</b>'+esc(l.explain)+'</p>':'')+'</div>';
}
function markLabel(l){let yes=journal.saved.includes(l.id);return icon('mark')+(yes?'Saved':'Save')}
function doneLabel(l){return journal.done.includes(l.id)?'✓ Completed':'Mark complete'}
function lessonPage(l){
 journal.last=l.id;save();let next=LESSONS[(LESSONS.indexOf(l)+1)%LESSONS.length],related=CASES.find(c=>c.topic===l.id);
 return '<article class="reading"><div class="line top">'+go('learn','← Field guide','back')+'<button id="mark" type="button" class="soft" aria-pressed="'+journal.saved.includes(l.id)+'">'+markLabel(l)+'</button></div>'+
 heading(CHAPTERS[l.chapter],l.title,l.lead)+film(l)+
 '<h2>What’s happening</h2><p>'+esc(l.why)+'</p><h2>At the counter</h2><p>'+esc(l.practice)+'</p>'+
 (l.tool?go(l.tool==='swaps'?'swaps':'tool/'+l.tool,(l.tool==='swaps'?'Open the swap finder':'Try it: '+TOOLS[l.tool][0])+' →','related'):'')+
 '<section class="experiment">'+tag('One variable to test')+'<p>'+esc(l.experiment)+'</p></section><section id="quiz" class="paper">'+quiz(l)+'</section>'+
 '<label class="notebox">My kitchen notes<textarea id="note" maxlength="5000" placeholder="What did you change, and what happened?">'+esc(journal.notes[l.id]||'')+'</textarea></label><small id="autosave">Notes save on this device as you type.</small>'+
 sources(l.refs)+cookRelated(l.id)+(related?caseCard(related):'')+'<div class="actions"><button type="button" class="btn" aria-pressed="'+journal.done.includes(l.id)+'" id="done">'+doneLabel(l)+'</button>'+go('lesson/'+next.id,'Next: '+next.title+' →','textlink')+'</div></article>'
}
function cases(){return heading('Dish diagnostics','Read the clues','Choose a dish. Find the first point where things went differently, then change one variable.')+searchbar('cases','Search dishes or symptoms')}
function casePage(c){
 return '<article class="reading">'+go('cases','← All cases','back')+heading(c.title,c.question,c.principle)+c.tests.map(([a,b])=>'<section class="case"><h3>'+esc(a)+'</h3><p>'+esc(b)+'</p></section>').join('')+'<section class="experiment">'+tag('Test the idea')+'<p>'+esc(c.trial)+'</p></section>'+go('lesson/'+c.topic,'Read: '+findLesson(c.topic).title+' →','related')+(c.tool?toolCard(c.tool):'')+sources(c.refs)+cookRelated(c.id,true)+'</article>';
}
function tools(){
 return heading('Countertop lab','Kitchen tools','Check a ratio, predict a change or rescue dinner.')+'<div class="grid">'+Object.keys(TOOLS).map(toolCard).join('')+'</div>'+trialCard()
}
function notes(){
 let noted=LESSONS.filter(l=>journal.notes[l.id]), saved=LESSONS.filter(l=>journal.saved.includes(l.id)),done=LESSONS.filter(l=>journal.done.includes(l.id)),missed=LESSONS.filter(l=>journal.answers[l.id]!=null&&journal.answers[l.id]!==l.answer);
 return heading('Your notebook','Notes & progress','Saved on this device. Use Settings to export a backup or move to another browser.')+
 '<section class="paper stats">'+out(countDone()+' / '+LESSONS.length,'Lessons done')+out(countGood()+' / '+LESSONS.length,'Checks correct')+out(CHALLENGES.filter(c=>journal.plans[c.id]===c.correct).length+' / '+CHALLENGES.length,'Plan B solved')+'</section>'+
 line("My notes")+(noted.length?'<div class="grid">'+noted.map(l=>'<a class="note" href="#lesson/'+l.id+'"><b>'+esc(l.title)+'</b><p>'+esc(journal.notes[l.id])+'</p><small>Edit in lesson →</small></a>').join('')+'</div>':'<p>Write a note near the end of any lesson and it will appear here.</p>')+
 line("Saved lessons")+(saved.length?'<div class="grid">'+saved.map(lessonCard).join('')+'</div>':'<p>Tap Save in a lesson to keep it here.</p>')+
 (missed.length?line("Try these again")+'<div class="grid">'+missed.map(lessonCard).join('')+'</div>':'')+(done.length?line("Completed")+'<div class="grid">'+done.map(lessonCard).join('')+'</div>':'')+trialCard();
}
function plans(){
 return heading('Practice under constraints','Plan B','Something’s missing. Recognize the job, choose another way and check what changed.')+'<div class="grid">'+CHALLENGES.map((x,i)=>tile('plan/'+x.id,x.art,x.title,x.prompt,journal.plans[x.id]===x.correct?'✓ Solved':'Challenge '+(i+1))).join('')+'</div>'+sources(['canDo'])
}
function planPage(x){
 const i=CHALLENGES.indexOf(x);
 return '<article class="reading">'+go('plan','← All challenges','back')+heading('Plan B   /   '+(i+1)+' of '+CHALLENGES.length,x.title,x.prompt)+'<section class="paper" id="quiz">'+planQuiz(x)+'</section>'+go('lesson/'+x.lesson,'Read: '+findLesson(x.lesson).title+' →','related')+sources(x.refs)+go(i===CHALLENGES.length-1?'plan':'plan/'+CHALLENGES[i+1].id,i===CHALLENGES.length-1?'See all challenges':'Next challenge →')+'</article>'
}
function planQuiz(x){
 let result=journal.plans[x.id];
 return tag('Choose a workaround')+options(x.answers,result,x.correct)+'<div role="status">'+(result===x.correct?'<h3>That works. Here’s how.</h3><p>'+esc(x.action)+'</p><h3>Check the result</h3><p>'+esc(x.signal)+'</p>':result!=null?'<h3>Try another route</h3><p>The job: '+esc(x.job)+'</p>':'')+'</div>'
}

const cookbook={
 'dinner-rolls':['rolls','proof','Bread & sweets',0,'Tame a sticky dough'],
 'white-sauce':['cream-sauces','roux','Sauces',1,'Choose the thickness'],
 'skillet-shawarma':[null,'probe','Mains',2,'Brown without drying'],
 'sheet-pan-pork':[null,'roast','Mains',3,'Time the tray'],
 'ginger-beef':[null,'starch','Mains',4,'Build a glossy sauce'],
 'smashed-potatoes':[null,'heat','Sides & soups',5,'Crunchy edges'],
 'squash-soup':[null,'plant','Sides & soups',6,'Creaminess without cream'],
 'lemon-tahini':[null,'emulsion','Sauces',7,'A paste turns silky'],
 'miso-gravy':[null,'umami','Sauces',8,'Layer savory flavors'],
 'citrus-cake':[null,'cake','Bread & sweets',9,'Set a tender crumb'],
 'aquafaba-meringues':[null,'replace','Bread & sweets',10,'Whip a stable foam'],
 'coconut-dal':[null,'altitude','Mains',11,'Simmer until tender']
};
const groups=Array.from(new Set(RECIPES.map(x=>cookbook[x.id]?.[2]||'Other')));
function dishArt(i){
 return '<span class="art plate" aria-hidden="true" style="background-position:'+((i%4)*100/3)+'% '+(Math.floor(i/4)*50)+'%"></span>'
}
function cookRelated(lessonOrCase,isCase=false){
 const dishes=RECIPES.filter(r=>cookbook[r.id]?.[isCase?0:1]===lessonOrCase);
 return dishes.length?'<div class="cookrelated">'+tag('Put it to work')+dishes.map(dishCard).join('')+'</div>':''
}
function readRelated(id){
 const [caseId,lessonId]=cookbook[id]||[];
 const c=CASES.find(z=>z.id===caseId),l=findLesson(lessonId);
 return '<div class="cookrelated">'+tag('Go further')+(l?lessonCard(l):'')+(c?caseCard(c):'')+'</div>'
}
function dishCard(x){
 const [, , ,idx,hook]=cookbook[x.id]||[];
 return '<a class="tile" href="#recipe/'+x.id+'">'+(idx==null?picture('bowl'):dishArt(idx))+'<span class="tiletext"><small>'+esc(hook||'Recipe')+'</small><strong>'+esc(x.title)+'</strong><span>'+esc(x.time+' · '+x.serves)+'</span></span>'+icon('chevron')+'</a>'
}
function recipes(){
 return heading('The recipe box','Cook a lesson','Try a new technique with a full recipe. Check off ingredients as you go, then see why it works.')+
 '<p class="alert">Every recipe is dairy-free as written. Check individual labels and avoid cross-contact when needed.</p>'+
 searchbar('recipes','Search dishes or ingredients',['All recipes',...groups])
}
function dishPage(x){
 const items=x.ingredients.map((v,i)=>'<li><label class="ingredient"><input class="prep" data-index="'+i+'" type="checkbox" '+((journal.prep[x.id]||[]).includes(i)?'checked':'')+'><span>'+esc(v)+'</span></label></li>').join('');
 return '<article class="reading">'+go('recipes','← All recipes','back')+
 '<div class="dishhead">'+heading(x.dairyFree?'Dairy-free • Check ingredient labels':'Contains dairy',x.title,x.summary)+(cookbook[x.id]?dishArt(cookbook[x.id][3]):'')+'</div>'+
 '<div class="timing">'+out(esc(x.serves),'Yield')+out(esc(x.time),'Total time')+'</div><div class="line"><h2>Ingredients</h2><button id="clearPrep" type="button" class="quiet">Uncheck all</button></div>'+
 '<ul class="ingredients">'+items+'</ul><h2>Method</h2><ol class="method">'+x.steps.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ol>'+
 '<section class="experiment">'+tag('The science')+'<p>'+esc(x.why)+'</p></section>'+
 '<h2>Make a swap</h2><p>'+esc(x.swap)+'</p><h2>Cook’s notes</h2><p>'+esc(x.notes)+'</p>'+
 (x.source?'<a href="'+esc(x.source.url)+'" class="outside" target="_blank" rel="noopener noreferrer">Technique reference: '+esc(x.source.label)+icon('link')+'</a>':'')+
 readRelated(x.id)+'<div class="actions">'+go('recipes','Browse recipes')+go('tool/fix','Rescue a dish →','textlink')+'</div></article>'
}


let savedScroll=null;
let route,sub,offlineState='Checking',installEvent=null,pending=null;
const media=matchMedia('(prefers-color-scheme: dark)');
function appearance(){
 document.documentElement.dataset.theme=(journal.theme==='auto'?(media.matches?'dark':'paper'):journal.theme);
 document.documentElement.dataset.size=journal.size;
 $('meta[name=theme-color]').content=document.documentElement.dataset.theme==='dark'?'#162820':'#fcf8ef';
}
media.addEventListener?.('change',appearance);appearance();

function render(focus=true){
 if(location.hash==='#content'){$('#content').focus();return}
 if($('#panel').open)$('#panel').close();
 let old=route;[route,sub]=location.hash.slice(1).split('/');route=route||'learn';
 const lesson=findLesson(sub),c=CASES.find(z=>z.id===sub),q=CHALLENGES.find(z=>z.id===sub);
 let page, title,active=route;
 if(['learn','cases','watch','swaps','tools','notes','recipes'].includes(route)){
  page=({learn:home,cases,watch,swaps,tools,notes,recipes})[route]();title=tabs[route]||'Cases';if(route==='cases')active='learn'
 }else if(route==='case'&&c){page=casePage(c);title=c.title;active='learn'}
 else if(route==='recipe'&&RECIPES.find(r=>r.id===sub)){const r=RECIPES.find(r=>r.id===sub);page=dishPage(r);title=r.title;active='recipes'}
 else if(route==='plan'){page=q?planPage(q):plans();title=q?q.title:'Plan B';active='tools'}
 else if(route==='lesson'&&lesson){page=lessonPage(lesson);title=lesson.title;active=filmByLesson[sub]&&old==='watch'?'watch':'learn'}
 else if(route==='tool'&&Object.hasOwn(TOOLS,sub)){page=benchPage(sub);title=TOOLS[sub][0];active='tools'}
 else{route='learn';active='learn';page=home();title='Learn'}
 document.title=title+' · Kitchen Why';
 $('nav').innerHTML=Object.entries(tabs).map(([k,t])=>'<a href="#'+k+'" '+(active===k?'aria-current="page"':'')+'>'+icon(k)+'<span>'+t+'</span></a>').join('');
 $('#content').innerHTML=page;
 if($('#query'))filter();if(route==='tool')calculate(sub);
 if(focus)$('#content').focus({preventScroll:true});
 let position=0;
 if(savedScroll&&route===savedScroll.origin&&!sub&&['lesson','case','tool','recipe','plan'].includes(old)){
   position=savedScroll.y;savedScroll=null;
 }
 window.scrollTo(0,position);
}
let panel=$('#panel');
function panelPage(kind){

 let isSettings=kind==='settings',text='<div class="line top"><h2 id="panelTitle">'+(isSettings?'Settings':'Install & offline')+'</h2><button type="button" class="square" id="close" aria-label="Close">'+icon("close")+'</button></div>';
 if(isSettings) text+=select('theme','Appearance',['Paper','Dark','Match system'],['paper','dark','auto'].indexOf(journal.theme))+select('size','Reading size',['Regular','Large'],journal.size==='large'?1:0)+
 '<h3>Journal backup</h3><p>Progress, notes, ingredient checks, saved lessons and settings stay in this browser. Export before clearing site data or switching devices.</p><div class="actions"><button type="button" id="export" class="btn">Export backup</button><button type="button" class="soft" id="import">Restore backup</button></div><input type="file" accept=".json,application/json" id="file" hidden><div id="importstatus" role="status"></div><hr><button type="button" class="soft" id="installInfo">Install & offline</button>';
 else text+='<div id="checkStatus" aria-live="polite">'+statusCopy()+'</div><div id="installAction">'+installButton()+'</div><h3>Android • Chrome</h3><p>Open this page in Chrome. In the ⋮ menu, choose Add to Home screen, then Install if offered.</p><h3>iPhone or iPad • Safari</h3><p>Open in Safari. Use Share → Add to Home Screen. Choose Open as Web App if shown. Open the new icon once online.</p><h3>On a computer</h3><p>Look for the install icon in Chrome’s address bar or use its menu. You can also study from a bookmark.</p><h3>Before leaving Wi-Fi</h3><p>Wait for “Offline ready” inside the app you’ll use. Lessons, tools, swaps, challenges and seven short films are stored here. External references need a connection. Your device may remove storage when space runs low.</p><hr><button id="check" type="button" class="soft">Check for updates</button><div id="version" role="status"></div>';
 panel.innerHTML=text; if(!panel.open)panel.showModal();panel.scrollTop=0;$('#close').focus();
}
function installButton(){return installEvent?'<button class="btn" id="install" type="button">Install Kitchen Why</button>':''}
function statusCopy(){
 return '<section class="answer"><h3>'+offlineState+'</h3><p>'+({
 'Offline ready':'The full offline pack is saved on this device.',
 'Checking':'Checking the on-device pack. Keep this page open online for the first download.',
 'Online only':'No complete offline pack detected. Check your connection and free space, then reload online. This feature needs HTTPS in a supported browser.',
 'Update ready':'New files are ready. Close other Kitchen Why tabs and reopen to apply. Your journal is stored separately.'
 }[offlineState]||'')+'</p></section>'
}
function statusLabel(value){
 offlineState=value;$('#offline').innerHTML='<span class="dot '+(value==='Offline ready'?'yes':'')+'"></span><span>'+value.split(' ')[0]+(value.includes(' ')?'<span class="hide-small"> '+value.split(' ')[1]+'</span>':'')+'</span>';$('#offline').setAttribute('aria-label',value+' · installation and updates');if($('#checkStatus'))$('#checkStatus').innerHTML=statusCopy();
}
let reg;
async function checkOffline(){
 try{
  if(!navigator.serviceWorker||!window.caches){statusLabel('Online only');return}
  if(!reg){
   reg=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
   reg.addEventListener('updatefound',()=>{const w=reg.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)statusLabel('Update ready')})})
  }
  if(reg.waiting&&navigator.serviceWorker.controller){statusLabel('Update ready');return}
  if(!reg.active&&reg.installing){const w=reg.installing;w.addEventListener('statechange',()=>{if(w.state==='redundant')statusLabel('Online only')})}
  let ready=await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(reject,30000))]);
  if(!ready.active)throw Error('not ready');
  let mc=new MessageChannel();mc.port1.onmessage=e=>{clearTimeout(timer);statusLabel(e.data==='ok'?'Offline ready':'Online only');mc.port1.close()};
  let timer=setTimeout(()=>{mc.port1.close();statusLabel('Online only')},15000);
  ready.active.postMessage(navigator.onLine?'repair':'audit',[mc.port2]);
 }catch{statusLabel('Online only')}
}
window.addEventListener('online',checkOffline);
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;if($('#installAction'))$('#installAction').innerHTML=installButton()});
window.addEventListener('appinstalled',()=>{installEvent=null;if($('#installAction'))$('#installAction').innerHTML='<p>Installed.</p>'});
function setChoice(i){
 let isPlan=route==='plan', x=isPlan?CHALLENGES.find(e=>e.id===sub):findLesson(sub);
 if(!x)return;
 journal[isPlan?'plans':'answers'][sub]=i;save();
 $('#quiz').innerHTML=isPlan?planQuiz(x):quiz(x);
 $('#quiz [data-answer="'+i+'"]').focus({preventScroll:true});
}
function toggle(k){
 if(journal[k].includes(sub))journal[k]=journal[k].filter(x=>x!==sub);else journal[k].push(sub);
 save();let saved=k==='saved',b=$(saved?'#mark':'#done');b.innerHTML=saved?markLabel(findLesson(sub)):doneLabel(findLesson(sub));b.setAttribute('aria-pressed',journal[k].includes(sub));say(journal[k].includes(sub)?(saved?'Saved in Notes':'Lesson completed'):(saved?'Removed from saved lessons':'Lesson marked incomplete'));
}
function exportBackup(){
 let url=URL.createObjectURL(new Blob([JSON.stringify(journal,null,2)],{type:'application/json'}));
 let a=document.createElement('a');a.download='Kitchen-Why-Journal-'+new Date().toISOString().slice(0,10)+'.json';a.href=url;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
async function readBackup(file){
 pending=null;
 if(!file)return;
 try{
  if(file.size>2e6)throw Error('size');let candidate=clean(JSON.parse(await file.text()));if(!$('#importstatus'))return;pending=candidate;
  $('#importstatus').innerHTML='<p>Replace this journal with '+candidate.done.length+' completed lessons, '+candidate.saved.length+' saved lessons and '+Object.keys(candidate.notes).length+' notes? Current checks and settings will also be replaced.</p><div class="actions"><button class="btn" id="confirm">Replace journal</button><button class="soft" id="cancel">Cancel</button></div>'
 }catch{if($('#importstatus'))$('#importstatus').textContent='That file is not a valid Kitchen Why backup. Nothing changed.'}
}
document.addEventListener('click',async event=>{
 let a=event.target.closest('a');if(a){
  if(a.classList.contains('skip')){event.preventDefault();$('#content').focus();window.scrollTo(0,0);return}
  if(a.closest('nav')||a.classList.contains('logo'))savedScroll=null;
  else if(!sub&&a.hash&&a.hash.includes('/'))savedScroll={origin:route,y:scrollY};
  if(a.hash&&a.hash===location.hash&&!a.target){event.preventDefault();window.scrollTo(0,0);$('#content').focus({preventScroll:true})}return
 }
 let b=event.target.closest('button');if(!b)return;
 if(b.dataset.answer!=null)setChoice(Number(b.dataset.answer));
 if(b.dataset.reset){$('#content').innerHTML=benchPage(sub);calculate(sub);$('#bench select,#bench input').focus();say('Reset to the example')}
 switch(b.id){
 case 'clearPrep':all('.prep').forEach(el=>el.checked=false);delete journal.prep[sub];save();say('Ingredients unchecked');break;
 case 'settings':panelPage('settings');break;
 case 'offline':case 'installInfo':panelPage('offline');checkOffline();break;
 case 'close':panel.close();break;
 case 'export':exportBackup();break;
 case 'import':$('#file').value='';$('#file').click();break;
 case 'confirm':if(pending){journal=pending;pending=null;save();appearance();panel.close();render();say('Journal restored')}break;
 case 'cancel':pending=null;$('#importstatus').textContent='Current journal kept.';break;
 case 'install':if(installEvent){try{await installEvent.prompt();await installEvent.userChoice}catch{}installEvent=null;if($('#installAction'))$('#installAction').innerHTML=''}break;
 case 'check':{
  let v=$('#version');v.textContent='Checking…';b.disabled=true;
  try{if(!navigator.onLine||!reg)throw Error('offline');await reg.update();
    let worker=reg.installing;if(worker)await new Promise(resolve=>{let timer=setTimeout(resolve,15000);worker.addEventListener('statechange',()=>{if(['installed','activated','redundant'].includes(worker.state)){clearTimeout(timer);resolve()}})});
    if(reg.waiting){statusLabel('Update ready');v.textContent='Close all Kitchen Why tabs and reopen to use the new version.'}
    else if(worker?.state==='redundant')v.textContent='Update interrupted. The previous version is still available.';
    else v.textContent=reg.installing?'Downloading the new files.':'No pending update found.'
  }catch{v.textContent='Could not check. Try again when online.'}b.disabled=false;break}
 case 'mark':toggle('saved');break;
 case 'done':toggle('done');break;
 case 'clear':$('#query').value='';if($('#filter'))$('#filter').value='0';filter();$('#query').focus();break;
 }
});
document.addEventListener('input',e=>{
 if(e.target.id==='query')filter();
 if(e.target.closest('#bench'))calculate(sub);
 if(e.target.id==='note'){let val=e.target.value;if(val.trim())journal.notes[sub]=val;else delete journal.notes[sub];$('#autosave').textContent=save()?(val.trim()?'Saved on this device.':'Note cleared.'):'Not saved. Export a backup.'}
});
document.addEventListener('change',e=>{
 let f=e.target;
 if(f.id==='filter')filter();
 if(f.classList.contains('prep')){journal.prep[sub]=all('.prep:checked').map(el=>Number(el.dataset.index));save()}
 if(f.id==='file')readBackup(f.files[0]);
 if(f.closest('#bench'))calculate(sub);
 if(f.id==='theme'||f.id==='size'){
 journal[f.id]=(f.id==='theme'?['paper','dark','auto']:['regular','large'])[Number(f.value)];save();appearance();
 }
});
panel.addEventListener('close',()=>{pending=null;panel.innerHTML=''});
window.addEventListener('hashchange',()=>render());
$('#settings').innerHTML=icon('settings');statusLabel('Checking');render(false);checkOffline();

