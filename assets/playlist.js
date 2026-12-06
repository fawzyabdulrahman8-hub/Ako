let spotifyController;
let spotifyInitialized = false;
function openSpotifyPlaylist() {
  if (spotifyInitialized) return;
  const status = document.getElementById('spotifyStatus');
  const match = /^https:\/\/open\.spotify\.com\/(?:intl-[\w-]+\/)?playlist\/([A-Za-z0-9]{22})(?:[/?#]|$)/.exec(CONFIG.spotifyPlaylistUrl.trim());
  if (!match) {
    status.textContent = 'Our playlist is coming soon.';
    return;
  }
  spotifyInitialized = true;
  const url = 'https://open.spotify.com/playlist/' + match[1];
  document.getElementById('spotifyLink').href = url;
  const page = document.getElementById('playlist');
  const disc = page.querySelector('.platter');

  // Embed height: taller than Spotify's default 352 so more songs are visible.
  // Optional override: add spotifyEmbedHeight: 480 to CONFIG (clamped to 352-700).
  const embedHeight = Math.min(700, Math.max(352, Number(CONFIG.spotifyEmbedHeight) || 440));
  page.querySelector('.spotify-frame').style.setProperty('--embed-h', embedHeight + 'px');

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const spin = disc.animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}], {duration:5000,iterations:Infinity});
  spin.pause();
  let playing = false, brake, ramp;
  function sync() {
    clearInterval(brake);
    clearInterval(ramp);
    if (reduced.matches || document.hidden || !page.classList.contains('active')) {spin.pause(); return;}
    if (playing) {
      // Spin up gently, like a platter reaching speed.
      if (spin.playState !== 'running') {spin.playbackRate = .12; spin.play();}
      ramp = setInterval(() => {
        spin.playbackRate = Math.min(1, spin.playbackRate + .07);
        if (spin.playbackRate >= 1) clearInterval(ramp);
      },70);
      return;
    }
    // Slow to a stop when playback pauses.
    if (spin.playState === 'running') brake = setInterval(() => {
      spin.playbackRate = Math.max(0,spin.playbackRate - .1);
      if (spin.playbackRate < .05) {clearInterval(brake); spin.pause();}
    },65);
  }
  reduced.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  new MutationObserver(sync).observe(page,{attributes:true,attributeFilter:['class']});
  status.textContent = 'Opening Spotify…';
  const timer = setTimeout(unavailable,15000);
  function unavailable() {status.textContent = 'If the player is unavailable, open the playlist on Spotify below.';}
  window.onSpotifyIframeApiReady = api => {
    try {
      api.createController(document.getElementById('spotifyHost'), {url:url+'?theme=0',width:'100%',height:embedHeight}, controller => {
        spotifyController = controller;
        controller.addListener('ready',()=>{clearTimeout(timer); status.textContent='';});
        controller.addListener('playback_update',({data})=>{
          if (typeof data?.isPaused !== 'boolean') return;
          const ended = data.duration > 0 && data.position >= data.duration;
          playing = !data.isPaused && !data.isBuffering && !ended;
          page.classList.toggle('engaged',playing);
          sync();
        });
      });
    } catch {unavailable();}
  };
  const script = document.createElement('script');
  script.src = 'https://open.spotify.com/embed/iframe-api/v1';
  script.onerror = unavailable;
  document.head.append(script);
}
