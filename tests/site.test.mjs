import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {parseNote,safeUrl} from '../src/markdown.mjs';
import {courses,projects} from '../content/catalog.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
execFileSync(process.execPath,['scripts/build.mjs'],{cwd:root});
const out=path.join(root,'dist');
const files=await fs.readdir(out);const pages=files.filter(f=>f.endsWith('.html'));
test('all expected page types exist',()=>{
 for(const file of ['index.html','courses.html','projects.html','admissions.html','research.html','about.html','contact.html','404.html'])assert.ok(files.includes(file),file);
 assert.ok(!pages.some(x=>/^(course|project)-/.test(x)));
});
test('local links, assets and fragment targets exist',async()=>{
 let checked=0;
 for(const name of pages){const html=await fs.readFile(path.join(out,name),'utf8');
  for(const [,value] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
   if(/^(https:|mailto:|data:)/.test(value))continue;
   assert.ok(!/^(javascript:|http:|\/\/)/.test(value),value);
   const [relativeWithQuery,hash]=value.split('#');const relative=relativeWithQuery.split('?')[0];const target=path.join(out,relative||name);
   await fs.access(target);if(hash){const targetHtml=await fs.readFile(target,'utf8');assert.ok(targetHtml.includes(`id="${hash}"`),`${name} → ${value}`);}checked++;
  }
 }
 assert.ok(checked>100);
});
test('pages have accessible landmarks, unique IDs and metadata',async()=>{
 for(const name of pages){const html=await fs.readFile(path.join(out,name),'utf8');assert.match(html,/<html lang="zh-CN"/);assert.match(html,/<main id="main"/);assert.match(html,/<title>[^<]+<\/title>/);assert.match(html,/<meta name="description"/);assert.equal((html.match(/<h1[ >]/g)||[]).length,1,name);const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(x=>x[1]);assert.equal(new Set(ids).size,ids.length,name);}
});
test('preview is noindex; unavailable resources are not fake links',async()=>{
 const home=await fs.readFile(path.join(out,'index.html'),'utf8');assert.match(home,/noindex, nofollow/);
 assert.ok(!home.includes('href="#"'));
});
test('site output has no personal email or phone-like identifier',async()=>{
 for(const name of pages){const html=await fs.readFile(path.join(out,name),'utf8');assert.ok(!/[\w.+-]+@(?:qq|163|gmail|outlook)\.com/i.test(html),name);assert.ok(!/(?<![0-9])1[3-9][0-9]{9}(?![0-9])/.test(html),name);}
});
test('Markdown raw HTML is escaped and headings are linked',()=>{
 const note=parseNote('---\ntitle: Test\nsummary: Test\nsection: research\ntag: Note\nstatus: draft\n---\n## Test heading\n\n<script>alert(1)</script>\n\n- item\n','sample');assert.ok(!note.html.includes('<script>'));assert.match(note.html,/&lt;script&gt;/);assert.equal(note.toc.length,1);assert.match(note.html,/id="section-1"/);
});
test('external URLs reject dangerous protocols',()=>{
 assert.throws(()=>safeUrl('javascript:alert(1)'));assert.throws(()=>safeUrl('http://example.com'));assert.equal(safeUrl('https://example.com'),'https://example.com/');
});

test('CSU undergraduate identity replaces generic slogans',async()=>{
 const home=await fs.readFile(path.join(out,'index.html'),'utf8');
 assert.match(home,/<h1>EE<span>Compass<\/span><\/h1>/);
 assert.match(home,/电气工程学习资源库/);
 for(const name of pages){const html=await fs.readFile(path.join(out,name),'utf8');assert.ok(!html.includes('从课堂出发')&&!html.includes('把想法做出来'),name);}
 assert.match(home,/学生自主整理/);
});
test('private preview and deployment target only the built site',async()=>{
 const v=JSON.parse(await fs.readFile(path.join(root,'vercel.json'),'utf8'));
 const c=JSON.parse(await fs.readFile(path.join(root,'.devcontainer/devcontainer.json'),'utf8'));
 assert.equal(v.outputDirectory,'dist');assert.equal(v.public,false);
 assert.deepEqual(c.forwardPorts,[4173]);
 assert.equal(c.postStartCommand,'node scripts/start-preview.mjs');
});

test('all resource rows link directly to original directories',async()=>{for(const [name,items] of [['courses.html',courses],['projects.html',projects]]){const html=await fs.readFile(path.join(out,name),'utf8');for(const item of items)assert.ok(html.includes('href="'+item.repository+'"'),item.title);assert.ok(!html.includes('学习目录'));}});

test('placeholder sections and external resource tabs',async()=>{for(const name of ['research.html']){const html=await fs.readFile(path.join(out,name),'utf8');assert.match(html,/待开发/);}for(const name of ['index.html','courses.html','projects.html']){const html=await fs.readFile(path.join(out,name),'utf8');for(const [tag] of html.matchAll(/<a\b[^>]*href="https:\/\/github\.com\/[^"]+"[^>]*>/g)){assert.match(tag,/target="_blank"/);assert.match(tag,/rel="noopener noreferrer"/);}}});

test('admissions consultation is available',async()=>{const html=await fs.readFile(path.join(out,'admissions.html'),'utf8');for(const label of ['免费','初步规划与定位','45 分钟','香港博士申请','联系咨询','zxxyuuua'])assert.ok(html.includes(label),label);});
