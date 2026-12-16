/* ============================================================
   CATÁLOGO DE BEATS: é aqui que você edita.

   Cada beat é um "objeto": um grupo de informações entre { }.
   Todos os beats ficam dentro da lista BEATS, entre [ ].

   Campos de cada beat:
     title : nome do beat (aparece embaixo do disco)
     by    : os @ de quem produziu. Ex.: "@prod_wr" ou "@prod_wr x @outro"
     bpm   : número do BPM (sem aspas). Ex.: 140
     price : preço em dólar (sem aspas e sem $). Ex.: 15
     image : caminho da capa. Ex.: "images/beat-images/nome.jpg"
             ("" = usa a imagem padrão "No image")
     audio : caminho do áudio. Ex.: "audio/nome.mp3"
             ("" = toca um loop de demonstração)

   ADICIONAR um disco: copie um bloco { ... }, cole embaixo e troque os textos.
   REMOVER um disco: apague o bloco inteiro.
   Regras: textos entre aspas "", números sem aspas, uma vírgula depois
   de cada campo e uma vírgula depois de cada }.
   ============================================================ */
const BEATS = [
  {                                  // disco 1
    title: "always an easy lover",
    by:    "@prod_wr",
    bpm:   132,
    price: 15,
    image: "images/beat-images/always-an-easy-lover-132.jpg",
    audio: "audio/always-an-easy-lover-132.mp3",
  },
  {                                  // disco 2
    title: "the one piece is real",
    by:    "@prod_wr x @yvngonce_",
    bpm:   150,
    price: 20,
    image: "images/beat-images/the-one-piece-is-real-@yvngonce_-150.jpg",
    audio: "audio/the-one-piece-is-real-@yvngonce_-150.mp3",
  },
  {                                  // disco 3
    title: "ta tun da",
    by:    "@prod_wr",
    bpm:   140,
    price: 10,
    image: "images/beat-images/ta-tun-da-140.jpg",
    audio: "audio/ta-tun-da-140.mp3",
  },
    {                                  // disco 4
    title: "drunk in luv is tuff",
    by:    "@prod_wr",
    bpm:   147,
    price: 10,
    image: "images/beat-images/drunk-in-luv-is-tuff-147.jpg",
    audio: "audio/drunk-in-luv-is-tuff-147.mp3",
  },
  {
    title: "step verification",
    by:    "@prod_wr x @yvngonce_",
    bpm:   143,
    price: 20,
    image: "images/beat-images/step-verification-@yvngonce_-143.jpg",
    audio: "audio/step-verification-@yvngonce_-143.mp3",
  },
    {
    title: "gamma",
    by:    "@prod_wr x @yvngonce_",
    bpm:   155,
    price: 20,
    image: "images/beat-images/gamma-n-beta-@yvngonce_-155.jpg",
    audio: "audio/gamma-n-beta-@yvngonce_-155.mp3",
  },
    {
    title: "name your creature",
    by:    "@prod_wr x @yvngonce_ x @prod.tenzer",
    bpm:   157,
    price: 20,
    image: "images/beat-images/name-your-creature-@yvngonce_-@prod.tenzer-157.jpg",
    audio: "audio/name-your-creature-@yvngonce_-@prod.tenzer-157.mp3",
  },
    {
    title: "forever eardrum dawg",
    by:    "@prod_wr x @yvngonce_",
    bpm:   136,
    price: 20,
    image: "images/beat-images/forever-eardrum-dawg-@yvngonce_-136.jpg",
    audio: "audio/forever-eardrum-dawg-@yvngonce_-136.mp3",
  },
   {
    title: "i dont see the diff",
    by:    "@prod_wr x @yvngonce_",
    bpm:   148,
    price: 20,
    image: "images/beat-images/i-dont-see-the-diff-@yvngonce_-148.jpg",
    audio: "audio/i-dont-see-the-diff-@yvngonce_-148.mp3",
  },
   {
    title: "you a bum",
    by:    "@prod_wr x @yvngonce_",
    bpm:   160,
    price: 20,
    image: "images/beat-images/you-a-bum-@yvngonce_-160.jpg",
    audio: "audio/you-a-bum-@yvngonce_-160.mp3",
  },
   {
    title: "look out fy",
    by:    "@prod_wr",
    bpm:   151,
    price: 15,
    image: "images/beat-images/look-out-fy-151.jpg",
    audio: "audio/look-out-fy-151.mp3",
  },
];

/* ---------- Router: #about and #catalog, sliding horizontally ---------- */
const track = document.getElementById("track");
const panels = { about: document.getElementById("page-about"), catalog: document.getElementById("page-catalog") };
let firstRoute = true;

function route(){
  const p = location.hash === "#catalog" ? "catalog" : "about";
  if (!firstRoute){
    track.classList.add("moving");                 /* keep both pages visible while sliding */
    clearTimeout(route.t);
    route.t = setTimeout(() => track.classList.remove("moving"), 600);
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  track.classList.toggle("to-catalog", p === "catalog");
  for (const [name, el] of Object.entries(panels)){
    const off = name !== p;
    el.inert = off;                                /* hidden page can't be focused */
    el.classList.toggle("off", off);
  }
  document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("on", a.dataset.nav === p));
  if (firstRoute){ firstRoute = false; setTimeout(() => track.classList.add("ready"), 50); }  /* no animation on first load */
}
addEventListener("hashchange", route); route();

/* ---------- Catalog: builds one disc for each beat in BEATS ---------- */
const DEFAULT_IMAGE = "images/beat-images/no-image.svg";   /* used when a beat has no image */
const grid = document.getElementById("grid");
const toastEl = document.getElementById("toast");
const audio = new Audio();
let current = -1;          /* index of the beat that is playing (-1 = none) */
const cards = [];
let master = null;         /* master volume of the demo loop (created later) */

/* ---------- Volume bar ---------- */
const vol = document.getElementById("vol");
const volOut = document.getElementById("volOut");
const volBtn = document.getElementById("volBtn");
let volume = 1;            /* 0 (silent) to 1 (full) */
let lastVolume = 1;        /* remembered by the mute button */
try { const saved = parseFloat(localStorage.getItem("volume")); if (saved >= 0 && saved <= 1) volume = saved; } catch (e) {}

function setVolume(v){
  volume = v;
  audio.volume = v;                          /* real beats */
  if (master) master.gain.value = v;         /* demo loop */
  const pct = Math.round(v * 100);
  vol.value = pct;
  vol.style.setProperty("--fill", pct + "%");
  volOut.textContent = pct;
  volBtn.parentElement.classList.toggle("muted", pct === 0);
  volBtn.setAttribute("aria-label", pct === 0 ? "Unmute" : "Mute");
  try { localStorage.setItem("volume", v); } catch (e) {}
}
vol.addEventListener("input", () => setVolume(vol.value / 100));
volBtn.addEventListener("click", () => {
  if (volume > 0){ lastVolume = volume; setVolume(0); }
  else setVolume(lastVolume || 1);
});
setVolume(volume);

const PLAY_ICON  = `<svg class="i-play" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>`;
const PAUSE_ICON = `<svg class="i-pause" viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="5" width="4" height="14" rx="1"/><rect x="13.5" y="5" width="4" height="14" rx="1"/></svg>`;

function toast(msg){
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

/* For each beat in the list, create a disc on the page */
BEATS.forEach((beat, i) => {
  const li = document.createElement("li");
  li.className = "rec";
  li.innerHTML = `<button class="disc-btn"><span class="disc"><img class="cover" alt=""><span class="icon">${PLAY_ICON}${PAUSE_ICON}</span></span></button><strong></strong><small class="by"></small><div class="row"><span class="bpm"></span><span class="price"></span></div>`;

  const img = li.querySelector(".cover");
  img.src = beat.image || DEFAULT_IMAGE;                       /* no image set -> default */
  img.onerror = () => { img.onerror = null; img.src = DEFAULT_IMAGE; };   /* wrong path -> default */

  li.querySelector("strong").textContent = beat.title;
  li.querySelector(".by").textContent = beat.by;
  li.querySelector(".bpm").textContent = beat.bpm + " BPM";
  li.querySelector(".price").textContent = "$" + beat.price;
  li.querySelector(".disc-btn").addEventListener("click", () => toggle(i));

  grid.appendChild(li);
  cards.push(li);
  setUI(i, false);
});

function setUI(i, on){
  const li = cards[i];
  if (!li) return;
  li.classList.toggle("playing", on);
  li.querySelector(".disc-btn").setAttribute("aria-label", (on ? "Pause " : "Play ") + BEATS[i].title);
}

function stopAll(){
  audio.pause();
  demoStop();
  if (current >= 0) setUI(current, false);
  current = -1;
}

/* Click on a disc: if it is playing, pause it; otherwise stop the others and play it */
function toggle(i){
  if (current === i) return stopAll();
  stopAll();
  const beat = BEATS[i];
  current = i;
  setUI(i, true);
  if (beat.audio){
    audio.src = beat.audio;
    audio.onended = stopAll;
    audio.play().catch(() => { toast("Could not load " + beat.audio + ". Check the file path."); stopAll(); });
  } else {
    demoStart();
    toast("No audio set for this disc yet. Playing a demo loop.");
  }
}

/* ---------- Demo loop (only used when "audio" is empty): clap on the 4 ---------- */
let ctx, timer, demoLimit;

function noise(t, dur, type, freq, vol){
  const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1;
  const s = ctx.createBufferSource(); s.buffer = buf;
  const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(.001, t + dur);
  s.connect(f); f.connect(g); g.connect(master);
  s.start(t);
}

function kick(t){
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.setValueAtTime(150, t);
  o.frequency.exponentialRampToValueAtTime(40, t + .2);
  g.gain.setValueAtTime(1, t);
  g.gain.exponentialRampToValueAtTime(.001, t + .3);
  o.connect(g); g.connect(master);
  o.start(t); o.stop(t + .3);
}

function demoStart(){
  if (!ctx){
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = volume;
    master.connect(ctx.destination);
  }
  let s = 0;
  const step = 60 / 140 / 4;
  timer = setInterval(() => {
    const t = ctx.currentTime + .03, n = s % 16;
    if ([0, 6, 10].includes(n)) kick(t);
    if (n % 2 === 0) noise(t, .05, "highpass", 7000, .18);
    if (n === 12) noise(t, .18, "bandpass", 1500, .9);   /* beat 4 */
    s++;
  }, step * 1000);
}

function demoStop(){ clearInterval(timer); clearTimeout(demoLimit); }
