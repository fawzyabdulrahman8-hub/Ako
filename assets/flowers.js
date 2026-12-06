/* All messages and bouquet paths are editable in CONFIG in index (1).html. */
(() => {
const page=document.getElementById('flowers'), q=id=>document.getElementById(id);
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const heart='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 27C9 22 3 17 3 10C3 3 12 2 16 9C20 2 29 3 29 10C29 17 23 22 16 27Z"/></svg>';
const sparkle='<svg viewBox="0 0 32 32"><path d="M16 0C18 12 20 14 32 16C20 18 18 20 16 32C14 20 12 18 0 16C12 14 14 12 16 0Z"/></svg>';
let selected=0,timer;
q('flowerTitle').textContent=CONFIG.flowerTitle;q('flowerSubtitle').textContent=CONFIG.flowerSubtitle;q('flowerFooter').textContent=CONFIG.flowerFooter;q('flowerTentCard').alt=CONFIG.flowerTag;
CONFIG.notes.forEach((message,i)=>{const outer=document.createElement('div');outer.className='flower-note-wrap';outer.style.setProperty('--note-delay',`${i*.13}s`);outer.style.setProperty('--note-turn',`${[-3,2,-2,3,-2,2][i%6]}deg`);outer.style.setProperty('--note-time',`${6+i*.7}s`);const note=document.createElement('button');note.type='button';note.className='flower-love-note';note.textContent=message;note.setAttribute('aria-pressed','false');note.onclick=()=>{const active=note.classList.toggle('cherished');note.setAttribute('aria-pressed',String(active))};outer.append(note);q(i<3?'notesLeft':'notesRight').append(outer)});
const images=CONFIG.bouquets.map((item,i)=>{const img=document.createElement('img');img.className='bouquet-photo'+(item.softenEdges?' softened':'');img.loading='lazy';img.decoding='async';img.src=item.image;img.alt=item.name+' wrapped in ivory paper and blush satin';img.classList.toggle('current',i===0);img.setAttribute('aria-hidden',String(i!==0));q('bouquetImages').append(img);const dot=document.createElement('button');dot.type='button';dot.innerHTML=heart;dot.setAttribute('aria-label',`Show ${item.name}`);dot.onclick=()=>select(i);q('bouquetIndicators').append(dot);return img});
function select(index){selected=(index+images.length)%images.length;images.forEach((img,i)=>{img.classList.toggle('current',i===selected);img.setAttribute('aria-hidden',String(i!==selected))});[...q('bouquetIndicators').children].forEach((dot,i)=>dot.setAttribute('aria-pressed',String(i===selected)));q('bouquetName').textContent=CONFIG.bouquets[selected].name;q('bouquetTouch').setAttribute('aria-label',`Scatter petals from ${CONFIG.bouquets[selected].name}`)}
q('previousBouquet').onclick=()=>select(selected-1);q('nextBouquet').onclick=()=>select(selected+1);select(0);
function particle(kind,burst=false){if(motion.matches||q('flowerEffects').childElementCount>35)return;const el=document.createElement('span');el.className='flower-particle'+(burst?' burst-particle':'');el.style.cssText=`left:${burst?45+Math.random()*10:12+Math.random()*76}%;top:${burst?48:8+Math.random()*30}%;--drift:${Math.random()*150-75}px;--rise:${-50-Math.random()*140}px;--spin:${Math.random()*180-90}deg;--particle-time:${burst?2+Math.random():5+Math.random()*3}s`;
if(kind==='petal'){const img=document.createElement('img');img.src=CONFIG.bouquets[selected].petal;img.alt='';el.append(img)}else {el.classList.add('tiny-magic');el.innerHTML=kind==='heart'?heart:sparkle}
el.addEventListener('animationend',()=>el.remove());q('flowerEffects').append(el)}
function burst(){for(let i=0;i<20;i++)particle(i%5===0?'heart':i%2?'sparkle':'petal',true)}
q('bouquetTouch').onclick=burst;
function refresh(){clearTimeout(timer);if(!page.classList.contains('active')||document.hidden||motion.matches){q('flowerEffects').replaceChildren();return}particle(Math.random()<.55?'petal':'sparkle');timer=setTimeout(refresh,1100+Math.random()*1700)}
new MutationObserver(refresh).observe(page,{attributes:true,attributeFilter:['class']});document.addEventListener('visibilitychange',refresh);motion.addEventListener('change',refresh);refresh();
})();
