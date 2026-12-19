// A deliberately small, safe Markdown subset. Raw HTML is escaped, never executed.
export const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function safeUrl(value) {
  if (!value) return '';
  const url = new URL(value);
  if (url.protocol !== 'https:') throw new Error('Only HTTPS external URLs are allowed');
  return url.href;
}
export function parseNote(text, slug) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error(`Missing frontmatter: ${slug}`);
  const meta = Object.fromEntries(match[1].split(/\r?\n/).filter(Boolean).map(line => {
    const at = line.indexOf(':'); if (at < 1) throw new Error(`Invalid metadata: ${slug}`);
    return [line.slice(0, at).trim(), line.slice(at + 1).trim()];
  }));
  for (const k of ['title','summary','section','tag','status']) if (!meta[k]) throw new Error(`Missing ${k}: ${slug}`);
  if (!['draft','published'].includes(meta.status)) throw new Error(`Invalid status: ${slug}`);
  if (!['projects','admissions','research'].includes(meta.section)) throw new Error(`Invalid section: ${slug}`);
  const toc = []; let html = ''; let list = false; let paragraph = []; let code = null;
  const inline = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  const flush = () => {if (paragraph.length) {html += `<p>${inline(paragraph.join(' '))}</p>`;paragraph=[];}};
  const closeList = () => {if(list){html+='</ul>';list=false;}};
  for (const line of match[2].split(/\r?\n/)) {
    if (line.startsWith('```')) {flush();closeList(); if(code!==null){html+=`<pre><code>${esc(code.join('\n'))}</code></pre>`;code=null;}else{code=[];}continue;}
    if (code!==null) {code.push(line);continue;}
    if (!line.trim()) {flush();closeList();continue;}
    const heading=line.match(/^(#{2,3})\s+(.+)$/);
    if(heading){flush();closeList();const id=`section-${toc.length+1}`;toc.push({id,title:heading[2]});html+=`<h${heading[1].length} id="${id}">${inline(heading[2])}</h${heading[1].length}>`;continue;}
    if(line.startsWith('- ')){flush();if(!list){html+='<ul>';list=true;}html+=`<li>${inline(line.slice(2))}</li>`;continue;}
    closeList();paragraph.push(line);
  }
  flush();closeList();if(code!==null)throw new Error(`Unclosed code block: ${slug}`);
  return {...meta,slug,html,toc,href:`note-${slug}.html`};
}
