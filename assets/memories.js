/* Personalize this section. x and y are percentages of the available crop. */
CONFIG.memories = {
  closed: "assets/memories/memory-box-closed.png",
  opened: "assets/memories/memory-box-opened.png",
  song: "assets/music/memories-song.mp3",
  photos: [
    { image: "assets/memories/memory-01.png", caption: "Where it all began.", message: "I still remember the little things about that day. I wish I could tell the two of us how much was waiting just around the corner.", zoom: 1, x: 50, y: 50 },
    { image: "assets/memories/memory-02.png", caption: "My favorite smile.", message: "I love the second just before you laugh, when you try to hold it in and your eyes give you away.", zoom: 1, x: 50, y: 50 },
    { image: "assets/memories/memory-03.png", caption: "A moment I'd live twice.", message: "If we could go back for one afternoon, I'd leave my phone in my pocket and stay beside you a little longer.", zoom: 1, x: 50, y: 50 },
    { image: "assets/memories/memory-04.png", caption: "I'd choose you, always.", message: "Even on an ordinary Tuesday, with the kettle on and nothing planned, yours is the face I look for.", zoom: 1, x: 50, y: 50 }
  ],
  envelope: {
    message: "If I could keep every moment we've shared in a little box, I'd need a thousand of them. And even then, I'd still be waiting for all the beautiful memories we haven't made yet.",
    closing: "Here's to everything we were, everything we are, and everything we will become.",
    signature: "Forever yours, ♡"
  }
};

(() => {
  const config = CONFIG.memories;
  const page = document.querySelector('#secret');
  const get = selector => page.querySelector(selector);
  const stage = get('.keepsake-stage'), world = get('.keepsake-world');
  const frames = get('.memory-frames'), trigger = get('.box-trigger');
  const dialog = get('dialog'), mute = get('.memory-mute'), hint = get('.box-instruction');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const music = new Audio();
  music.loop = true;
  let fade, visit = 0, opening = false, lastTrigger;
  const closed = get('.box-closed'), opened = get('.box-open');

  // Corners of each print opening on a 768 by 576 reference plane, clockwise.
  // Visible outlines exclude the pegs, dried flower and overlapping front print.
  const slots = [
    { corners:[[187,119],[317,98],[332,217],[207,238]], visible:'187 119,242 110,244 117,256 115,254 108,317 98,332 217,207 238' },
    { corners:[[479,103],[603,117],[582,240],[458,228]], visible:'479 103,542 110,541 115,552 117,554 112,603 117,582 240,458 228' },
    { corners:[[238,342],[340,323],[369,421],[268,442]], visible:'246 340,340 323,369 421,315 431,282 351,244 361,242 350,248 346' },
    { corners:[[169,389],[277,360],[322,461],[207,492]], visible:'169 389,277 360,322 461,207 492' }
  ];
  // Project a unit square onto the four measured corners in homogeneous coordinates.
  function projection([a,b,c,d]) {
    const dx=b[0]-c[0], dy=b[1]-c[1], ex=d[0]-c[0], ey=d[1]-c[1];
    const sx=a[0]-b[0]+c[0]-d[0], sy=a[1]-b[1]+c[1]-d[1];
    const det=dx*ey-ex*dy, g=(sx*ey-ex*sy)/det, h=(dx*sy-sx*dy)/det;
    const size=240;
    return 'matrix3d('+[(b[0]*(1+g)-a[0])/size,(b[1]*(1+g)-a[1])/size,0,g/size,
      (d[0]*(1+h)-a[0])/size,(d[1]*(1+h)-a[1])/size,0,h/size,0,0,1,0,a[0],a[1],0,1].join(',')+')';
  }
  function setPhoto(img, photo) {
    img.src=photo.image;
    img.style.objectPosition=photo.x+'% '+photo.y+'%';
    img.style.transformOrigin=img.style.objectPosition;
    img.style.transform='scale('+Math.max(1,photo.zoom)+')';
  }
  function buildFrames() {
    if(frames.childElementCount) return;
    slots.forEach((slot,i)=>{
      const frame=document.createElement('button'), plane=document.createElement('span'), img=new Image();
      frame.className='memory-frame';
      frame.style.clipPath='polygon('+slot.visible.split(',').map(pair=>pair.split(' ').map(n=>n+'px').join(' ')).join(',')+')';
      frame.style.setProperty('--delay',i*140+'ms');
      frame.setAttribute('aria-label',config.photos[i].caption);
      plane.style.transform=projection(slot.corners);
      img.alt=''; setPhoto(img,config.photos[i]);
      plane.append(img); frame.append(plane); frames.append(frame);
      frame.onclick=()=>showDetail(i,plane);
    });
    const seal=document.createElement('button');
    seal.className='memory-seal'; seal.setAttribute('aria-label','Open the wax-sealed letter');
    frames.append(seal); seal.onclick=()=>showDetail(null,seal);
  }
  function showDetail(index, origin) {
    const photo=config.photos[index], title=get('h3'), message=get('.memory-message');
    lastTrigger=origin.closest('button');
    dialog.classList.toggle('is-note',!photo);
    title.textContent=photo ? photo.caption : 'My love,';
    if(photo) setPhoto(get('.memory-detail-photo img'),photo);
    message.replaceChildren(...(photo?[photo.message]:Object.values(config.envelope)).map(text=>{
      const p=document.createElement('p'); p.textContent=text; return p;
    }));
    dialog.showModal();
    if(!reduced.matches){
      let from=origin.getBoundingClientRect();
      const to=dialog.getBoundingClientRect();
      if(!photo){
        const scene=world.getBoundingClientRect(), unit=scene.width/768;
        from={left:scene.left+388*unit,top:scene.top+319*unit,width:270*unit,height:168*unit};
        const envelope=document.createElement('span');
        envelope.className='flying-envelope';
        envelope.style.backgroundImage='url("'+opened.src+'")';
        dialog.append(envelope);
        envelope.animate([{opacity:1},{opacity:1,offset:.55},{opacity:0}],{duration:750}).finished.then(()=>envelope.remove());
      }
      const x=from.left+from.width/2-to.left-to.width/2, y=from.top+from.height/2-to.top-to.height/2;
      dialog.animate([{transform:'translate('+x+'px,'+y+'px) scale('+from.width/to.width+')',opacity:.45},{transform:'none',opacity:1}],{duration:520,easing:'cubic-bezier(.16,.8,.25,1)'});
    }
  }
  get('.memory-close').onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}};
  dialog.onclose=()=>{if(page.classList.contains('active'))lastTrigger?.focus({preventScroll:true});};
  function volume(target,duration,done) {
    cancelAnimationFrame(fade);
    const start=performance.now(), initial=music.volume;
    function tick(now){
      const t=Math.min(1,(now-start)/duration);
      music.volume=initial+(target-initial)*t;
      if(t<1)fade=requestAnimationFrame(tick); else done?.();
    }
    fade=requestAnimationFrame(tick);
  }
  function play(token){
    cancelAnimationFrame(fade);
    document.querySelectorAll('audio,video').forEach(el=>el.pause());
    try { spotifyController?.pause(); } catch {}
    if(!music.src) music.src=config.song;
    music.volume=0; music.currentTime=0;
    music.play().then(()=>{
      if(token!==visit)return;
      mute.hidden=false; volume(.46,3000);
    }).catch(()=>{});
  }
  mute.onclick=()=>{
    music.muted=!music.muted; mute.setAttribute('aria-pressed',String(music.muted));
    mute.textContent=music.muted?'Unmute music':'Mute music';
  };
  trigger.onclick=async()=>{
    if(opening)return;
    opening=true;
    const token=visit;
    play(token); opened.src=config.opened;
    try { await opened.decode(); } catch { if(token===visit){opening=false; hint.textContent='The box could not open. Tap to try again.';} return; }
    if(token!==visit)return;
    buildFrames(); stage.classList.add('unsealing');
    await new Promise(resolve=>setTimeout(resolve,reduced.matches?0:850));
    if(token!==visit)return;
    stage.classList.add('is-open');
    await new Promise(resolve=>setTimeout(resolve,reduced.matches?0:1350));
    if(token!==visit)return;
    frames.inert=false; trigger.hidden=true;
    hint.textContent='Choose a photograph or open the sealed letter ♡';
    frames.firstElementChild.focus({preventScroll:true});
  };
  new ResizeObserver(([entry])=>{world.style.transform='scale('+entry.contentRect.width/768+')';}).observe(stage);
  let active=false;
  new MutationObserver(()=>{
    const next=page.classList.contains('active');
    if(next===active)return;
    active=next; visit++;
    if(active){
      closed.src=config.closed;
    }else{
      if(dialog.open)dialog.close();
      opening=false; frames.inert=true; trigger.hidden=false; mute.hidden=true;
      stage.classList.remove('unsealing','is-open'); hint.textContent='Open our memories ♡';
      if(!music.paused)volume(0,850,()=>music.pause());
    }
  }).observe(page,{attributes:true,attributeFilter:['class']});
  for(let i=0;i<15;i++){
    const dust=document.createElement('i');
    dust.style.cssText='left:'+((i*31+5)%100)+'%;top:'+((i*47+6)%100)+'%;animation-delay:-'+i*.83+'s';
    get('.memory-dust').append(dust);
  }
})();
