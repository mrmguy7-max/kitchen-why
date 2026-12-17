/* Kitchen Why: one atomic offline edition, isolated to this installation. */
const PREFIX = 'kitchen-why:' + self.registration.scope + ':';
const CACHE = PREFIX + 'd288db492f0c';
const FILES = [
 "DMSans_400Regular.ttf",
 "DMSans_700Bold.ttf",
 "Fraunces_400Regular.ttf",
 "Fraunces_400Regular_Italic.ttf",
 "app.js",
 "app.webmanifest",
 "carrot-still.webp",
 "carrot.mp4",
 "cases.js",
 "challenge.js",
 "climb-still.webp",
 "climb.mp4",
 "dishes.webp",
 "dressing-still.webp",
 "dressing.mp4",
 "films.js",
 "icon-180.png",
 "icon-192.png",
 "icon-512.png",
 "index.html",
 "ink-bowl.webp",
 "ink-bread.webp",
 "ink-cake.webp",
 "ink-carrot.webp",
 "ink-knife.webp",
 "ink-onion.webp",
 "ink-pan.webp",
 "ink-pot.webp",
 "lessons.js",
 "onion-plate.webp",
 "onion-still.webp",
 "onion.mp4",
 "pan-still.webp",
 "pan.mp4",
 "recipes.js",
 "roux-still.webp",
 "roux.mp4",
 "sources.js",
 "styles.css",
 "swaps.js",
 "tools.js",
 "water-still.webp",
 "water.mp4"
].map(f=>new URL(f,self.registration.scope).href);
const INDEX = new URL('index.html',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(FILES.map(url=>new Request(url,{cache:'reload'})));
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(x=>x.startsWith(PREFIX)&&x!==CACHE).map(x=>caches.delete(x)));
 await self.clients.claim();
})()));
self.addEventListener('message',e=>{
 if((e.data==='audit'||e.data==='repair')&&e.ports[0])e.waitUntil((async()=>{
  try{
   const cache=await caches.open(CACHE), entries=new Set((await cache.keys()).map(r=>r.url));
   const missing=FILES.filter(url=>!entries.has(url));
   if(missing.length&&e.data==='repair'){
    // Repair only byte-identical assets from this edition. Never mix old and new files.
    const hashes=[
  "20ccb90498d8ca511bb0be31a74eccd5f29fbe1161852ef72781b703929e98ec",
  "3764a2ce62fa95596c3315c1a0ca379e7cf827ed397c97fc036925b9b20b74dc",
  "9cede435056e96eb39ac587d57cc9509484d7fa18fbb0532f149f183af13b14d",
  "fd6128a21ac6e0614a587af4f4a2bbdf21afef0c9c9c1b7e002b9b4e5ec326e5",
  "6e7bbf27ac2d82c0996040374a27308ac2ea3ce01ebb43bf760b6df5c1d67fff",
  "92d29155cc583e63da63096fc2cc6c42f3794edbb5aa12f470161d24787f814a",
  "aad32b6fbd88f6d1f90f11bc0dfbbadb4ba225f7c4d2c1ccd6505bca085509ba",
  "3fbb1f85f376f8d39e0170b650bc8e30020bc86d0bb48aa457f4927771070d0d",
  "71a7df282bfedbe9b3e1cde7d4a86390be9f41d7c28405eebcfc8a1887eda30f",
  "40cb0ca25e56f0e3aa2e8ca4b69317499b2becac27dbe50897a771f3e5eba8c0",
  "31c4a94f59e6b78396e9eb246522ca5c84ef91406b11b04217d4fb8b6621c133",
  "c4ba1a2ff47c2029495c60496c06df25384930ad0a13b1e3d58a06c6376ba386",
  "567a163cfed3b7c9c9c09996de2a3862fd18f924fdbe9f1e774b70e4c6cf88bb",
  "c7838cfd48191f52139e4bfb36abe83d8af6c3aaa50b036d062c10edcf2e04b9",
  "d0d761203960c76ace90abe48aaf95a2541ebbefa8beb2fcf47b728faaa81322",
  "2969c7d77898b9291754808f167b59c2a23510edac2a4b0162b2e2e3e72ee188",
  "c6faa6571df9a61f7aa3654edfba9289e80facc025a8e6c5cce281d2f03a5ba3",
  "3888c458c76a05da045e1cb63075e76fd4a10155323309ece97d6d389862d082",
  "9fb77410256bb0bcacc78b2cb0072f39c440f847768baf59d4b714828835eb26",
  "06f89d8968c038a6b47abc7813da6a3a9edcfe1ed70482a2044172594f174e6c",
  "97fb9f90b54c704eeec78b4bd519add3392e5127ac88d607d8bb0f633ff9da0f",
  "4bdeb4ee9188d54905de4513c3f882ecf2650db13a3ae9966773908a105335b3",
  "2f11eb3180787a119832717047cb23c261cabcfc41f03117c8e023126b42dd71",
  "8aa0d8a60bcfdc182c9b25d8beaf3a120c05ffb360a79f4786c123ff1bb71bc1",
  "3bcb37b78e2833e5cc9719bd5eda1c46e4ded84a7d33510151822895c963a681",
  "a1bdec1099965c820859bbd8c3b70623dd331ab466bd143b02855ba31f8b3676",
  "f79a20f0b6599b3b6aec2af87409bb837273dbc9ceabc4a13c1d539960976c00",
  "77532dad99dc1d4765b228907a359abf8f03c780ae3c51fd3f6dd4253956ab0f",
  "5ff66f5eab668d087aaf3e1dd40b823267d56cf6e94960154a2fe4b24fdfeb82",
  "27b42e6ad246c3b2a57de63cd261cdf1fd5ba6c3b835f7ea803e224bf533a8c8",
  "2ae1cb102677194210101ed86413c227b5111cf80e1297a57a0a5fc4169523f2",
  "c14892e22c525f13a8b928a35e9477b05d928e4e490e857d49012d77ea6f54d2",
  "ee56176721b412efcaf32d4096ab2b3004422a18098c233b17f44bc35ee612ba",
  "bb4d1958996f1ee17d30a3d35516b256dc2de25976ca84c402ec89b9ce96176a",
  "8e9f3bf94b40c4fa44a8b7948b15653d14bf85c6b104e36ec891d0c821fa7f81",
  "01b485b8287426ef94863974f49f5a3d053066549e69f296c273d9f71be2df33",
  "df435fee5278c9c43c8701cdf2aa061bde383f6d94ac3b93639a61f79d96f8cb",
  "95f7374528e83fc9ca6daedbb4efe6e929d67ac69f5d58ba022e9c5012ac8ba2",
  "b7e3ad32947811f3dce1b6ccf36c9fdb4fce675e08b85b26cc046d3af2245126",
  "49b599e893d0111cef7ab756d67370aa88d93d951b1ac39769304911ea34b46b",
  "2b901ca2c2ca542b8c9c85535270764fda25ee96c8a60eae0cc32152452134b2",
  "eb001a84e699eaeac9825ef39d18f1a47fbc004485bef0a91ce7deb8daadbac4",
  "4b44ad0ed79030a396f13a622f80d2090709393ef3d401a2fe6c214eeee05c5c"
];
    for(const url of missing){
     const replacement=await fetch(url,{cache:'reload'});
     if(!replacement.ok)throw Error('asset');
     const digest=await crypto.subtle.digest('SHA-256',await replacement.clone().arrayBuffer());
     const hash=Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('');
     if(hash!==hashes[FILES.indexOf(url)])throw Error('different edition');
     await cache.put(url,replacement);entries.add(url);
    }
   }
   e.ports[0].postMessage(FILES.every(url=>entries.has(url))?'ok':'incomplete');
  }catch{e.ports[0].postMessage('incomplete')}
 })());
});
async function mediaResponse(response, range){
 const data=await response.arrayBuffer(),n=data.byteLength;
 const bad=()=>new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n,'Accept-Ranges':'bytes'}});
 const m=/^bytes=(\d*)-(\d*)$/i.exec(range.trim());
 if(!m||(!m[1]&&!m[2]))return bad();
 let start=m[1]?Number(m[1]):Math.max(0,n-Number(m[2]));
 let end=m[1]&&m[2]?Math.min(Number(m[2]),n-1):n-1;
 if(!Number.isSafeInteger(start)||start>=n||start<0||end<start)return bad();
 return new Response(data.slice(start,end+1),{status:206,statusText:'Partial Content',headers:{
  'Content-Type':'video/mp4','Accept-Ranges':'bytes','Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+n
 }})
}
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET')return;
 const u=new URL(req.url);u.hash='';u.search='';
 let url=u.href===self.registration.scope?INDEX:u.href;
 if(!FILES.includes(url))return;
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE), cached=await cache.match(url);
  if(!cached)return fetch(req);
  const range=req.headers.get('Range');
  return range&&url.endsWith('.mp4')?mediaResponse(cached,range):cached;
 })())
});

