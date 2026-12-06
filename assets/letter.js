// Keep greeting sizing identical in the reserved and animated text layers.
function setLetterTypography(target,value){
  // Compact paragraph spacing in both the reserved and animated text.
  value=value.replace(/\n\n/g,'\n');
  target.replaceChildren();
  const greeting='My love,';
  if(CONFIG.letter.startsWith(greeting)){
    const first=document.createElement('span');first.className='letter-greeting';
    first.textContent=value.slice(0,greeting.length);target.append(first);
    target.append(document.createTextNode(value.slice(greeting.length)));
  }else target.textContent=value;
}
/* Envelope reveal is reset on each visit; CONFIG.letter remains the source of truth. */
let letterTimers=[],letterFrame,letterOpening=false;
function cancelLetterReveal(){letterTimers.forEach(clearTimeout);letterTimers=[];cancelAnimationFrame(letterFrame);letterOpening=false}
function resetLetterEnvelope(){cancelLetterReveal();document.getElementById('letter').classList.remove('envelope-opening','letter-ready');document.getElementById('envelopeScene').hidden=false;document.getElementById('fullLetter').hidden=true;document.getElementById('openEnvelope').disabled=false;setLetterTypography(document.getElementById('letterText'),CONFIG.letter);document.getElementById('signature').style.opacity='1'}
function finishLetter(){cancelLetterReveal();document.getElementById('envelopeScene').hidden=true;document.getElementById('fullLetter').hidden=false;document.getElementById('letter').classList.add('letter-ready');setLetterTypography(document.getElementById('letterText'),CONFIG.letter);document.getElementById('signature').style.opacity='1';}
function revealLetterText(){document.getElementById('envelopeScene').hidden=true;document.getElementById('fullLetter').hidden=false;document.getElementById('letter').classList.add('letter-ready');const text=document.getElementById('letterText');text.replaceChildren();const ink=document.createElement('span');ink.className='letter-ink';ink.setAttribute('aria-hidden','true');const accessible=document.createElement('span');accessible.className='sr-only';accessible.textContent=CONFIG.letter;const reserve=document.createElement('span');reserve.className='letter-reserve';reserve.setAttribute('aria-hidden','true');setLetterTypography(reserve,CONFIG.letter);text.append(reserve,ink,accessible);document.getElementById('signature').style.opacity='0';const chars=Array.from(CONFIG.letter);const start=performance.now();function write(now){const count=Math.min(chars.length,Math.floor((now-start)/22));setLetterTypography(ink,chars.slice(0,count).join(''));if(count<chars.length)letterFrame=requestAnimationFrame(write);else finishLetter()}letterFrame=requestAnimationFrame(write)}
const letterSoundtrack = document.getElementById('letterSoundtrack');
const letterMute = document.getElementById('letterMute');
letterSoundtrack.src = CONFIG.letterSongPath;
let soundtrackVisit = 0;
let soundtrackActive = false;
let fadeTimer;

function fadeLetterVolume(target, duration, done){
  clearInterval(fadeTimer);
  const from = letterSoundtrack.volume;
  const start = performance.now();
  fadeTimer = setInterval(() => {
    const progress = Math.min(1, (performance.now() - start) / duration);
    letterSoundtrack.volume = from + (target - from) * progress;
    if(progress === 1){
      clearInterval(fadeTimer);
      if(done) done();
    }
  }, 30);
}

function leaveLetterSoundtrack(){
  if(!soundtrackActive) return;
  soundtrackActive = false;
  soundtrackVisit++;
  letterMute.hidden = true;
  fadeLetterVolume(0, 900, () => {
    letterSoundtrack.pause();
    letterSoundtrack.currentTime = 0;
  });
}

function playLetterSoundtrack(){
  const visit = ++soundtrackVisit;
  soundtrackActive = true;
  clearInterval(fadeTimer);
  try { spotifyController?.pause(); } catch { /* The embed may be unavailable. */ }
  letterSoundtrack.currentTime = 0;
  letterSoundtrack.volume = 0;
  letterSoundtrack.play().then(() => {
    if(visit !== soundtrackVisit) return;
    letterMute.hidden = false;
    fadeLetterVolume(Math.max(0, Math.min(1, CONFIG.letterSongVolume)), 3000);
  }).catch(() => {
    if(visit === soundtrackVisit) letterMute.hidden = true;
  });
}

letterMute.onclick = () => {
  letterSoundtrack.muted = !letterSoundtrack.muted;
  letterMute.setAttribute('aria-pressed', String(letterSoundtrack.muted));
  letterMute.title = letterSoundtrack.muted ? 'Unmute letter music' : 'Mute letter music';
};

document.getElementById('openEnvelope').onclick=()=>{if(letterOpening)return;playLetterSoundtrack();if(matchMedia('(prefers-reduced-motion: reduce)').matches){finishLetter();return}letterOpening=true;document.getElementById('openEnvelope').disabled=true;document.getElementById('letter').classList.add('envelope-opening');letterTimers.push(setTimeout(revealLetterText,4800))};

matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{if(e.matches&&letterOpening)finishLetter()});
