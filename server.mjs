import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {dirname,resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=dirname(fileURLToPath(import.meta.url));
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.pdf':'application/pdf','.txt':'text/plain; charset=utf-8'};
const server=createServer(async(req,res)=>{try{let route=decodeURIComponent(new URL(req.url,'http://localhost').pathname); if(route.endsWith('/'))route+='index.html';const path=resolve(root,'.'+route);if(!path.startsWith(root+sep)||route.split('/').some(x=>x.startsWith('.'))||!types[extname(path)]){res.writeHead(404);return res.end('Not found');}if(!(await stat(path)).isFile())throw new Error('not found');res.writeHead(200,{'Content-Type':types[extname(path)],'X-Content-Type-Options':'nosniff'});res.end(await readFile(path));}catch{res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end(await readFile(resolve(root,'404.html')));}});
server.listen(Number(process.env.PORT||3000),'127.0.0.1',()=>console.log(`Portfolio: http://localhost:${server.address().port}`));
