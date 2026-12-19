import {esc, safeUrl} from './markdown.mjs';
export const icons = {
 arrow:'M4 12h16m-6-6 6 6-6 6', northeast:'M6 18 18 6M6 6h12v12', chevron:'m9 5 7 7-7 7',
 search:'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
 book:'M12 5c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 1zm0 0v15',
 chip:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
 wave:'M2 12c4-16 6 16 10 0s6 16 10 0', code:'m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18',
 bolt:'m13 2-9 12h7l-1 8 10-13h-7z', scan:'M4 8V4h4m8 0h4v4M4 16v4h4m8 0h4v-4M8 12h8m-4-4v8',
 orbit:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3 12h18M12 3c-6 6-6 12 0 18 6-6 6-12 0-18',
 cap:'m2 9 10-5 10 5-10 5-10-5m4 3v6c4 3 8 3 12 0v-6m4-3v8',
 shield:'m12 2 8 3v7c0 5-8 10-8 10S4 17 4 12V5l8-3m-4 10 3 3 5-6',
 moon:'M20 15A9 9 0 0 1 9 4 9 9 0 1 0 20 15z',
 sun:'M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 menu:'M4 6h16M4 12h16M4 18h16', mail:'M3 5h18v14H3zM3 5l9 8 9-8'
};
export const icon = (name, cls='') => `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]||icons.book}"/></svg>`;
export const link = (href, label, cls='text-link', direction='arrow') => `<a class="${cls}" href="${esc(href)}"${href.startsWith('https://')?' target="_blank" rel="noopener noreferrer"':''}>${esc(label)}${icon(direction)}</a>`;
export const tags = items => `<div class="tags">${items.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>`;
export const status = item => `<span class="status ${item.repository?'ready':''}">${item.repository?'资料已发布':'资料整理中'}</span>`;
export const heading = (en,title,description) => `<div class="page-heading"><div class="eyebrow">${esc(en)}</div><h1>${esc(title)}</h1><p>${esc(description)}</p></div>`;
export const sectionHead = (en,title,href,label='查看全部') => `<div class="section-head"><div><div class="eyebrow">${esc(en)}</div><h2>${esc(title)}</h2></div>${href?link(href,label):''}</div>`;
export function card(item,kind='course') {
 const href=`${kind}-${item.slug}.html`;
 return `<a class="resource-card" href="${href}" data-filter-item data-category="${esc(item.category)}" data-search="${esc([item.title,item.en,item.category,item.summary,...item.tags].join(' '))}"><div class="card-top"><div class="icon-box">${icon(item.icon)}</div><span>${esc(item.category)}</span></div><h2>${esc(item.title)}</h2><div class="english">${esc(item.en)}</div><p>${esc(item.summary)}</p><div class="card-bottom">${status(item)}${icon('arrow')}</div></a>`;
}
export function feature(item) {
 return `<article class="feature"><div class="feature-visual"><img src="assets/project.svg" width="600" height="350" alt="逆变器从直流输入到交流输出的功能示意，非电路原理图" loading="lazy"></div><div class="feature-copy"><div class="eyebrow">POWER ELECTRONICS / PROJECT 01</div><h3>MOSFET<br>${esc(item.title)}</h3><p>${esc(item.summary)}</p>${tags(item.tags)}<div class="feature-bottom">${link(`project-${item.slug}.html`,'查看课设详情')}${status(item)}</div></div></article>`;
}
export function articleList(items) {
 if(!items.length)return `<div class="empty">${icon('book')}<h2>内容正在整理</h2><p>文章还在整理。新的内容会在这里出现。</p></div>`;
 return `<div class="article-list">${items.map((a,i)=>`<a class="row-link" href="${a.href}" data-filter-item data-category="${esc(a.tag)}" data-search="${esc(a.title+' '+a.summary+' '+a.tag)}"><span class="serial">${String(i+1).padStart(2,'0')}</span><div class="row-title">${esc(a.title)}<small>${esc(a.summary)}</small></div><span class="row-label">${a.status==='draft'?'预览稿':esc(a.tag)}</span>${icon('northeast')}</a>`).join('')}</div>`;
}
export function filters(categories,placeholder) {
 return `<div class="directory-bar"><div class="tabs" role="group" aria-label="分类筛选">${['全部',...categories].map((c,i)=>`<button class="tab" type="button" data-category-button="${esc(c)}" aria-pressed="${i===0}">${esc(c)}</button>`).join('')}</div><label class="search-field">${icon('search')}<input type="search" data-filter-search aria-label="${esc(placeholder)}" placeholder="${esc(placeholder)}" autocomplete="off"></label></div><div class="result-line"><span data-filter-count role="status" aria-live="polite"></span><span class="optional">按课程或关键词查找 · 无需登录</span></div>`;
}
export const noResults = `<div class="empty" data-filter-empty hidden>${icon('search')}<h2>没有找到匹配内容</h2><p>换一个关键词，或清除分类后再试。</p><button class="btn" type="button" data-filter-reset>清除筛选</button></div>`;
export function layout({site,title,description,active='',body,filename,searchItems,article=false}) {
 const nav=[['courses','courses.html','课程资源'],['projects','projects.html','课程设计'],['admissions','admissions.html','升学指南'],['research','research.html','科研笔记']];
 const pageTitle = title ? `${title} · ${site.name}` : `${site.title} · ${site.name}`;
 const canonical = site.url ? new URL(filename==='index.html'?'':filename,site.url+'/').href : '';
 const searchJson = JSON.stringify(searchItems).replace(/</g,'\\u003c');
 return `<!doctype html><html lang="${site.language}" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(pageTitle)}</title><meta name="description" content="${esc(description||site.description)}"><meta name="theme-color" content="#ffffff"><meta name="color-scheme" content="light dark"><meta property="og:title" content="${esc(pageTitle)}"><meta property="og:description" content="${esc(description||site.description)}"><meta property="og:type" content="${article?'article':'website'}">${site.preview?'<meta name="robots" content="noindex, nofollow">':''}${canonical?`<link rel="canonical" href="${esc(canonical)}"><meta property="og:url" content="${esc(canonical)}">`:''}<link rel="icon" href="assets/icon.svg" type="image/svg+xml"><script src="assets/theme-init.js"></script><link rel="stylesheet" href="assets/site.css"><link rel="stylesheet" href="assets/csu.css"><script src="assets/site.js" defer></script></head><body><a href="#main" class="skip">跳至正文</a><header class="site-header"><div class="wrap header-inner"><a class="brand" href="index.html" aria-label="${esc(site.name)} 首页"><img src="assets/icon.svg" alt="" width="34" height="34"><span class="brand-text">${esc(site.name)}<small>${esc(site.subtitle)}</small></span></a><nav class="desktop-nav" id="navigation" aria-label="主导航">${nav.map(([id,url,name])=>`<a href="${url}"${id===active?' aria-current="page"':''}>${name}</a>`).join('')}<a href="about.html"${active==='about'?' aria-current="page"':''}>关于</a></nav><div class="header-actions"><button type="button" class="search-trigger" data-open-search aria-label="搜索全站">${icon('search')}<kbd>⌘ K</kbd></button><button type="button" class="icon-button" data-theme-toggle aria-label="切换深色模式" aria-pressed="false">${icon('moon','light-only')}${icon('sun','dark-only')}</button><button type="button" class="icon-button menu-toggle" aria-label="打开导航菜单" aria-controls="navigation" aria-expanded="false" data-menu-toggle>${icon('menu')}</button></div></div></header><main id="main" class="wrap" tabindex="-1">${body}</main><footer class="site-footer"><div class="wrap"><div class="footer-top"><a class="brand" href="index.html"><img src="assets/icon.svg" alt="" width="28" height="28">${esc(site.name)}</a><div class="footer-links"><a href="about.html">关于平台</a><a href="contact.html">交流与反馈</a><a href="${esc(safeUrl(site.github))}" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></div><p style="font-size:12px;line-height:1.7;margin:12px 0">开放学习 · 自由分享 · 禁止商用 — <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans" target="_blank" rel="noopener noreferrer">CC BY-NC-SA 4.0</a><br>本站原创学习资料采用 CC BY-NC-SA 4.0 国际许可协议，允许非商业性下载、学习及分享；分享须保留署名，衍生作品须采用相同或兼容协议。未经授权不得商用。第三方资料遵循原权利人授权；网站代码及专属咨询材料不在此许可范围内。</p><div class="footer-bottom"><span>电气工程学习资源 · 学生自主整理</span><span class="preview-label">${site.preview?'PREVIEW / CONTENT IN PROGRESS':'OPEN KNOWLEDGE · BUILT WITH CARE'}</span></div></div></footer><dialog class="search-dialog" id="search-dialog" aria-label="站内搜索"><div class="dialog-head">${icon('search')}<input type="search" id="global-search" placeholder="搜索课程、项目和笔记…" aria-label="搜索课程、项目和笔记" autocomplete="off"><button type="button" data-close-search aria-label="关闭搜索">Esc</button></div><div class="search-results" id="search-results" aria-live="polite"></div><div class="dialog-foot"><span>本地搜索 · 不上传输入内容</span><span>Tab 选择　↵ 打开</span></div></dialog><script type="application/json" id="search-data">${searchJson}</script></body></html>`;
}
