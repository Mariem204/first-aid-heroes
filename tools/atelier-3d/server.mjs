import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'
const root=path.dirname(new URL(import.meta.url).pathname); fs.mkdirSync(path.join(root,'out'),{recursive:true})
http.createServer((q,r)=>{
  const u=new URL(q.url,'http://x')
  if(q.method==='POST'&&u.pathname==='/save'){const n=u.searchParams.get('n'); if(!/^[a-z0-9-]+\.webp$/.test(n)){r.writeHead(400).end();return}
    const b=[]; q.on('data',d=>b.push(d)); q.on('end',()=>{fs.writeFileSync(path.join(root,'out',n),Buffer.concat(b)); r.end('ok')}); return}
  const f=path.normalize(path.join(root,u.pathname==='/'?'index.html':u.pathname))
  if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404).end();return}
  r.writeHead(200,{'content-type':({'.html':'text/html','.js':'text/javascript','.webp':'image/webp'})[path.extname(f)]||'application/octet-stream','cache-control':'no-store'}); fs.createReadStream(f).pipe(r)
}).listen(5199,'127.0.0.1')
