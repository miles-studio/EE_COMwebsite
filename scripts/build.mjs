import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import site from '../site.config.mjs';
import {courses,projects,researchTopics,papers,resourceRepositories} from '../content/catalog.mjs';
import {esc,safeUrl,parseNote} from '../src/markdown.mjs';
import {icon,link,tags,status,heading,sectionHead,card,feature,articleList,filters,noResults,layout} from '../src/components.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out=path.join(root,'dist');
const noteFiles=(await fs.readdir(path.join(root,'content/notes'))).filter(f=>f.endsWith('.md')).sort();
const notes=[];
for(const f of noteFiles){const n=parseNote(await fs.readFile(path.join(root,'content/notes',f),'utf8'),f.slice(0,-3));if(site.preview||n.status==='published')notes.push(n);}
for(const list of [courses,projects]){
 const ids=new Set();for(const item of list){if(!/^[a-z0-9-]+$/.test(item.slug)||ids.has(item.slug))throw new Error('Invalid / duplicate slug');ids.add(item.slug);if(item.repository)safeUrl(item.repository);}
}
if(site.url)safeUrl(site.url);
safeUrl(site.github);
if(site.contactEmail&&!/^[A-Za-z0-9._+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(site.contactEmail))throw new Error('Invalid public contact email');
for(const p of papers){if(!p.title||!p.authors||!p.year||!p.url)throw new Error('Incomplete paper metadata');safeUrl(p.url);}
const searchItems=[...courses.map(x=>({title:x.title,summary:x.summary,category:'课程',keywords:[x.en,...x.tags].join(' '),href:x.repository})),...projects.map(x=>({title:x.title,summary:x.summary,category:'项目',keywords:[x.en,...x.tags].join(' '),href:x.repository})),];
const pages=new Map();
const add=(filename,title,description,active,body,article=false)=>pages.set(filename,layout({site,title,description,active,body,filename,searchItems,article}));
const crumb=label=>`<div class="breadcrumb"><a href="index.html">首页</a>${icon('chevron')}<span>${esc(label)}</span></div>`;
const pathways=[['01 / COURSES','本科课程','课件 · 复习 · 实验参考','courses.html'],['02 / PROJECTS','课程设计','仿真模型 · 设计报告','projects.html'],['03 / ADMISSIONS','保研与留学','待开发','admissions.html'],['04 / RESEARCH','科研阅读','待开发','research.html']];
const resourceRows=items=>`<div class="article-list">${items.map(x=>`<a class="row-link" href="${esc(safeUrl(x.repository))}" target="_blank" rel="noopener noreferrer" data-filter-item data-category="${esc(x.category)}" data-search="${esc(x.title+' '+x.category)}"><div class="row-title">${esc(x.title)}</div><span class="row-label">${esc(x.category)}</span>${icon('northeast')}</a>`).join('')}</div>`;
const homepage=`<section class="hero"><div class="hero-copy"><div class="eyebrow">ELECTRICAL ENGINEERING / RESOURCES</div><h1>EE <span>Commons</span></h1><p class="hero-kicker">课程资料与工程实践资源库</p><p>课程学习、实验参考与课程设计资料。</p><div class="hero-buttons">${link('courses.html','查看课程资源','btn btn-primary')}${link('projects.html','查看课程设计','text-link','northeast')}</div><div class="hero-note">学生自主整理</div></div><figure class="hero-art"><img src="assets/hero.svg" width="600" height="480" fetchpriority="high" alt="电路板、代码和波形工程概念插画"><figcaption>COURSEWORK / SIMULATION / PROJECTS</figcaption></figure></section><section class="paths" aria-label="资源栏目">${pathways.map(([en,name,sub,url])=>`<a class="path" href="${url}"><span class="serial">${en}</span><h2>${name}</h2><p>${sub}</p>${icon('northeast')}</a>`).join('')}</section><section class="section dual"><div>${sectionHead('COURSE ARCHIVE','本科课程资料','courses.html','全部课程')}${resourceRows(courses.filter(x=>['电路','电力电子技术','微机原理','嵌入式控制及应用'].includes(x.title)))}</div><div>${sectionHead('PROJECT INDEX','课程设计','projects.html','全部课设')}${resourceRows(projects.slice(0,3))}</div></section><div class="compact-source" style="margin-bottom:40px">${link(resourceRepositories.courses,'完整课程仓库','text-link','northeast')}${link(resourceRepositories.projects,'电力电子课设仓库','text-link','northeast')}</div>`;
add('index.html','',site.description,'',homepage);
add('courses.html','课程资源','原仓库课程目录。','courses',`${crumb('课程资源')}${heading('COURSE ARCHIVE','本科课程资料','点击课程名称，直接进入原仓库资料目录。')}<section class="page-body" data-filter-root>${filters(['基础课程','专业课程','实验报告'],'搜索课程…')}${resourceRows(courses)}${noResults}<p>${link(resourceRepositories.courses,'完整课程资料仓库','text-link','northeast')}</p></section>`);
add('projects.html','课程设计','原仓库课设目录。','projects',`${crumb('课程设计')}${heading('PROJECT INDEX','课程设计与工程制图','点击项目名称，直接查看原仓库资料。')}<section class="page-body">${resourceRows(projects)}</section>`);
add('admissions.html','升学指南','待开发。','admissions',`${crumb('升学指南')}${heading('ACADEMIC PATHWAYS','升学指南','待开发')}`);
add('research.html','科研笔记','待开发。','research',`${crumb('科研笔记')}${heading('RESEARCH NOTES','科研笔记','待开发')}`);
add('about.html','关于平台','认识 EE Commons，以及内容分享与隐私原则。','about',`${crumb('关于平台')}${heading('ABOUT / EE COMMONS','关于资源库','EE Commons 是电气工程学习资料与实践项目分享网站，由学生自主整理维护。')}<div class="page-body"><p class="about-intro">围绕本科课程、实验和课程设计整理资料，<br>同时记录科研入门与升学准备中的经验。</p><div class="about-grid"><article>${icon('book')}<h2>让资料更容易找到</h2><p>按课程和主题整理内容，让每份资料都能找到合适的位置。文件与说明一起维护，而不只是堆积下载链接。</p></article><article>${icon('code')}<h2>保留开发中的过程</h2><p>这里既放完整项目，也记录尚在进行的探索。区分已验证结果、待解决问题和下一步计划。</p></article><article>${icon('shield')}<h2>尊重隐私与来源</h2><p>以独立运营身份维护网站。分享资料前检查内容中的身份信息与分享权限，保留第三方应有的署名和许可。</p></article><article>${icon('cap')}<h2>经验不等于承诺</h2><p>升学内容用于分享思路，不承诺录取结果。未来的咨询服务会单独说明范围，当前没有收费或预约功能。</p></article></div><div class="notice">网站当前处于${site.preview?'预览':'持续建设'}阶段。课程与项目目录不代表对应文件已经发布；下载入口只会在资料准备好后开放。</div>${link('contact.html','交流与反馈','btn','northeast')}</div>`);
add('contact.html','交流与反馈','平台反馈入口与咨询服务状态。','about',`${crumb('交流与反馈')}${heading('CONTACT / GET IN TOUCH','资料补充与问题反馈','发现目录问题、希望补充资料，或对某个主题有建议，可以从这里了解反馈方式。')}<div class="page-body detail-grid"><article class="prose"><h2>内容与项目更新</h2><p>通过独立 GitHub 主页关注项目更新。课程与课设资料已链接至原资源仓库。</p><p><a class="btn" href="${esc(safeUrl(site.github))}" target="_blank" rel="noopener noreferrer">访问 GitHub 主页 ${icon('northeast')}</a></p><h2>分享之前</h2><p>不要在公开反馈中提交成绩单、证件、私人邮箱、电话号码或完整申请材料。贡献课程资料时，请先确认有权分享，并删除无关个人信息。</p><h2>联系邮箱</h2>${site.contactEmail?`<p><a href="mailto:${esc(site.contactEmail)}">${esc(site.contactEmail)}</a></p>`:'<p>专用运营邮箱尚未开放。此页面不会收集或上传个人信息。</p>'}</article><aside class="side-card"><h2>咨询与预约</h2><p>当前尚未开放付费咨询，不提供付款入口或“保录取”承诺。</p><button class="btn" disabled>预约暂未开放</button><p>正式上线前，会另行公布服务内容、收费方式与隐私说明。</p></aside></div>`);
add('404.html','页面未找到','这个页面暂时不存在。','',`<div class="not-found"><div class="code">404</div><h1>这条路径，还没有内容。</h1><p>页面可能已移动，试试课程目录或站内搜索。</p>${link('index.html','回到首页','btn btn-primary')}</div>`);
// Keep compatibility with the previous prototype's shared project URL.
add('inverter.html','单相桥式逆变电路','项目入口已更新。','projects',`${heading('PROJECT / MOVED','这个项目有了新的页面。','继续查看单相桥式逆变电路的项目目录。')}<div class="page-body">${link(resourceRepositories.projects,'查看项目','btn btn-primary')}</div>`);
await fs.rm(out,{recursive:true,force:true});await fs.mkdir(out,{recursive:true});
await fs.cp(path.join(root,'public'),out,{recursive:true});
// Use one deterministic version for all internal navigation and static assets.
const version=createHash('sha256').update(JSON.stringify([...pages])).digest('hex').slice(0,12);
for(const [name,html] of pages){
 const versioned=html.replace(/(href|src)="([a-z0-9-]+\.html|assets\/[a-z0-9._-]+)"/g,(_,attr,url)=>attr+'="'+url+'?v='+version+'"');
 await fs.writeFile(path.join(out,name),versioned);
}
await fs.writeFile(path.join(out,'robots.txt'),site.preview?'User-agent: *\nDisallow: /\n':`User-agent: *\nAllow: /\n${site.url?`Sitemap: ${site.url}/sitemap.xml\n`:''}`);
if(site.url){const urls=[...pages.keys()].filter(n=>!['404.html','inverter.html'].includes(n));await fs.writeFile(path.join(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(n=>`<url><loc>${esc(new URL(n==='index.html'?'':n,site.url+'/').href)}</loc></url>`).join('')}</urlset>`);}
await fs.writeFile(path.join(out,'_headers'),`/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'none'\n`);
console.log(`Built ${pages.size} pages → dist/ (${site.preview?'preview: noindex':'production'})`);
