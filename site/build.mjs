// Run node site/build.mjs before pushing to the GitHub Pages main branch.
import {mkdirSync, writeFileSync, existsSync, readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {projects} from '../projects.js';
import {groups, usage} from './technology.mjs';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const base = 'https://metekarasubasi.github.io';
const owner = 'İsmail Mete Karasubaşı';
const mail = 'ismailmetekarasubasi@gmail.com';
const github = 'https://github.com/MeteKarasubasi';
const linkedin = 'https://www.linkedin.com/in/ismail-mete-karasuba%C5%9F%C4%B1-253077225/';
const order = ['langame-laravel','blog','orbita','okey','sentiment','kayra','artofly','wordlab','revenant'];
const rank = p => order.includes(p.id) ? order.indexOf(p.id) : order.length;
const list = projects.slice().sort((a,b)=>rank(a)-rank(b));
const tech = Object.fromEntries(Object.entries(groups).flatMap(([group,items]) =>
 items.map(([id,name,mark=id])=>[id,{id,name,mark,group,refs:[]}])));
const url = p=>`/projeler/${p.id}/`;
const tu = id=>`/teknolojiler/${id}/`;
const image = (p,i=0)=>`/media/${p.id}/${p.screens[i][0]}.webp`;
const svg = (id,cls='')=>`<svg aria-hidden="true" class="${cls}"><use href="/icons.svg#${id}"/></svg>`;
const logos = (ids)=>ids.map(id=>svg('tech-'+tech[id].mark,'logo '+id)).join('');
const tag = id=>`<a class="tag" href="${tu(id)}">${logos([id])}${tech[id].name}</a>`;
const pages = new Set();
const team = new Set(['sentiment','glasssoft','yol-arkadasim','axolotl','cilt-kanseri-tespiti','lgs-soru']);
for(const p of list){
 p.roles=usage[p.id].map(([ids,note])=>({ids:ids.split(' '),note}));
 p.keys=p.roles.flatMap(({ids,note})=>{
  for(const id of ids) tech[id].refs.push({p,note});
  return ids;
 });
 if(new Set(p.keys).size!==p.keys.length) throw Error(p.id);
 p.screens.forEach((_,i)=>{if(!existsSync('.'+image(p,i)))throw Error(image(p,i))});
}
const links=[['/','Ana sayfa'],['/projeler/','Projeler'],['/teknolojiler/','Teknolojiler'],['/hakkimda/','Hakkımda'],['/ozgecmis/','Özgeçmiş']];
const active=(path,href)=>path===href?' aria-current="page"':href!=='/' && path.startsWith(href)?' aria-current="location"':'';
function header(path){
 return `<header class="mast wrap">
 <a class="brand" href="/" aria-label="${owner} ana sayfa"><img src="/mark.svg" width="46" height="36" alt=""><span>${owner}</span></a>
 <nav id="nav" aria-label="Ana menü">${links.map(([href,title])=>`<a href="${href}"${active(path,href)}>${title}</a>`).join('')}</nav>
 <a class="contact" href="/iletisim/"${active(path,'/iletisim/')}>${svg('mail')}İletişim</a>
 <button id="menu" aria-label="Menü" aria-expanded="false" aria-controls="nav">${svg('bars')}</button></header>`;
}
const socials=`<a href="${github}" aria-label="GitHub" title="GitHub">${svg('github')}</a><a href="${linkedin}" aria-label="LinkedIn" title="LinkedIn">${svg('linkedin')}</a>`;
const footer=`<footer class="wrap"><a href="/iletisim/">İletişim ${svg('up-right')}</a><a class="email" href="mailto:${mail}">${mail}</a>${socials}<a class="top" href="#ust" aria-label="Başa dön">${svg('down','reverse')}</a></footer>`;
function page(path,title,desc,html,cover='/portrait.jpg'){
 if(pages.has(path))throw Error(path);
 pages.add(path);
 const dir='.'+path;
 mkdirSync(dir,{recursive:true});
 const full=path==='/'?owner+' | Yazılım Mühendisi':title+' | '+owner;
 writeFileSync(dir+'index.html',`<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#090a0f">
  <title>${full}</title>
  <meta name="description" content="${desc}">
  <link rel="canonical" href="${base+path}">
  <meta property="og:title" content="${full}">
  <meta property="og:description" content="${desc}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="${base+cover}">
  <link rel="icon" href="/mark.svg">
  <link rel="preload" as="font" type="font/woff2" href="/fonts/manrope-latin-wght-normal.woff2" crossorigin>
  <link rel="preload" as="font" type="font/woff2" href="/fonts/manrope-latin-ext-wght-normal.woff2" crossorigin>
  <link rel="stylesheet" href="/portfolio.css?v=3">
  <script src="/app.js?v=3" defer></script>
</head>
<body id="ust">
<a class="skip" href="#icerik">İçeriğe geç</a>
${header(path)}
<main id="icerik" class="wrap">${html}</main>
${footer}
</body>
</html>
`);
}
function card(p){
 const names=p.keys.map(id=>tech[id].name);
 return `<article class="card" data-category="${p.category}" data-terms="${[p.id,p.name,p.category,p.intro,...names].join(' ')}">
  <a href="${url(p)}">
    <div class="cover ${p.id}"><img alt="${p.name} · ${p.screens[0][1]}" src="${image(p)}" loading="lazy"><span class="count">${svg('photos')}${p.screens.length}</span></div>
    <h3>${p.name}${svg('up-right')}</h3>
    <p>${p.intro}</p>
  </a>
  <div class="tags">${p.keys.slice(0,3).map(tag).join('')}${p.keys.length>3?`<a class="more" href="${url(p)}#teknoloji" aria-label="Diğer teknolojiler">+${p.keys.length-3}</a>`:''}</div>
 </article>`;
}
const grid=items=>`<div class="cards">${items.map(card).join('\n')}</div>`;
const titleRow=(title,href,label)=>`<div class="title-row"><h2>${title}</h2><a href="${href}">${label} ${svg('arrow')}</a></div>`;
const portrait=`<img class="portrait" src="/portrait.jpg" alt="${owner}" width="1280" height="1045" fetchpriority="high">`;
const skills=ids=>`<div class="skills">${ids.map(id=>`<a class="skill" data-category="${tech[id].group}" data-terms="${[tech[id].name,id,...tech[id].refs.map(r=>r.p.name)].join(' ')}" href="${tu(id)}">${logos([id])}<span>${tech[id].name}<small>${tech[id].refs.length} proje</small></span>${svg('up-right')}</a>`).join('')}</div>`;
const mainTech=['react','typescript','python','dotnet','react-native','django','nextjs','postgresql'];
page('/','Ana sayfa','İsmail Mete Karasubaşı, yazılım mühendisi. Web ve mobil uygulamalar, teknoloji seçimleri ve proje galerileri.',`
<section class="hero">
  <div class="intro">
    <p class="role">Yazılım Mühendisi</p>
    <h1>İsmail Mete<br>Karasubaşı</h1>
    <p class="summary">React ve React Native ile arayüzler, Python ve .NET ile web servisleri geliştiriyorum.</p>
    <div class="actions"><a class="primary" href="/projeler/">Projelerimi incele ${svg('arrow')}</a><a class="secondary" href="/ozgecmis/">${svg('cv')}Özgeçmiş</a></div>
    <div class="socials">${socials}<span>${svg('pin')} Ankara, Türkiye</span></div>
  </div>
  <div class="art"><div class="orbit"></div>${portrait}</div>
</section>
<section class="block" id="one-cikanlar">
 ${titleRow('Öne çıkan projeler','/projeler/','Tüm projeler ('+list.length+')')}
 ${grid(list.slice(0,3))}
</section>
<section class="block">
 ${titleRow('Kullandığım teknolojiler','/teknolojiler/','Tüm teknolojiler')}
 ${skills(mainTech)}
</section>`);
const controls=(items,label)=>`<div class="controls">
 <label>${svg('search')}<input id="search" type="search" autocomplete="off" placeholder="${label}" aria-label="${label}"></label>
 <label>${svg('filter')}<select id="category" aria-label="Kategori"><option value="">Tüm kategoriler</option>${items.map(v=>`<option>${v}</option>`).join('')}</select>${svg('right','caret')}</label></div>`;
const empty=`<div class="empty" hidden>Sonuç bulunamadı. <button id="reset">Filtreleri temizle</button></div>`;
page('/projeler/','Projeler','Web, mobil, oyun ve simülasyon projelerim. Uygulama ekranları ve her projede kullandığım teknolojiler.',`
<section class="page-top">
 <h1>Projeler <sup id="total" aria-live="polite">${list.length}</sup></h1>
 ${controls([...new Set(list.map(p=>p.category))],'Proje veya teknoloji ara')}
</section>${empty}${grid(list)}`,image(list[0]));
page('/teknolojiler/','Teknolojiler','Projelerimde kullandığım diller, kütüphaneler, veri tabanları ve geliştirme araçları.',`
<section class="page-top">
 <h1>Teknolojiler <sup id="total" aria-live="polite">${Object.keys(tech).length}</sup></h1>
 ${controls(Object.keys(groups),'Teknoloji veya proje ara')}
</section>${empty}
${Object.entries(groups).map(([name,items])=>`<section class="tech-section"><h2>${name}</h2>${skills(items.map(v=>v[0]))}</section>`).join('')}
<section class="block extra"><h2>Diğer deneyimlerim</h2>
 <dl><dt>İş deneyimi</dt><dd>T4 People Analytics’te NestJS, ClickHouse ve SQLCipher ile çalıştım. Dağıtımlarda Docker ve Podman kullandım.</dd>
 <dt>Test otomasyonu</dt><dd>RARE araştırma projesinde ekibimle Selenium, Playwright ve Robot Framework arasında test dönüşümü üzerine çalıştım. Semantik arama için LangChain ve ChromaDB kullandık.</dd>
 <dt>Geliştirme araçları</dt><dd>Git, GitHub Actions, GitLab, Postman, VS Code, Visual Studio ve Figma</dd>
 <dt>Kodlama yardımcıları</dt><dd>Gemini, Claude, Codex, OpenCode, Cursor, ZCode ve Qoder</dd></dl>
 <a class="inline" href="/ozgecmis/">Özgeçmişimdeki tüm beceriler ${svg('arrow')}</a></section>`);

const back=(href,title)=>`<a class="back" href="${href}">${svg('arrow','reverse')}${title}</a>`;
for(const t of Object.values(tech)){
 if(!t.refs.length)throw Error(t.id);
 const related=[...new Set(t.refs.flatMap(({p})=>p.keys))].filter(k=>k!==t.id);
 page(tu(t.id),t.name,`${t.name} kullandığım projeler ve uygulama örnekleri.`,`
 ${back('/teknolojiler/','Teknolojiler')}
 <section class="tech-heading">${logos([t.id])}<div><p>${t.group}</p><h1>${t.name}</h1></div></section>
 <section class="uses"><h2>Kullandığım projeler <sup>${t.refs.length}</sup></h2>
 ${t.refs.map(({p,note})=>`<a class="use" href="${url(p)}#teknoloji">
   <div class="cover ${p.id}"><img src="${image(p)}" alt="" loading="lazy"></div><div><h3>${p.name}</h3><p>${note}</p></div>${svg('up-right')}
 </a>`).join('')}</section>
 <section class="block"><h2>Birlikte kullandığım teknolojiler</h2><div class="tags">${related.map(tag).join('')}</div></section>`,image(t.refs[0].p));
}
function gallery(p){
 return `<section class="gallery" aria-label="${p.name} ekranları">
  <figure><div class="stage"><img src="${image(p)}" id="screen" alt="${p.screens[0][1]}" fetchpriority="high"></div>
   <figcaption><button id="prev" aria-label="Önceki görsel">${svg('right','reverse')}</button>
    <button id="next" aria-label="Sonraki görsel">${svg('right')}</button>
    <span id="position">1 / ${p.screens.length}</span><span id="caption" aria-live="polite">${p.screens[0][1]}</span>
    <a id="expand" href="${image(p)}" target="_blank" rel="noopener" title="Tam boy aç" aria-label="Tam boy aç">${svg('expand')}</a></figcaption>
  </figure>
  <div class="thumbs">${p.screens.map(([file,label],i)=>`<a href="${image(p,i)}" title="${label}" ${i===0?'aria-current="true"':''}><img src="${image(p,i)}" alt="${label}" loading="lazy"></a>`).join('')}</div>
 </section>`;
}
for (const [i,p] of list.entries()){
 const next=list[(i+1)%list.length];
 const actions=[p.live?`<a class="primary" target="_blank" rel="noopener" href="${p.live}">Canlı site ${svg('up-right')}</a>`:'',
 p.repository?`<a class="secondary" target="_blank" rel="noopener" href="https://github.com/${p.repository}">${svg('github')}GitHub</a>`:''].join('');
 page(url(p),p.name,p.intro,`
 ${back('/projeler/','Projeler')}
 <article>
  <div class="project-head"><div><p class="eyeline">${p.category}${team.has(p.id)?' / Ekip projesi':''}</p>
  <h1>${p.name}</h1><p class="lead">${p.intro}</p></div>${actions?`<div class="actions">${actions}</div>`:''}</div>
  <div class="case">
   ${gallery(p)}
   <aside><h2>Proje hakkında</h2><p>${p.detail}</p>
    <h2>Teknolojiler</h2><div class="tags">${p.keys.map(tag).join('')}</div>
    <a class="inline" href="#teknoloji">Teknik ayrıntılar ${svg('down')}</a>
   </aside>
  </div>
  <section id="teknoloji" class="block mapping">
   <h2>Teknolojileri nasıl kullandım?</h2>
   ${p.roles.map(r=>`<div class="mapping-row"><div class="tags">${r.ids.map(tag).join('')}</div><p>${r.note}</p></div>`).join('')}
  </section>
 </article>
 <a class="next-project" href="${url(next)}"><div><span>Sonraki proje</span><h2>${next.name}</h2></div>${svg('arrow')}</a>`,image(p));
}
page('/hakkimda/','Hakkımda','Yazılım mühendisliği eğitimim, stajlarım, araştırma ve ekip çalışmalarım.',`
<section class="about">
 <div class="photo">${portrait}</div>
 <div><h1>Hakkımda</h1><p>Ben İsmail Mete Karasubaşı. Fırat Üniversitesi Yazılım Mühendisliği mezunuyum. Ankara’da yaşıyorum.</p>
 <p>Web ve mobil uygulamalarda hem kullanıcı arayüzünü hem de arkasındaki servisleri geliştiriyorum. Çalışmalarım arasında insan kaynakları analitiği, üretim takibi ve dil öğrenme uygulamaları var.</p>
 <p>Lisans öğrencisiyken TÜBİTAK 2209-A kapsamında cilt lezyonlarının sınıflandırılmasına yönelik bir araştırma projesi yürüttüm. FÜBAP destekli RARE projesinde ise test otomasyonu üzerine araştırmacı olarak çalıştım. Satranç kulübünde üç dönem başkanlık yaptım ve KAIRA takımının yazılım çalışmalarını yönettim.</p>
 <div class="actions"><a class="primary" href="/ozgecmis/">${svg('cv')}Özgeçmiş</a><a class="secondary" href="/iletisim/">İletişim ${svg('arrow')}</a></div></div>
</section>
<section class="block timeline"><h2>Deneyim ve araştırma</h2>
${[
 ['Şubat – Haziran 2026','T4 People Analytics','Full Stack Geliştirici Stajyeri','DataHub servislerini Next.js’ten NestJS’e taşıdım. Rol tabanlı erişim ve şirket verilerinin ayrıştırılması üzerine çalıştım.'],
 ['Ekim – Aralık 2025','Fırat Üniversitesi · FÜBAP','Lisans Araştırmacısı','RARE projesinde ekibimle test senaryolarını farklı otomasyon araçları arasında dönüştüren bir sistem geliştirdim.'],
 ['Haziran – Eylül 2025','Mikron Makina','Full Stack Yazılım Stajyeri','Üretim takibi ve destek talepleri için .NET uygulamaları geliştirdim. SignalR ile bildirimleri anlık ilettim.'],
 ['Kasım 2024 – Nisan 2025','Fırat Üniversitesi · TÜBİTAK 2209-A','Proje Yürütücüsü','HAM10000 ve ISIC veri kümelerindeki cilt lezyonlarını sınıflandırmak için PyTorch ile hibrit bir model geliştirdim.']
].map(([date,name,role,text])=>`<div class="mapping-row"><span>${date}</span><div><h3>${name}</h3><strong>${role}</strong><p>${text}</p></div></div>`).join('')}</section>`);
page('/iletisim/','İletişim','İsmail Mete Karasubaşı ile e-posta, LinkedIn veya GitHub üzerinden iletişim kurun.',`
<section class="connect"><div><h1>İletişim</h1><p class="lead">Bir proje veya iş fırsatı hakkında konuşmak için bana ulaşabilirsiniz.</p></div>
 <div class="channels">
  <div><a id="email" href="mailto:${mail}">${svg('mail')}${mail}</a><button id="copy" aria-label="E-posta adresini kopyala" title="E-posta adresini kopyala">${svg('copy')}</button><span role="status"></span></div>
  <a href="${linkedin}">${svg('linkedin')} LinkedIn ${svg('up-right')}</a>
  <a href="${github}">${svg('github')} GitHub ${svg('up-right')}</a>
 </div>
</section>`);
const cv = readFileSync('site/resume.inc','utf8');
page('/ozgecmis/','Özgeçmiş','Yazılım mühendisliği becerilerim, eğitimim, deneyimlerim ve projelerim.',`<article class="resume">${cv}</article>`);
writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...pages].map(path=>`  <url><loc>${base+path}</loc></url>`).join('\n')}
</urlset>
`);
console.log(pages.size,'pages,',list.length,'projects,',Object.keys(tech).length,'technologies');
