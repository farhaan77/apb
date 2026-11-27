import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('out');
const port=Number(process.env.PORT||3000);
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.txt':'text/plain; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.mp4':'video/mp4'};
createServer(async(req,res)=>{
  try {
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    let file=path.resolve(root,`.${pathname}`);
    const relative=path.relative(root,file);
    if(relative.startsWith('..')||path.isAbsolute(relative)) {res.writeHead(403);res.end('Forbidden');return;}
    if((await stat(file)).isDirectory()) file=path.join(file,'index.html');
    const contents=await readFile(file);
    const headers={'Content-Type':types[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow','Content-Length':contents.length};
    if(path.extname(file)==='.mp4'){
      headers['Accept-Ranges']='bytes';
      if(req.headers.range){
        const range=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
        const start=range?.[1]?Number(range[1]):Math.max(0,contents.length-Number(range?.[2]||0));
        const end=range?.[1]&&range[2]?Math.min(Number(range[2]),contents.length-1):contents.length-1;
        if(!range||(!range[1]&&!range[2])||start>=contents.length||start>end){res.writeHead(416,{'Content-Range':`bytes */${contents.length}`});res.end();return;}
        headers['Content-Range']=`bytes ${start}-${end}/${contents.length}`;
        headers['Content-Length']=end-start+1;
        res.writeHead(206,headers);res.end(req.method==='HEAD'?undefined:contents.subarray(start,end+1));return;
      }
    }
    res.writeHead(200,headers);
    res.end(req.method==='HEAD'?undefined:contents);
  } catch {
    res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});
    res.end(await readFile(path.join(root,'404.html')).catch(()=>Buffer.from('Not found')));
  }
}).listen(port,'127.0.0.1',()=>console.log(`APB production preview: http://127.0.0.1:${port}`));
