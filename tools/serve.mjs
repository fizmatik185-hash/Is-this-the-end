import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname,resolve,sep} from 'node:path';
const types={'.woff2':'font/woff2','.html':'text/html; charset=UTF-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg'};
export function serve(port=5173,dir='dist',host='127.0.0.1'){
  const root=resolve(dir);
  return createServer(async(req,res)=>{
    try{
      let path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
      if(path.endsWith('/'))path+='index.html';
      const file=resolve(root,'.'+path);
      if(!file.startsWith(root+sep))throw Error();
      let b=await readFile(file);
      res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','Content-Length':b.length,'Cache-Control':'no-cache'});
      res.end(b);
    }catch{res.writeHead(404);res.end('404')}
  }).listen(port,host);
}
if(process.argv[1].endsWith('/serve.mjs')){
  const port=Number(process.env.PORT||5173);
  serve(port,process.argv[2],process.env.HOST||'127.0.0.1');
  console.log('Game server on port '+port);
}
