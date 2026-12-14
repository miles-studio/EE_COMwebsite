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
test('all expected page types and detail pages exist',()=>{
 for(const file of ['index.html','courses.html','projects.html','admissions.html','research.html','about.html','contact.html','404.html'])assert.ok(files.includes(file),file);
 for(const [prefix,items] of [['course',courses],['project',projects]])for(const item of items)assert.ok(files.includes(`${prefix}-${item.slug}.html`));
});
test('local links, assets and fragment targets exist',async()=>{
 let checked=0;
 for(const name of pages){const html=await fs.readFile(path.join(out,name),'utf8');
  for(const [,value] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
   if(/^(https:|mailto:|data:)/.test(value))continue;
   assert.ok(!/^(javascript:|http:|\/\/)/.test(value),value);
   const [relative,hash]=value.split('#');const target=path.join(out,relative||name);
   await fs.access(target);if(hash){const targetHtml=await fs.readFile(target,'utf8');assert.ok(targetHtml.includes(`id="${hash}"`),`${name} → ${value}`);}checked++;
  }
 }
 assert.ok(checked>250);
});
test('pages have accessible landmarks, unique IDs and metadata',async()=>{
 for(const name of pages){const html=await fs.readFile(path.join(out,name),'utf8');assert.match(html,/<html lang="zh-CN"/);assert.match(html,/<main id="main"/);assert.match(html,/<title>[^<]+<\/title>/);assert.match(html,/<meta name="description"/);assert.equal((html.match(/<h1[ >]/g)||[]).length,1,name);const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(x=>x[1]);assert.equal(new Set(ids).size,ids.length,name);}
});
test('preview is noindex; unavailable resources are not fake links',async()=>{
 const home=await fs.readFile(path.join(out,'index.html'),'utf8');assert.match(home,/noindex, nofollow/);
 const course=await fs.readFile(path.join(out,'course-circuits.html'),'utf8');assert.match(course,/disabled>资料尚未发布/);assert.ok(!course.includes('href="#"'));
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
