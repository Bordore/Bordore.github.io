const I18N = {
  es: {
    nav_game:"El juego", nav_how:"Cómo se juega", nav_versions:"Versiones", nav_follow:"Seguinos",
    badge:"Beta 0.1 · en desarrollo",
    tagline:"Una hectárea de lagos y lomas tapada por 170 millones de troncos ya talados. Empezás con una hachita. Terminás con una industria entera.",
    counter_label:"troncos por despejar",
    cta_wish:"Wishlist en Steam (pronto)", cta_versions:"Ver los avances",
    scroll:"Bajá",
    k1:"El juego", h_game:"Limpiá. Procesá. Escalá.",
    lead_game:"Cortarlo todo !!! es un juego incremental en 3D y en primera persona. Cada tronco que sacás cambia el paisaje, y cada máquina que construís multiplica lo que podés mover.",
    f1t:"Golpe que se siente", f1d:"Primera persona con las manos visibles: astillas, crujidos, troncos que ruedan y números que explotan.",
    f2t:"Automatización", f2d:"De la hachita a cuadrillas, grúas con pinza y flotas de autocargadoras que vacían montañas de troncos.",
    f3t:"Clima de verdad", f3d:"Día y noche, lluvia que moja la madera y secadoras para que el aserradero no se trabe.",
    f4t:"Energía en escalera", f4d:"Manivela, caldera de leña, paneles solares y aerogeneradores. ¿Quemás madera o la vendés?",
    k2:"Cómo se juega", h_how:"De tronco a cabaña",
    lead_how:"Cada etapa le agrega valor a la madera. Paletizá para cobrar más y usá mejoradores como el curador o el esmalte.",
    c1:"Tronco", c2:"Leña", c3:"Tablas", c4:"Vigas", c5:"Machimbre", c6:"Kit de muebles", c7:"Kit de cabaña",
    q_title:"Cuatro cuadrantes",
    q1:"La Lomada · 10.000.000 de troncos", q2:"El Bañado · 20.000.000", q3:"El Cerro · 40.000.000", q4:"La Barranca · 100.000.000",
    k3:"Diario de desarrollo", h_versions:"Versiones",
    lead_versions:"Acá publicamos cada avance del juego, versión por versión.",
    k4:"Seguí el desarrollo", h_follow:"Sumate desde el principio",
    lead_follow:"Agregalo a tu lista de deseos y seguí cada versión mientras lo construimos.",
    f_steam:"Steam (pronto)", f_itch:"itch.io (pronto)", f_discord:"Discord (pronto)",
    footer:"Cortarlo todo !!! · Hecho con Godot Engine"
  },
  en: {
    nav_game:"The game", nav_how:"How to play", nav_versions:"Updates", nav_follow:"Follow",
    badge:"Beta 0.1 · in development",
    tagline:"One hectare of lakes and hills buried under 170 million felled logs. You start with a tiny hatchet. You end with a whole industry.",
    counter_label:"logs to clear",
    cta_wish:"Wishlist on Steam (soon)", cta_versions:"See the progress",
    scroll:"Scroll",
    k1:"The game", h_game:"Clear. Process. Scale.",
    lead_game:"Cortarlo todo !!! (\"Cut it all!\") is a first-person 3D incremental game. Every log you remove changes the landscape, and every machine you build multiplies what you can move.",
    f1t:"Chops you can feel", f1d:"First person with visible hands: wood chips, creaks, rolling logs and exploding numbers.",
    f2t:"Automation", f2d:"From a hatchet to work crews, grapple cranes and fleets of forwarders that empty mountains of logs.",
    f3t:"Real weather", f3d:"Day and night, rain that soaks your wood, and dryers so the sawmill never jams.",
    f4t:"Power ladder", f4d:"Hand crank, firewood boiler, solar panels and wind turbines. Burn the wood or sell it?",
    k2:"How to play", h_how:"From log to cabin",
    lead_how:"Every stage adds value to the wood. Palletize to earn more and use upgrades like curing or varnish.",
    c1:"Log", c2:"Firewood", c3:"Planks", c4:"Beams", c5:"Tongue & groove", c6:"Furniture kit", c7:"Cabin kit",
    q_title:"Four quadrants",
    q1:"The Hill · 10,000,000 logs", q2:"The Marsh · 20,000,000", q3:"The Ridge · 40,000,000", q4:"The Cliff · 100,000,000",
    k3:"Devlog", h_versions:"Updates",
    lead_versions:"Every step of the game's development, version by version.",
    k4:"Follow development", h_follow:"Join from day one",
    lead_follow:"Add it to your wishlist and follow every version as we build it.",
    f_steam:"Steam (soon)", f_itch:"itch.io (soon)", f_discord:"Discord (soon)",
    footer:"Cortarlo todo !!! · Made with Godot Engine"
  }
};

let lang = localStorage.getItem("lang") || ((navigator.language || "es").startsWith("es") ? "es" : "en");

function fmt(n){ return n.toLocaleString(lang === "es" ? "es-AR" : "en-US"); }

function renderVersions(){
  const box = document.getElementById("timeline");
  box.innerHTML = "";
  (window.VERSIONS || []).forEach(v => {
    const el = document.createElement("article");
    el.className = "ver";
    const h = document.createElement("h3");
    h.textContent = v.id;
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = v.status[lang];
    h.appendChild(tag);
    const t = document.createElement("time");
    t.textContent = v.date;
    const ul = document.createElement("ul");
    v.notes[lang].forEach(n => { const li = document.createElement("li"); li.textContent = n; ul.appendChild(li); });
    el.append(h, t, ul);
    box.appendChild(el);
  });
}

function applyLang(){
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i]").forEach(el => { const k = el.dataset.i; if (I18N[lang][k]) el.textContent = I18N[lang][k]; });
  document.getElementById("langBtn").textContent = lang === "es" ? "EN" : "ES";
  renderVersions();
  counterTick(true);
}

document.getElementById("langBtn").addEventListener("click", () => {
  lang = lang === "es" ? "en" : "es";
  localStorage.setItem("lang", lang);
  applyLang();
});

// Counter: counts up to 170M once, then holds
const TARGET = 170000000;
let start = null, done = false;
const cEl = document.getElementById("count");
function counterTick(force){
  if (done || force) { if (done) cEl.textContent = fmt(TARGET); if (force) return; }
}
function anim(ts){
  if (!start) start = ts;
  const p = Math.min(1, (ts - start) / 2600);
  const e = 1 - Math.pow(1 - p, 4);
  cEl.textContent = fmt(Math.floor(TARGET * e));
  if (p < 1) requestAnimationFrame(anim); else { done = true; cEl.textContent = fmt(TARGET); }
}

applyLang();
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { done = true; cEl.textContent = fmt(TARGET); }
else requestAnimationFrame(anim);
