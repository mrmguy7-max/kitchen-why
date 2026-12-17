"""Rebuild Kitchen Why's offline inventory after editing the static app. Python 3.8+."""
from pathlib import Path
import json, hashlib

TEMPLATE = r"""/* Kitchen Why: one atomic offline edition, isolated to this installation. */
const PREFIX = 'kitchen-why:' + self.registration.scope + ':';
const CACHE = PREFIX + 'VERSION_STAMP';
const FILES = PRECACHE_FILES.map(f=>new URL(f,self.registration.scope).href);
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
    const hashes=ASSET_HASHES;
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

"""

def refresh():
    root = Path(__file__).resolve().parent
    runtime = {'.js', '.css', '.png', '.ttf', '.webmanifest', '.html', '.mp4', '.webp'}
    files = [f.name for f in sorted(root.iterdir()) if f.is_file() and f.name != 'sw.js' and f.suffix in runtime]
    if 'index.html' not in files or 'app.js' not in files:
        raise FileNotFoundError('Run with a complete app checkout')
    payloads = [(root/name).read_bytes() for name in files]
    hashes = [hashlib.sha256(payload).hexdigest() for payload in payloads]
    source = TEMPLATE.replace('PRECACHE_FILES', json.dumps(files, indent=1))
    source = source.replace('ASSET_HASHES', json.dumps(hashes, indent=2))
    version = hashlib.sha256(source.encode() + b''.join(payloads)).hexdigest()[:12]
    (root/'sw.js').write_bytes(source.replace('VERSION_STAMP', version).encode())
    print('Kitchen Why:', version, '/', len(files), 'assets')

if __name__ == '__main__':
    refresh()
