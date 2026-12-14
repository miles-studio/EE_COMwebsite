import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const port = Number(process.env.PORT || 4173);
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8','.xml':'application/xml; charset=utf-8'};
await fs.access(path.join(root,'index.html')).catch(() => {throw new Error('Run npm run build before preview.');});
http.createServer(async (req,res) => {
  if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405);res.end();return; }
  try {
    const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    let relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    const file = path.resolve(root,relative);
    if (!file.startsWith(root+path.sep)) { res.writeHead(403);res.end('Forbidden');return; }
    let body; let code = 200; let ext = path.extname(file);
    try { body = await fs.readFile(file); } catch { body = await fs.readFile(path.join(root,'404.html'));code=404;ext='.html'; }
    res.writeHead(code, {'Content-Type':types[ext]||'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':'no-store'});
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch {res.writeHead(400);res.end('Bad request');}
}).listen(port, '0.0.0.0', () => console.log(`Preview: http://localhost:${port}`));
