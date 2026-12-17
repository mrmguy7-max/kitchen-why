const TOOLS={
 roux:["White sauce lab","pot","Match the roux to the job. Check your own ratio.","roux","sauceGuide roux color rescue"],
 fix:["Rescue a dish","bowl","Too salty, too sweet, too flat? Start with the symptom.","starch","season acid sugarcookies sugarcake ratio flour"],
 dough:["Baker’s percentages","bread","Change the flour weight and rebuild a lean dough.","ratio","ratio hydration weight"],
 oven:["Oven adjustments","cake","Switch heat, pan finish or fan. Know when to check.","heat","dark fan pans cake"],
 area:["Change the pan","pan","Scale the batter or see how its depth changes.","area","size pans"],
 altitude:["At elevation","pot","Compare an open boil with baking in thinner air.","altitude","high highbake"],
 dressing:["Dressing ratio","bowl","Tune the volume, then balance oil and acid.","emulsion","emulsion mustard"],
 safety:["Temperature guide","pan","Where to probe and how hot the center must get.","probe","food probe"]
};
function select(id,title,values,index=0){
 return '<label>'+title+'<select id="'+id+'">'+values.map((t,i)=>'<option value="'+i+'" '+(i===index?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label>';
}
function number(id,title,val,min,max){
 return '<label>'+title+'<input type="number" id="'+id+'" inputmode="decimal" value="'+val+'" required min="'+min+'" max="'+max+'" step="any"></label>'
}
const pair=(...v)=>'<div class="pairs">'+v.join('')+'</div>';
const byId=id=>document.getElementById(id);
const val=id=>Number(byId(id).value);
const fmt=x=>x>0&&x<.01?Number(x.toPrecision(2)):+x.toFixed(2);
const deg=f=>Math.round(f)+'°F / '+Math.round((f-32)*5/9)+'°C';
const out=(v,t)=>'<div class="value">'+v+'<small>'+t+'</small></div>';
const promptResult=(heading,description)=>'<h3>'+esc(heading)+'</h3><p>'+esc(description)+'</p>';
const safetyTable=[
 ["Chicken, turkey & ground poultry",165,"Check the thickest breast plus the innermost thigh and wing on a whole bird. In a thin cutlet, insert a thin probe from the side."],
 ["Beef, pork, lamb & veal: whole cuts",145,"Steaks, roasts and chops need a 3-minute rest after reaching this temperature. Braising cuts may need longer cooking for tenderness."],
 ["Ground beef, pork, lamb & veal",160,"Insert from the side of a thin patty to place the sensing area in the center."],
 ["Fish",145,"Check the thickest section, away from bones."],
 ["Egg dishes",160,"Check the center of a baked egg dish. Cook individual eggs until whites and yolks are firm. Use the casserole row for casseroles."],
 ["Leftovers & casseroles",165,"Check several places including the center; fillings and layers can conceal cold spots."]
];
function controls(id){
 const pan=(prefix,heading,init)=>'<fieldset><legend>'+heading+'</legend>'+select(prefix+'shape','Shape',['Round','Square / rectangular'])+pair(number(prefix+'x','Diameter',init,1,250),number(prefix+'y','Width',init,1,250),number(prefix+'n','Pan count',1,1,50))+'</fieldset>';
 switch(id){
 case 'roux': return select('finish','Desired consistency',['Thin · soups','Medium · coats a spoon','Thick · fillings'],1)+pair(number('cups','Total liquid (US cups)',2,0.25,100),number('fl','Flour in batch (tbsp)',4,0,500))+'<p class="hint">Count the stock, milk and any measured juices. Use level spoonfuls of all-purpose flour. Change the flour to check a batch already in the pan.</p>';
 case 'fix': return select('symptom','What happened?',[...RESCUES,...FIXES].map(a=>a[0]))+'<div id="diagnosis"></div><fieldset><legend>Scale back into balance</legend><p>For an unbaked mixture, enter the same ingredient in matching units. Example: 150 g sugar instead of 100 g.</p>'+pair(number('wanted','Recipe calls for',100,.01,100000),number('actual','Actually added',150,0,100000))+number('other','Another ingredient in the original recipe',200,0,100000)+'</fieldset>';
 case 'dough': return pair(number('flour','Total flour (g)',500,1,100000),number('hydr','Water (%)',65,10,180),number('salt','Salt (%)',2,0,10),number('yeast','Instant yeast (%)',1,0,10))+'<p class="hint">Flour is always 100%. Count any starter flour and water in the totals, not twice. This is a four-ingredient calculation, not a complete recipe.</p>';
 case 'oven': return select('mode','What are you changing?',['Set point only','Light to almost-black metal cake pan','Light nonstick, similar metal and thickness','Conventional to fan, no auto-conversion','Oven already converts for convection','Glass or ceramic instead of metal'])+pair(number('base','Recipe (°F)',350,200,550),number('dial','Proposed (°F)',375,200,550))+'<p class="hint">Start with a conventional recipe. Only change one factor at a time. An early check is not a new finish time.</p>';
 case 'area': return '<p>Use inside dimensions in inches or centimeters throughout. For square pans enter the same length and width. Use straight-sided pans.</p>'+pan('a','Recipe pans',8)+pan('b','New pans',9);
 case 'altitude': return number('ft','Elevation (feet)',5000,0,10000)+'<p class="hint">Approximate, for water in an open pot. Weather changes the reading. Not for canning or pressure cooking.</p>';
 case 'dressing': return pair(number('yield','Oil + vinegar (tbsp)',8,1,256),number('oil','Oil per 1 part vinegar',3,0.25,10))+'<p>Use US tablespoons. This simple volume split leaves mustard and seasonings to taste.</p>';
 case 'safety': return select('meat','Select food',safetyTable.map(a=>a[0]))+'<p>US minimum internal temperatures. Put the thermometer’s sensing area in the thickest part, away from bone, fat and gristle. Clean between uses.</p>';
 }}
function calculate(id){
 let box=byId('result'); const hide=(field,hidden)=>{byId(field).disabled=hidden;byId(field).parentNode.hidden=hidden};
 if(id==='area') for(const k of ['a','b']){
  hide(k+'y',!val(k+'shape')); byId(k+'x').parentNode.firstChild.nodeValue=val(k+'shape')?'Length':'Diameter';byId(k+'n').step='1'
 }
 if(id==='oven')hide('dial',!!val('mode'));
 if(id==='fix'){
  let [_,a,b,t]=[...RESCUES,...FIXES][val('symptom')];
  byId('diagnosis').innerHTML='<div class="answer">'+promptResult(a,b)+go('lesson/'+t,'Read: '+findLesson(t).title,'textlink')+'</div>';
 }
 let wrong=Array.from(byId('bench').querySelectorAll('input:enabled')).find(f=>!f.validity.valid||f.value==='');
 if(wrong){box.innerHTML='<p>'+esc(wrong.parentNode.firstChild.nodeValue)+': enter '+(wrong.step==='1'?'a whole number':'a number')+' from '+wrong.min+' to '+wrong.max+'.</p>';return}
 let html='';
 if(id==='roux'){
  let n=val('finish')+1, cups=val('cups'), f=val('fl'),ratio=f/cups, want=n*cups;
  let compare=Math.abs(f-want)<.000001?'On target. Before adding more flour, stir through a gentle simmer. Taste only after the flour has cooked through.':f>want?'Above target. To match the ratio, bring the total liquid to '+fmt(f/n)+' cups. Add gradually, checking the texture.':'Below target by '+fmt(want-f)+' tbsp flour. Before cooking, adjust the roux. If already cooking, first check heat and reduction. Never sprinkle dry flour into hot sauce.';
  html=pair(out(fmt(want)+' tbsp','flour'),out(fmt(want)+' tbsp','butter'))+'<p>Starting ratio: '+n+' tbsp each per cup, by volume. A dark roux thickens less than a pale one.</p>'+promptResult('Your batch: '+fmt(ratio)+' tbsp flour per cup',compare);
 }
 if(id==='fix'){
  let w=val('wanted'),x=val('actual'),m=x/w,o=val('other');
  html=x>w?promptResult(fmt(m)+'× the original recipe','No more of the excess ingredient. For the other ingredient, target '+fmt(o*m)+' total. Add '+fmt(o*(m-1))+' if you already put in '+o+'. Repeat for each other ingredient. Use the same units as that ingredient. Check capacity and preserve pan depth. If mixing is already complete or the excess is extreme, a fresh batch may be better.'):x<w?promptResult('Short by '+fmt(w-x),'If the method still allows, add the difference to the original formula. Keep other amounts unchanged.'):promptResult('The quantity matches.','Check units, method and ingredient type before changing anything.');
 }
 if(id==='dough'){
  const f=val('flour'),w=f*val('hydr')/100,s=f*val('salt')/100,y=f*val('yeast')/100;
  html=pair(out(fmt(w)+' g','total water'),out(fmt(s)+' g','salt'),out(fmt(y)+' g','instant yeast'),out(fmt(f+w+s+y)+' g','dough'))+'<p>Water = '+f+' × '+val('hydr')+' ÷ 100. The same hydration can feel very different with whole grain. Scale by changing the flour first.</p>';
 }
 if(id==='oven'){
  let f=val('base'), m=val('mode'),x=val('dial');
  let r=[
  [deg(x),x>f?'Expect faster surface browning. A thick center may still lag. Check before the recipe time and test the center; don’t multiply minutes by a temperature ratio.':x<f?'Allow more time for the center. Expect a paler crust and possible extra moisture loss during the longer bake. Check near the recipe time and again as needed.':'The setting matches. Depth, rack position and oven calibration can still move the finish.'],
  ['Trial: '+deg(f-25),'For a layer cake written for light metal. Inspect through the door about 5 to 10 minutes early. Compare the edges and center. Don’t subtract again for a fan.'],
  ['Start at '+deg(f),'A release coating alone does not call for a temperature cut. Inspect early if the material or thickness differs.'],
  ['Trial: '+deg(f-25),'Check early for faster drying and browning. For delicate cakes, consider conventional heat first.'],
  ['Enter '+deg(f),'Let the oven handle its own adjustment. Do not lower the setting a second time.'],
  ['Check the pan instructions','Glass and ceramic retain heat and respond differently to sudden changes. Use a recipe tested for your pan; avoid thermal shock.']
  ][m];html=promptResult(...r)+'<p>Recipe: '+deg(f)+'. Stay within cookware limits. This comparison concerns baking quality, not safe cooking times for meat.</p>';
 }
 if(id==='area'){
  let footprint=p=>(val(p+'shape')?val(p+'x')*val(p+'y'):Math.PI*Math.pow(val(p+'x')/2,2))*val(p+'n');
  let a=footprint('a'),b=footprint('b'),z=b/a;
  html=pair(out((z<.01||z>100?(z.toPrecision(3)):fmt(z))+'×','batter for same depth'),out((100/z<.01?(100/z).toPrecision(2):fmt(100/z))+'%','depth with same batter'))+'<p>New total area ÷ original: '+fmt(b)+' ÷ '+fmt(a)+' square units. Keep the original fill depth and room for rise. Bake any excess separately rather than overfilling. Pan shape can still change timing.</p>';
 }
 if(id==='altitude'){
 let f=val('ft'), pts=[[0,212],[2000,208],[5000,203],[7500,198],[10000,193]],i=pts.findIndex((a,i)=>i>0&&a[0]>=f), [x,y]=pts[i-1],[u,v]=pts[i],z=y+(v-y)*(f-x)/(u-x);
 html=promptResult('Boils near '+deg(z),'Compared with 212°F / 100°C at sea level. A harder boil uses up more water without making it much hotter. '+(f>=3000?'Covered simmering may help retain water while foods cook longer. For cakes, test a small adjustment using a local elevation guide; faster gas expansion can outpace setting. Watch yeast dough by its rise.':'Start with the original formula. Check your actual result before making an elevation adjustment.'))+'<p>Estimate interpolated between Colorado State University reference points.</p>';
 }
 if(id==='dressing'){
 let n=val('yield'),r=val('oil'),v=n/(1+r);
 html=pair(out(fmt(n-v)+' tbsp','oil'),out(fmt(v)+' tbsp','vinegar'))+'<p>At '+r+':1, divide '+n+' by '+fmt(1+r)+' to find the vinegar. Whisk mustard into it, trickle in oil and taste on a leaf. A higher ratio softens the acid per bite.</p>';
 }
 if(id==='safety'){
 const [name,f,why]=safetyTable[val('meat')];html=promptResult(deg(f)+(f===145&&val('meat')===1?' + 3 min rest':''),why)
 }
 box.innerHTML=html;
}
function benchPage(id){
 let [title,art,subtitle,lessonId,refs]=TOOLS[id];
 return '<article class="reading">'+go("tools","← Kitchen tools","back")+'<h1>'+title+'</h1><p class="lead">'+subtitle+'</p><section id="bench" class="paper">'+controls(id)+'<div class="answer" id="result" aria-live="polite"></div><button type="button" class="soft" data-reset="'+id+'">Reset tool</button></section>'+go('lesson/'+lessonId,findLesson(lessonId).title+' →','related')+sources(refs.split(" "))+'</article>';
}
