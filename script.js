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
    audio: "audio/catalog-beats/always-an-easy-lover-132.mp3",
  },
  {                                  // disco 2
    title: "the one piece is real",
    by:    "@prod_wr x @yvngonce_",
    bpm:   150,
    price: 20,
    image: "images/beat-images/the-one-piece-is-real-@yvngonce_-150.jpg",
    audio: "audio/catalog-beats/the-one-piece-is-real-@yvngonce_-150.mp3",
  },
  {                                  // disco 3
    title: "ta tun da",
    by:    "@prod_wr",
    bpm:   140,
    price: 15,
    image: "images/beat-images/ta-tun-da-140.jpg",
    audio: "audio/catalog-beats/ta-tun-da-140.mp3",
  },
    {                                  // disco 4
    title: "drunk in luv is tuff",
    by:    "@prod_wr",
    bpm:   147,
    price: 15,
    image: "images/beat-images/drunk-in-luv-is-tuff-147.jpg",
    audio: "audio/catalog-beats/drunk-in-luv-is-tuff-147.mp3",
  },
  {
    title: "step verification",
    by:    "@prod_wr x @yvngonce_",
    bpm:   143,
    price: 20,
    image: "images/beat-images/step-verification-@yvngonce_-143.jpg",
    audio: "audio/catalog-beats/step-verification-@yvngonce_-143.mp3",
  },
    {
    title: "gamma",
    by:    "@prod_wr x @yvngonce_",
    bpm:   155,
    price: 20,
    image: "images/beat-images/gamma-n-beta-@yvngonce_-155.jpg",
    audio: "audio/catalog-beats/gamma-n-beta-@yvngonce_-155.mp3",
  },
    {
    title: "name your creature",
    by:    "@prod_wr x @yvngonce_ x @prod.tenzer",
    bpm:   157,
    price: 30,
    image: "images/beat-images/name-your-creature-@yvngonce_-@prod.tenzer-157.jpg",
    audio: "audio/catalog-beats/name-your-creature-@yvngonce_-@prod.tenzer-157.mp3",
  },
    {
    title: "forever eardrum dawg",
    by:    "@prod_wr x @yvngonce_",
    bpm:   136,
    price: 20,
    image: "images/beat-images/forever-eardrum-dawg-@yvngonce_-136.jpg",
    audio: "audio/catalog-beats/forever-eardrum-dawg-@yvngonce_-136.mp3",
  },
   {
    title: "i dont see the diff",
    by:    "@prod_wr x @yvngonce_",
    bpm:   148,
    price: 20,
    image: "images/beat-images/i-dont-see-the-diff-@yvngonce_-148.jpg",
    audio: "audio/catalog-beats/i-dont-see-the-diff-@yvngonce_-148.mp3",
  },
   {
    title: "you a bum",
    by:    "@prod_wr x @yvngonce_",
    bpm:   160,
    price: 20,
    image: "images/beat-images/you-a-bum-@yvngonce_-160.jpg",
    audio: "audio/catalog-beats/you-a-bum-@yvngonce_-160.mp3",
  },
   {
    title: "look out fy",
    by:    "@prod_wr",
    bpm:   151,
    price: 15,
    image: "images/beat-images/look-out-fy-151.jpg",
    audio: "audio/catalog-beats/look-out-fy-151.mp3",
  },
   {
    title: "cute heart",
    by:    "@prod_wr",
    bpm:   142,
    price: 15,
    image: "images/beat-images/cute-heart-142.jpg",
    audio: "audio/catalog-beats/cute-heart-142.mp3",
  },
   {
    title: "live life",
    by:    "@prod_wr x @lif3alrt",
    bpm:   153,
    price: 20,
    image: "images/beat-images/live-life-@lif3alrt-153.jpg",
    audio: "audio/catalog-beats/live-life-@lif3alrt-153.mp3",
  },
   {
    title: "patch up",
    by:    "@prod_wr x @1kkndrck",
    bpm:   138,
    price: 20,
    image: "images/beat-images/patch-up-@1kkndrck-138.jpg",
    audio: "audio/catalog-beats/patch-up-@1kkndrck-138.mp3",
  },
   {
    title: "bedrock back in the day",
    by:    "@prod_wr x @1kkndrck",
    bpm:   142,
    price: 20,
    image: "images/beat-images/bedrock-back-in-the-day-@1kkndrck-142.jpg",
    audio: "audio/catalog-beats/bedrock-back-in-the-day-@1kkndrck-142.mp3",
  },
   {
    title: "boom shaka laka",
    by:    "@prod_wr x @yvngonce_",
    bpm:   148,
    price: 20,
    image: "images/beat-images/boom-shaka-laka-@yvngonce_-148.jpg",
    audio: "audio/catalog-beats/boom-shaka-laka-@yvngonce_-148.mp3",
  },
   {
    title: "listen to my heart",
    by:    "@prod_wr",
    bpm:   145,
    price: 20,
    image: "images/beat-images/listen-to-my-heart-145.jpg",
    audio: "audio/catalog-beats/listen-to-my-heart-145.mp3",
  },
   {
    title: "balenci no more",
    by:    "@prod_wr x @yvngonce_",
    bpm:   120,
    price: 20,
    image: "images/beat-images/balenci-no-more-@yvngonce_-120.jpg",
    audio: "audio/catalog-beats/balenci-no-more-@yvngonce_-120.mp3",
  },
   {
    title: "yes we psycho",
    by:    "@prod_wr x @4kboinear",
    bpm:   158,
    price: 20,
    image: "images/beat-images/yes-we-psycho-@4kboinear-158.jpg",
    audio: "audio/catalog-beats/yes-we-psycho-@4kboinear-158.mp3",
  },
   {
    title: "my peace",
    by:    "@prod_wr x @4kboinear",
    bpm:   164,
    price: 20,
    image: "images/beat-images/my-peace-@4kboinear-164.jpg",
    audio: "audio/catalog-beats/my-peace-@4kboinear-164.mp3",
  },
   {
    title: "oh eh oh",
    by:    "@prod_wr x @4kboinear",
    bpm:   159,
    price: 20,
    image: "images/beat-images/oh-eh-oh-@4kboinear-159.jpg",
    audio: "audio/catalog-beats/oh-eh-oh-@4kboinear-159.mp3",
  },
   {
    title: "who are youu",
    by:    "@prod_wr x @4kboinear",
    bpm:   154,
    price: 20,
    image: "images/beat-images/who-are-youu-@4kboinear-154.jpg",
    audio: "audio/catalog-beats/who-are-youu-@4kboinear-154.mp3",
  },
   {
    title: "i luv airplanes",
    by:    "@prod_wr x @ysssssssssb",
    bpm:   145,
    price: 20,
    image: "images/beat-images/i-luv-airplanes-@ysssssssssb-145.jpg",
    audio: "audio/catalog-beats/i-luv-airplanes-@ysssssssssb-145.mp3",
  },
   {
    title: "not trustyworth",
    by:    "@prod_wr",
    bpm:   157,
    price: 15,
    image: "images/beat-images/not-trustyworth-157.jpg",
    audio: "audio/catalog-beats/not-trustyworth-157.mp3",
  },
   {
    title: "school project",
    by:    "@prod_wr",
    bpm:   142,
    price: 15,
    image: "images/beat-images/school-project-142.jpg",
    audio: "audio/catalog-beats/school-project-142.mp3",
  },
   {
    title: "samsomm",
    by:    "@prod_wr",
    bpm:   149,
    price: 15,
    image: "images/beat-images/samsomm-149.jpg",
    audio: "audio/catalog-beats/samsomm-149.mp3",
  },
   {
    title: "fortnite chest shit",
    by:    "@prod_wr",
    bpm:   146,
    price: 15,
    image: "images/beat-images/fortnite-chest-shit-146.jpg",
    audio: "audio/catalog-beats/fortnite-chest-shit-146.mp3",
  },
   {
    title: "ts rlly is ez asf",
    by:    "@prod_wr x @k3njiprod",
    bpm:   148,
    price: 20,
    image: "images/beat-images/ts-rlly-is-ez-asf-@k3njiprod-148.jpg",
    audio: "audio/catalog-beats/ts-rlly-is-ez-asf-@k3njiprod-148.mp3",
  },
   {
    title: "im syck off ts",
    by:    "@prod_wr",
    bpm:   148,
    price: 15,
    image: "images/beat-images/im-syck-off-ts-148.jpg",
    audio: "audio/catalog-beats/im-syck-off-ts-148.mp3",
  },
   {
    title: "no more fails",
    by:    "@prod_wr",
    bpm:   154,
    price: 15,
    image: "images/beat-images/no-more-fails-154.jpg",
    audio: "audio/catalog-beats/no-more-fails-154.mp3",
  },
   {
    title: "straight from them type beats",
    by:    "@prod_wr",
    bpm:   153,
    price: 15,
    image: "images/beat-images/straight-from-them-type-beats-153.jpg",
    audio: "audio/catalog-beats/straight-from-them-type-beats-153.mp3",
  },
   {
    title: "not thinking right",
    by:    "@prod_wr",
    bpm:   155,
    price: 15,
    image: "images/beat-images/not-thinking-right-155.jpg",
    audio: "audio/catalog-beats/not-thinking-right-155.mp3",
  },
   {
    title: "ure not better than me",
    by:    "@prod_wr",
    bpm:   149,
    price: 15,
    image: "images/beat-images/ure-not-better-than-me-149.jpg",
    audio: "audio/catalog-beats/ure-not-better-than-me-149.mp3",
  },
   {
    title: "spitting bangers",
    by:    "@prod_wr",
    bpm:   155,
    price: 15,
    image: "images/beat-images/spitting-bangers-155.jpg",
    audio: "audio/catalog-beats/spitting-bangers-155.mp3",
  },
   {
    title: "third time is my chime",
    by:    "@prod_wr",
    bpm:   153,
    price: 15,
    image: "images/beat-images/third-time-is-my-chime-153.jpg",
    audio: "audio/catalog-beats/third-time-is-my-chime-153.mp3",
  },
   {
    title: "trap schooll",
    by:    "@prod_wr",
    bpm:   153,
    price: 15,
    image: "images/beat-images/trap-schooll-153.jpg",
    audio: "audio/catalog-beats/trap-schooll-153.mp3",
  },
   {
    title: "we winning everything",
    by:    "@prod_wr",
    bpm:   145,
    price: 15,
    image: "images/beat-images/we-winning-everything-145.jpg",
    audio: "audio/catalog-beats/we-winning-everything-145.mp3",
  },
   {
    title: "zay will save us",
    by:    "@prod_wr",
    bpm:   152,
    price: 15,
    image: "images/beat-images/zay-will-save-us-152.jpg",
    audio: "audio/catalog-beats/zay-will-save-us-152.mp3",
  },
   {
    title: "fast and wobbly",
    by:    "@prod_wr",
    bpm:   177,
    price: 15,
    image: "images/beat-images/fast–and–wobbly–177.jpg",
    audio: "audio/catalog-beats/fast–and–wobbly–177.mp3",
  },
   {
    title: "steppin bakk to home cartier",
    by:    "@prod_wr",
    bpm:   154,
    price: 15,
    image: "images/beat-images/steppin-bakk-to-home-cartier-154.jpg",
    audio: "audio/catalog-beats/steppin-bakk-to-home-cartier-154.mp3",
  },
   {
    title: "tin tin tin ton",
    by:    "@prod_wr",
    bpm:   158,
    price: 15,
    image: "images/beat-images/tin-tin-tin-ton-158.jpg",
    audio: "audio/catalog-beats/tin-tin-tin-ton-158.mp3",
  },
   {
    title: "pink like maajin boo",
    by:    "@prod_wr",
    bpm:   155,
    price: 15,
    image: "images/beat-images/pink-like-maajin-boo-155.jpg",
    audio: "audio/catalog-beats/pink-like-maajin-boo-155.mp3",
  },
   {
    title: "remorse is tragic",
    by:    "@prod_wr",
    bpm:   153,
    price: 15,
    image: "images/beat-images/remorse-is-tragic-153.jpg",
    audio: "audio/catalog-beats/remorse-is-tragic-153.mp3",
  },
   {
    title: "no child left behind",
    by:    "@prod_wr",
    bpm:   152,
    price: 15,
    image: "images/beat-images/no-child-left-behind-152.jpg",
    audio: "audio/catalog-beats/no-child-left-behind-152.mp3",
  },
   {
    title: "buddy hield",
    by:    "@prod_wr",
    bpm:   155,
    price: 20,
    image: "images/beat-images/buddy-hield-155.jpg",
    audio: "audio/catalog-beats/buddy-hield-155.mp3",
  },
   {
    title: "hardcore scores again",
    by:    "@prod_wr",
    bpm:   150,
    price: 20,
    image: "images/beat-images/hardcore-scores-again-150.jpg",
    audio: "audio/catalog-beats/hardcore-scores-again-150.mp3",
  },
   {
    title: "steppin lazy sounds",
    by:    "@prod_wr",
    bpm:   174,
    price: 15,
    image: "images/beat-images/steppin-lazy-sounds-174.jpg",
    audio: "audio/catalog-beats/steppin-lazy-sounds-174.mp3",
  },
   {
    title: "finding works",
    by:    "@prod_wr",
    bpm:   144,
    price: 20,
    image: "images/beat-images/finding-works-144.jpg",
    audio: "audio/catalog-beats/finding-works-144.mp3",
  },
   {
    title: "rexify shi",
    by:    "@prod_wr",
    bpm:   172,
    price: 20,
    image: "images/beat-images/rexify-shi-172.jpg",
    audio: "audio/catalog-beats/rexify-shi-172.mp3",
  },
   {
    title: "pluck organs are insane",
    by:    "@prod_wr",
    bpm:   148,
    price: 20,
    image: "images/beat-images/pluck-organs-are-insane-148.jpg",
    audio: "audio/catalog-beats/pluck-organs-are-insane-148.mp3",
  },
   {
    title: "controlled chaos",
    by:    "@prod_wr",
    bpm:   155,
    price: 15,
    image: "images/beat-images/controlled-chaos-fr-155.jpg",
    audio: "audio/catalog-beats/controlled-chaos-fr-155.mp3",
  },
   {
    title: "follow the sine",
    by:    "@prod_wr",
    bpm:   163,
    price: 15,
    image: "images/beat-images/follow-the-sine-163.jpg",
    audio: "audio/catalog-beats/follow-the-sine-163.mp3",
  },
   {
    title: "pull to my block",
    by:    "@prod_wr",
    bpm:   137,
    price: 15,
    image: "images/beat-images/pull-to-my-block-137.jpg",
    audio: "audio/catalog-beats/pull-to-my-block-137.mp3",
  },
   {
    title: "crank shii",
    by:    "@prod_wr",
    bpm:   153,
    price: 15,
    image: "images/beat-images/crank-shii-153.jpg",
    audio: "audio/catalog-beats/crank-shii-153.mp3",
  },
   {
    title: "getting clout",
    by:    "@prod_wr",
    bpm:   140,
    price: 10,
    image: "images/beat-images/gettin-clout-140.jpg",
    audio: "audio/catalog-beats/gettin-clout-140.mp3",
  },
];

/* ============================================================
   FREE BEATS TRYOUT: os 3 beats grátis (mesma ideia da lista BEATS).

   Campos de cada beat grátis:
     title : nome do beat (aparece embaixo do disco)
     by    : os @ de quem produziu
     image : caminho da capa. Ex.: "images/free-beats-images/free-beat-1.jpg"
     audio : caminho do mp3. Ex.: "audio/free-beat-1.mp3"
             (é o mesmo arquivo que toca no disco e que o botão Download baixa)
   ============================================================ */
const FREE_BEATS = [
  {                                  // free beat 1
    title: "annoying fly",
    by:    "@prod_wr",
    image: "images/free-beats-images/annoying-fly-151-E♭minor.jpg",
    audio: "audio/free-beats/annoying-fly-151-E♭minor.mp3",
  },
  {                                  // free beat 2
    title: "greninja tuff",
    by:    "@prod_wr",
    image: "images/free-beats-images/greninja-tuff-158-Gminor-432hz(-32cents).jpg",
    audio: "audio/free-beats/greninja-tuff-158-Gminor-432hz(-32cents).mp3",
  },
  {                                  // free beat 3
    title: "ye yeahh",
    by:    "@prod_wr",
    image: "images/free-beats-images/ye-yeahh-132-D♭minor-432hz(-32cents).jpg",
    audio: "audio/free-beats/ye-yeahh-132-D♭minor-432hz(-32cents).mp3",
  },
];

/* One single list with all the beats, so only one disc plays at a time */
const ALL_BEATS = [...BEATS, ...FREE_BEATS];

/* ---------- Catalog: builds one disc for each beat in BEATS (and FREE_BEATS) ---------- */
const DEFAULT_IMAGE = "images/free-beats-images/no-image.svg";   /* used when a beat has no image */
const grid = document.getElementById("grid");
const freeGrid = document.getElementById("freeGrid");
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
const DOWNLOAD_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="M7.5 11l4.5 4.5 4.5-4.5"/><path d="M5 20h14"/></svg>`;
const PAUSE_ICON = `<svg class="i-pause" viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="5" width="4" height="14" rx="1"/><rect x="13.5" y="5" width="4" height="14" rx="1"/></svg>`;

function toast(msg){
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

/* For each beat (catalog + free), create a disc on the page */
ALL_BEATS.forEach((beat, i) => {
  const free = i >= BEATS.length;                 /* the last ones in the list are the free beats */
  const li = document.createElement("li");
  li.className = "rec";
  li.innerHTML = `<button class="disc-btn"><span class="disc"><img class="cover" alt=""><span class="icon">${PLAY_ICON}${PAUSE_ICON}</span></span></button><strong></strong><small class="by"></small><div class="row"></div>`;

  const img = li.querySelector(".cover");
  img.src = beat.image || DEFAULT_IMAGE;                       /* no image set -> default */
  img.onerror = () => { img.onerror = null; img.src = DEFAULT_IMAGE; };   /* wrong path -> default */

  li.querySelector("strong").textContent = beat.title;
  li.querySelector(".by").textContent = beat.by;
  li.querySelector(".disc-btn").addEventListener("click", () => toggle(i));

  const row = li.querySelector(".row");
  if (free){
    /* free beat: Download button instead of BPM and price */
    if (beat.audio){
      const a = document.createElement("a");
      a.className = "dl";
      a.href = beat.audio;
      a.download = beat.audio.split("/").pop();      /* name of the saved file */
      a.setAttribute("aria-label", "Download " + beat.title);
      a.innerHTML = DOWNLOAD_ICON + "<span>Download</span>";
      row.appendChild(a);
    }
    freeGrid.appendChild(li);
  } else {
    row.innerHTML = `<span class="bpm"></span><span class="price"></span>`;
    row.querySelector(".bpm").textContent = beat.bpm + " BPM";
    row.querySelector(".price").textContent = "$" + beat.price;
    grid.appendChild(li);
  }

  cards.push(li);
  setUI(i, false);
});

function setUI(i, on){
  const li = cards[i];
  if (!li) return;
  li.classList.toggle("playing", on);
  li.querySelector(".disc-btn").setAttribute("aria-label", (on ? "Pause " : "Play ") + ALL_BEATS[i].title);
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
  const beat = ALL_BEATS[i];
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
