const $ = selector => document.querySelector(selector);
const params = new URLSearchParams(location.search);
const legacy = params.get('proje');
if (location.pathname === '/') {
  if (legacy && /^[a-z0-9-]+$/.test(legacy)) {
    import('/projects.js').then(({projects}) => {
      if (projects.some(p=>p.id===legacy)) location.replace('/projeler/'+legacy+'/');
    });
  } else if (['#projeler','#iletisim','#hakkimda'].includes(location.hash)) {
    location.replace('/'+location.hash.slice(1)+'/');
  }
}

const menu = $('#menu');
function toggle(open){
  menu.setAttribute('aria-expanded',String(open));
  $('#nav').classList.toggle('open',open);
}
menu.onclick = () => toggle(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click',e=>{ if(!menu.contains(e.target))toggle(false); });
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('#nav').classList.contains('open')){
    toggle(false);
    menu.focus();
  }
});

if ($('#copy')){
  let timer;
  $('#copy').onclick = async ()=>{
    const status = $('#copy + span');
    try {
      await navigator.clipboard.writeText($('#email').textContent.trim());
      status.textContent = 'Adres kopyalandı';
    } catch {
      window.getSelection().selectAllChildren($('#email'));
      status.textContent = 'Adresi seçip kopyalayabilirsiniz.';
    }
    clearTimeout(timer);
    timer=setTimeout(()=>status.textContent='',3000);
  };
}

const search=$('#search');
if(search){
  const category=$('#category');
  const normalize = text => text.toLocaleLowerCase('tr-TR').normalize('NFD')
    .replace(/\p{Diacritic}/gu,'').replaceAll('ı','i').trim();
  const all=[...document.querySelectorAll('[data-terms]')];
  function filter(){
    const query=normalize(search.value);
    let count=0;
    for (const el of all){
      el.hidden = (category.value && el.dataset.category!==category.value) || !normalize(el.dataset.terms).includes(query);
      if(!el.hidden) count++;
    }
    for(const s of document.querySelectorAll('.tech-section'))s.hidden=!s.querySelector('.skill:not([hidden])');
    $('.empty').hidden=count!==0;
    $('#total').textContent=count;
    const url=new URL(location.href);
    for(const [key,value] of [['ara',search.value],['kategori',category.value]]){
      if(value)url.searchParams.set(key,value);
      else url.searchParams.delete(key);
    }
    history.replaceState(null,'',url);
  }
  search.value=params.get('ara')||'';
  category.value=params.get('kategori')||'';
  if(category.selectedIndex<0)category.value='';
  search.addEventListener('input',filter);
  category.addEventListener('change',filter);
  window.addEventListener('pageshow',filter);
  $('#reset').onclick=()=>{search.value='';category.value='';filter();search.focus();};
  filter();
}

const screenImage=$('#screen');
if(screenImage){
  const strip=$('.thumbs');
  const thumbs=[...strip.children];
  let current=0;
  function select(i) {
    current=((i%thumbs.length)+thumbs.length)%thumbs.length;
    const thumb=thumbs[current];
    for(const a of thumbs){
      if(a===thumb)a.setAttribute('aria-current','true');
      else a.removeAttribute('aria-current');
    }
    screenImage.src=thumb.href;
    screenImage.alt=thumb.title;
    $('#caption').textContent=thumb.title;
    $('#position').textContent=(current+1)+' / '+thumbs.length;
    $('#expand').href=thumb.href;
    strip.scrollLeft=thumb.offsetLeft-(strip.clientWidth-thumb.clientWidth)/2;
    const url=new URL(location.href);
    if(current>0)url.searchParams.set('ekran',current+1);
    else url.searchParams.delete('ekran');
    history.replaceState(null,'',url);
  }
  thumbs.forEach((a,i)=>a.addEventListener('click',e=>{
    if(e.metaKey||e.shiftKey||e.ctrlKey||e.altKey)return;
    e.preventDefault();
    select(i);
  }));
  $('#prev').onclick=()=>select(current-1);
  $('#next').onclick=()=>select(current+1);
  document.addEventListener('keydown',e=>{
    if(e.metaKey||e.shiftKey||e.ctrlKey||e.altKey)return;
    if(['ArrowRight','ArrowLeft'].includes(e.key)){
      e.preventDefault();
      select(current+(e.key==='ArrowRight'?1:-1));
      if(strip.contains(document.activeElement))thumbs[current].focus({preventScroll:true});
    }
  });
  let touch;
  screenImage.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null;},{passive:true});
  screenImage.addEventListener('touchend',e=>{
    if(!touch)return;
    const dx=e.changedTouches[0].clientX-touch.clientX;
    const dy=e.changedTouches[0].clientY-touch.clientY;
    if(Math.abs(dx)>Math.max(40,Math.abs(dy)*1.3))select(current+(dx<0?1:-1));
    touch=null;
  });
  const index=Number(params.get('ekran'));
  if(Number.isInteger(index) && index>1 && index<=thumbs.length)select(index-1);
}
