import { pageAccess } from './page-access.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const denied=await pageAccess(request,env);
    if(denied)return denied;
    // Prefer one public homepage; effective on the apex only if Cloudflare routes it here.
    if (url.hostname === "shauryaswebsites.com") {
      url.hostname = "www.shauryaswebsites.com";
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === "/favicon.svg") {
      return new Response("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\">\n  <rect width=\"32\" height=\"32\" rx=\"7\" fill=\"#0b1020\"/>\n  <path fill=\"#ffd76a\" d=\"M16 2C18 10 22 13 30 16C22 18 18 22 16 30C14 22 10 18 2 16C10 13 14 10 16 2Z\"/>\n  <path d=\"M11 15q1.5-2 3 0\" fill=\"none\" stroke=\"#0b1020\" stroke-width=\"1.7\" stroke-linecap=\"round\"/>\n  <ellipse cx=\"19.25\" cy=\"14\" rx=\"1.35\" ry=\"1.8\" fill=\"#0b1020\"/>\n  <path d=\"M12.5 17.7q3.7 1.8 8-.4q-1.1 5-4.1 4.7q-2.8-.3-3.9-4.3Z\" fill=\"#0b1020\"/>\n  <path d=\"M15.2 21q1.6-2 3.2-.3q-1.6 1.8-3.2.3Z\" fill=\"#ff829e\"/>\n</svg>", {
        headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" }
      });
    }
    if (url.pathname === "/robots.txt") {
      return new Response("User-agent: *\nAllow: /\nSitemap: https://www.shauryaswebsites.com/sitemap.xml\n", {
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" }
      });
    }
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=2" sizes="any">
  <meta name="theme-color" content="#0b1020">
  
  <link rel="canonical" href="https://www.shauryaswebsites.com/">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Shaurya's Websites">
  <meta property="og:title" content="Shaurya's Websites | Free Online Games &amp; Simulators">
  <meta property="og:description" content="Play free browser games, build medieval empires, manage soccer clubs, simulate presidential elections and explore interactive puzzles. Your move...">
  <meta property="og:url" content="https://www.shauryaswebsites.com/">
  <meta name="twitter:card" content="summary">
  <title>Shaurya's Websites | Free Online Games &amp; Simulators</title>
<meta name="description" content="Play free browser games, build medieval empires, manage soccer clubs, simulate presidential elections and explore interactive puzzles. Your move...">

  <style>
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@700&display=swap');
    :root { color-scheme: dark; --background:#0b1020; --card:#171f33; --text:#f0f2fa; --muted:#a9b2c9; --accent:#c4b5fd; }
    * { box-sizing:border-box; }
    body { margin:0; min-height:100vh; font:14px/1.5 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; background:radial-gradient(ellipse at 10% 0%,#231841 0,transparent 55%),var(--background); color:var(--text); }
    .page { width:min(calc(100% - clamp(32px,5vw,96px)),1800px); margin:0 auto; padding:28px 0 18px; }
    .hero { margin-bottom:24px; }
    .eyebrow { color:var(--muted); font-size:14px; font-weight:600; }
    .hero-title { font-family:"DM Sans",system-ui,-apple-system,sans-serif; font-size:clamp(28px,4.2vw,54px); font-weight:700; line-height:1.12; letter-spacing:-.045em; margin:14px 0 10px; }
    .hero-title .wordmark { display:inline-flex; align-items:baseline; gap:.16em; white-space:nowrap; }
    .hero-title .websites { color:#d5c4ff; }
    @supports (background-clip:text) or (-webkit-background-clip:text) {
      .hero-title .websites { background:linear-gradient(110deg,#e4d9ff 5%,#c4b5fd 62%,#a5e6f5 100%); background-clip:text; -webkit-background-clip:text; color:transparent; -webkit-text-fill-color:transparent; }
    }
    .hero-title .brand-spark { width:.65em; height:.65em; flex:none; align-self:flex-start; margin-top:.08em; color:#ffd76a; transform:rotate(8deg); filter:drop-shadow(0 0 8px #ffd76a40); }
    @media(forced-colors:active) { .hero-title .websites { color:CanvasText; -webkit-text-fill-color:CanvasText; background:none; } .hero-title .brand-spark { color:CanvasText; } }
    .hero { position:relative; z-index:2; }
    .hero-top { display:flex; align-items:center; justify-content:space-between; gap:10px; min-height:44px; }
    .spotlight-slot { flex:0 0 auto; min-width:114px; min-height:44px; display:flex; justify-content:flex-end; }
    .spotlight-toggle { display:inline-flex; align-items:center; justify-content:center; gap:8px; min-height:44px; padding:8px 12px; border:1px solid #55516c; border-radius:12px; background:#171d30; color:#a9b2c9; font:600 13px/1.2 system-ui,sans-serif; cursor:pointer; transition:color .2s,background .2s,border-color .2s,box-shadow .2s; touch-action:manipulation; }
    .spotlight-toggle:disabled { opacity:.45; cursor:default; }
    .spotlight-toggle:not(:disabled):hover { border-color:#ffd76a; color:#ffd76a; }
    .spotlight-toggle:focus-visible { outline:3px solid #ffd76a; outline-offset:3px; }
    .spotlight-icon { width:25px; height:25px; flex:none; }
    .spotlight-icon .rays { opacity:0; transition:opacity .2s; }
    .spotlight-toggle[aria-pressed="true"] { position:fixed; top:14px; right:clamp(16px,2.5vw,48px); z-index:3; background:#2a2530; border-color:#ffd76a; color:#ffe29a; box-shadow:0 0 20px #ffd76a42; }
    .spotlight-toggle[aria-pressed="true"] .rays { opacity:1; }
    .spotlight-beam { position:fixed; inset:0; width:100%; height:100%; overflow:hidden; pointer-events:none; z-index:0; }
    .spotlight-beam[hidden] { display:none; }
    .projects,footer { position:relative; z-index:1; }
    body.spotlight-on .card:not(.chaotic) { filter:brightness(.48) saturate(.65); }
    body.spotlight-on .card:not(.chaotic):hover,body.spotlight-on .card:not(.chaotic):focus-visible { filter:none; }
    body.spotlight-on .card.chaotic:not([hidden]) { z-index:1; border-color:#ffe39c; box-shadow:0 0 0 2px #ffd76a,0 0 34px 5px #ffd76a65,0 0 75px #facc1527; }
    .spotlight-status { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; border:0; }
    @media(max-width:480px) { .spotlight-slot { min-width:44px; } .spotlight-toggle { width:44px; height:44px; padding:0; } .spotlight-toggle .spotlight-label { display:none; } }
    @media(prefers-reduced-motion:reduce) { .spotlight-toggle,.spotlight-icon .rays { transition:none; } }
    @media(forced-colors:active) { body.spotlight-on .card:not(.chaotic) { filter:none; } body.spotlight-on .card.chaotic:not([hidden]) { outline:3px solid Highlight; outline-offset:3px; } .spotlight-beam { display:none; } }
    .subtitle { color:var(--muted); font-size:14px; line-height:1.6; max-width:760px; margin:0; }
    .projects { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:clamp(14px,1.5vw,24px); }
    .card { position:relative; display:grid; grid-template-columns:clamp(40px,3.5vw,56px) minmax(0,1fr) 20px; grid-template-rows:24px auto 1fr; column-gap:clamp(12px,1.2vw,20px); row-gap:8px; align-content:start; min-height:clamp(176px,21vh,240px); padding:clamp(18px,1.8vw,30px); border:1px solid #2b344d; border-radius:13px; background:var(--card); color:var(--text); text-decoration:none; transition:transform .15s,border-color .15s,background .15s,filter .25s,box-shadow .25s; }
    .card[hidden] { display:none; }
    .card:hover { transform:translateY(-3px); background:#1d2740; border-color:#8e7bc4; }
    .card:focus-visible,.heart-trigger:focus-visible,.trapdoor:focus-visible { outline:3px solid var(--accent); outline-offset:4px; }
    .icon-box { grid-column:1; grid-row:2 / span 2; display:grid; place-items:center; width:clamp(40px,3.5vw,56px); height:clamp(40px,3.5vw,56px); border-radius:12px; background:#252e47; font-size:clamp(22px,2vw,30px); }
    .icon-box.election-icon-box,.icon-box.election-flag-box { background:#142b56; }
    .icon-box.election-flag-box { font-size:clamp(27px,2.4vw,36px); }
    .icon-box .election-house-mark { display:block; width:100%; height:100%; }
    .card h2 { grid-column:2; grid-row:2; min-width:0; overflow-wrap:break-word; font-size:clamp(18px,1.4vw,22px); line-height:1.35; font-weight:650; letter-spacing:-.2px; margin:1px 0 0; }
    .card p { grid-column:2; grid-row:3; min-width:0; overflow-wrap:break-word; color:var(--muted); font-size:clamp(14px,1.05vw,16px); line-height:1.5; margin:0; }
    .arrow { grid-column:3; grid-row:2; color:#929dba; font-size:17px; }
    .chaos-label { grid-column:1 / -1; grid-row:1; justify-self:end; visibility:hidden; font-size:11px; line-height:20px; font-weight:750; padding:2px 9px; border-radius:100px; background:rgba(255,255,255,.35); color:inherit; }
    .card.chaotic .chaos-label { visibility:visible; }
    .card.chaotic { background:var(--chaos-bg); color:var(--chaos-ink); border-color:var(--chaos-ink); }
    .card.chaotic p,.card.chaotic .arrow { color:var(--chaos-ink); }
    .card.chaotic .icon-box { background:rgba(128,128,128,.25); }
    .card .touchline-icon, .card.chaotic .touchline-icon { background:#112e26; color:#d9ef86; }
    .touchline-icon .brand-icon { font:800 32px/1 'DM Sans',sans-serif; letter-spacing:-6px; }
    .touchline-icon .brand-icon span { font-size:22px; }
    footer { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px 20px; margin-top:20px; color:var(--muted); font-size:12px; }
    footer > div:last-child { flex-basis:100%; text-align:right; }
    footer .heart { color:#f472b6; }
    .heart-trigger { min-width:44px; min-height:44px; font:inherit; border:0; background:transparent; cursor:pointer; touch-action:manipulation; }
    .trapdoor { display:inline-flex; align-items:center; justify-content:center; width:64px; height:64px; color:var(--accent); border:1px solid #65527e; border-radius:14px; background:#141b2e; }
    .trapdoor[hidden] { display:none; }
    .trapdoor:hover { color:#67e8f9; }
    .trapdoor svg { width:46px; height:46px; }
    @media(min-width:1800px) { .projects { grid-template-columns:repeat(4,minmax(0,1fr)); } }
    @media(max-width:1000px) { .projects { grid-template-columns:repeat(2,minmax(0,1fr)); } }
    @media(max-width:620px) { .page { width:calc(100% - 32px); padding-top:24px; } .projects { grid-template-columns:1fr; } .card { min-height:170px; } footer { align-items:flex-start; flex-direction:column; } }
    @media(prefers-reduced-motion:reduce) { .card { transition:none; } .card:hover { transform:none; } }
  </style>
</head>

<body>
  <main class="page">

    <svg class="spotlight-beam" id="spotlight-beam" aria-hidden="true" focusable="false" hidden>
      <defs><linearGradient id="spotlight-gradient" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd76a" stop-opacity=".32"/><stop offset="1" stop-color="#ffd76a" stop-opacity=".08"/></linearGradient></defs>
      <polygon id="spotlight-cone" fill="url(#spotlight-gradient)"/>
    </svg>

    <header class="hero">
      <div class="hero-top">
        <div class="eyebrow">✦ a bit of this, and a bit of that...</div>
        <div class="spotlight-slot">
          <button class="spotlight-toggle" id="spotlight-toggle" type="button" aria-pressed="false" aria-label="Spotlight the Chaotic Pick" title="Spotlight the Chaotic Pick" disabled>
            <svg class="spotlight-icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
              <path d="M6 3h8M10 3v5M5 10l7-3 8 9-7 5-8-9z" fill="currentColor" fill-opacity=".15"/><path d="m13 21 7-5"/><path class="rays" d="m18 23 3 6m5-10 4 3m-7-1 5 7"/>
            </svg>
            <span class="spotlight-label">Spotlight</span>
          </button>
        </div>
        <span class="spotlight-status" id="spotlight-status" role="status"></span>
      </div>

      <h1 class="hero-title">Shaurya's <span class="wordmark"><span class="websites">Websites</span><svg class="brand-spark" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" focusable="false"><path d="M13 2C14.6 9.3 17.7 12.4 25 14C17.7 15.6 14.6 18.7 13 26C11.4 18.7 8.3 15.6 1 14C8.3 12.4 11.4 9.3 13 2Z"/><path opacity=".86" d="M26 19C26.8 22.6 28.4 24.2 32 25C28.4 25.8 26.8 27.4 26 31C25.2 27.4 23.6 25.8 20 25C23.6 24.2 25.2 22.6 26 19Z"/></svg></span></h1>

      <p class="subtitle">
        Build an empire, lead your soccer team to championship glory, or try something unexpected. Your move...
      </p>
    </header>

    <section class="projects" aria-label="My projects">

      <a class="card" data-page="midterm" hidden
         href="https://midterm-uj.shauryaswebsites.com/">
        <div class="chaos-label">✨ Chaotic Pick</div>
        <div class="icon-box election-icon-box"><svg class="election-house-mark" viewBox="0 0 80 80" width="48" height="48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><rect width="80" height="80" rx="15" fill="#142b56"/><path d="M13 37 40 22 67 37Z" fill="#f7f8ff"/><rect x="17" y="37" width="46" height="24" fill="#f7f8ff"/><path d="M22 39v20M31 39v20M49 39v20M58 39v20" stroke="#142b56" stroke-width="4"/><path d="M11 62h58" stroke="#f7f8ff" stroke-width="5"/><path d="M40 20v-9" stroke="#f7f8ff" stroke-width="2"/><path d="M41 11h12l-3 3 3 3H41Z" fill="#d85a59"/><path d="m40 51 4.5 8.7 9.8 1.4-7.1 6.7 1.8 9.5-9-4.8-9 4.8 1.8-9.5-7.1-6.7 9.8-1.4Z" fill="#e5c37d" stroke="#f8f8ff" stroke-width="1.5"/><path d="M40 56v15l-6 3 1-7-5-4 7-1Z" fill="#cd444b"/><path d="M40 56v15l6 3-1-7 5-4-7-1Z" fill="#4384c8"/></svg></div>
        <h2>May the Best Win</h2>
        <p>
          Navigate the 2028 presidential primaries and lead your candidate to victory.
        </p>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>

      <a class="card" data-page="gerry" hidden
         href="https://gerry.shauryaswebsites.com/">
        <div class="chaos-label">✨ Chaotic Pick</div>
        <div class="icon-box">🦎</div>
        <h2>Gerry the Salamander</h2>
        <p>
          A gerrymandering adventure with
          Gerry the Salamander.
        </p>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>

      <a class="card" data-page="race" hidden
         href="https://race.shauryaswebsites.com/">
        <div class="chaos-label">✨ Chaotic Pick</div>
        <div class="icon-box">🏁</div>
        <h2>Race to Whitehouse</h2>
        <p>
          Keep score while playing the
          Race to Whitehouse board game.
        </p>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>

      <a class="card" data-page="about" hidden
         href="https://hello.shauryaswebsites.com/">
        <div class="chaos-label">✨ Chaotic Pick</div>
        <div class="icon-box">👋</div>
        <h2>About Me</h2>
        <p>
          Curious about who's behind all this?
          Come say hello!
        </p>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>


      <a class="card" data-page="qed" hidden
         href="https://qed.shauryaswebsites.com/">
        <div class="chaos-label">✨ Chaotic Pick</div>
        <div class="icon-box">🧩</div>
        <h2>QED Project</h2>
        <p>
          Divide a 5×5 grid into connected regions
          and see which letter wins the majority.
        </p>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>


      <a class="card" data-page="road-to-270" hidden
         href="https://presidentialsim.shauryaswebsites.com/">
        <div class="chaos-label">✨ Chaotic Pick</div>
        <div class="icon-box election-flag-box">🇺🇸</div>
        <h2>Road to 270</h2>
        <p>
          Build a campaign and win the White House.
        </p>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>

      <a class="card" data-page="soccer-sim" hidden
         href="https://soccersim.shauryaswebsites.com/">
        <div class="chaos-label">✨ Chaotic Pick</div>
        <div class="icon-box">⚽</div>
        <h2>League Lab</h2>
        <p>
          Twenty clubs. Four philosophies. One champion.
        </p>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>

      <a class="card" data-page="army" hidden
         href="https://army.shauryaswebsites.com/">
        <div class="chaos-label">✨ Chaotic Pick</div>
        <div class="icon-box">🛡️</div>
        <h2>Battleground</h2>
        <p>
          Command armies in modern and medieval battles.
          Your strategy, your move.
        </p>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>

      <a class="card" data-page="touchline" hidden
         href="https://soccermanager.shauryaswebsites.com/">
        <div class="chaos-label">✨ Chaotic Pick</div>
        <div class="icon-box touchline-icon" aria-hidden="true"><span class="brand-icon">T<span>•</span></span></div>
        <h2>Touchline · Soccer Manager</h2>
        <p>
          Sign players, set your lineup, and lead your club to Soccer Championship Glory.
        </p>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>

      <a class="card" data-page="conquest" hidden
         href="https://conquest.shauryaswebsites.com/">
        <div class="chaos-label">✨ Chaotic Pick</div>
        <div class="icon-box" aria-hidden="true">🏰</div>
        <h2>Conquest</h2>
        <p>Start with a small medieval kingdom and build an empire.</p>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>

      <a class="card" data-page="naval-battle" hidden
         href="https://seas.shauryaswebsites.com/">
        <div class="chaos-label">✨ Chaotic Pick</div>
        <div class="icon-box" aria-hidden="true">⚓</div>
        <h2>Bluewater Fleet Command</h2>
        <p>Command your fleet and outmaneuver your rival.</p>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>

      <a class="card" data-page="message-board" hidden href="https://secret.shauryaswebsites.com/">
        <div class="chaos-label">✨ Chaotic Pick</div>
        <div class="icon-box" aria-hidden="true">💬</div>
        <h2>Messages</h2>
        <p>Share messages with your circle.</p>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>

      <a class="card" data-page="admin" hidden id="admin-project" href="https://auth.shauryaswebsites.com/admin">
        <div class="chaos-label">✨ Chaotic Pick</div>
        <div class="icon-box" aria-hidden="true">🎛️</div>
        <h2>Admin Dashboard</h2>
        <p>Manage users and access across Shaurya's Websites.</p>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>

    </section>

    <footer>
      <div>
        ✨ One project gets a weird color every refresh.
      </div>
      <div>
        Built with fun, and
        questionable design decisions.
        <button class="heart heart-trigger" id="secret-heart" type="button" aria-label="A little love" aria-controls="secret-trapdoor" aria-expanded="false">♥</button>
      </div>
      <div>
        <a class="trapdoor" id="secret-trapdoor" href="https://secret.shauryaswebsites.com/" aria-label="Enter the secret trapdoor" title="You found the trapdoor. Step inside." hidden>
          <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M8 39 32 27 56 39 32 53Z" fill="#080c18"/>
            <path d="M8 39V15L32 3V27Z" fill="#26324b"/>
            <path d="M14 22 27 15M14 29 27 22"/>
            <circle cx="22" cy="24" r="2"/>
            <path d="M27 36V49M37 36V49M27 40H37M27 45H37"/>
          </svg>
        </a>
      </div>
    </footer>

  </main>

  <script>
    const secretHeart = document.getElementById("secret-heart");
    const secretTrapdoor = document.getElementById("secret-trapdoor");
    let heartClicks = 0;
    secretHeart.addEventListener("click", () => {
      heartClicks++;
      if (heartClicks === 5) {
        secretTrapdoor.hidden = false;
        secretHeart.setAttribute("aria-expanded", "true");
        secretTrapdoor.focus();
      }
    });

    const spotlightToggle = document.getElementById("spotlight-toggle");
    const spotlightBeam = document.getElementById("spotlight-beam");
    const spotlightCone = document.getElementById("spotlight-cone");
    const spotlightGradient = document.getElementById("spotlight-gradient");
    const spotlightStatus = document.getElementById("spotlight-status");
    let spotlightOn = false;
    let beamFramePending = false;

    function getChaoticPick() {
      return document.querySelector(".card.chaotic:not([hidden])");
    }

    function drawSpotlight() {
      beamFramePending = false;
      const card = getChaoticPick();
      if (!spotlightOn || !card) {
        spotlightBeam.setAttribute("hidden", "");
        return;
      }
      const lamp = spotlightToggle.querySelector(".spotlight-icon").getBoundingClientRect();
      const target = card.getBoundingClientRect();
      if (target.bottom < 0 || target.top > window.innerHeight) {
        spotlightBeam.setAttribute("hidden", "");
        return;
      }
      const x = lamp.left + lamp.width * .60;
      const y = lamp.top + lamp.height * .72;
      const tx = target.left + target.width / 2;
      const ty = target.top + target.height / 2;
      const length = Math.hypot(tx - x, ty - y) || 1;
      const nx = -(ty - y) / length;
      const ny = (tx - x) / length;
      const radius = Math.min(target.width * .47, 250);
      spotlightCone.setAttribute("points", [
        [x + nx * 5, y + ny * 5],
        [x - nx * 5, y - ny * 5],
        [tx - nx * radius, ty - ny * radius],
        [tx + nx * radius, ty + ny * radius]
      ].map(point => point.join(",")).join(" "));
      spotlightGradient.setAttribute("x1", x);
      spotlightGradient.setAttribute("y1", y);
      spotlightGradient.setAttribute("x2", tx);
      spotlightGradient.setAttribute("y2", ty);
      spotlightBeam.removeAttribute("hidden");
    }

    function scheduleSpotlightDraw() {
      if (beamFramePending) return;
      beamFramePending = true;
      requestAnimationFrame(drawSpotlight);
    }

    function setSpotlight(on, moveFocus = false) {
      const card = getChaoticPick();
      spotlightOn = Boolean(on && card);
      document.body.classList.toggle("spotlight-on", spotlightOn);
      spotlightToggle.setAttribute("aria-pressed", String(spotlightOn));
      spotlightToggle.disabled = !card;
      spotlightToggle.title = spotlightOn ? "Turn off spotlight (Esc)" : "Spotlight the Chaotic Pick";
      spotlightStatus.textContent = spotlightOn
        ? "Spotlight on: " + card.querySelector("h2").textContent
        : "Spotlight off.";
      if (spotlightOn && moveFocus) {
        card.focus({ preventScroll: true });
        const bounds = card.getBoundingClientRect();
        if (bounds.top < 64 || bounds.bottom > window.innerHeight - 20) {
          card.scrollIntoView({ block:"center", behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        }
      } else if (!spotlightOn && moveFocus && !spotlightToggle.disabled) {
        spotlightToggle.focus();
      }
      scheduleSpotlightDraw();
    }

    function syncSpotlight() {
      spotlightToggle.disabled = !getChaoticPick();
      if (spotlightOn && !getChaoticPick()) setSpotlight(false);
      else if (spotlightOn) {
        spotlightStatus.textContent = "Spotlight on: " + getChaoticPick().querySelector("h2").textContent;
        scheduleSpotlightDraw();
      }
    }

    spotlightToggle.addEventListener("click", () => setSpotlight(!spotlightOn, true));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && spotlightOn && !event.defaultPrevented) setSpotlight(false, true);
    });
    window.addEventListener("resize", scheduleSpotlightDraw, { passive:true });
    window.addEventListener("scroll", scheduleSpotlightDraw, { passive:true });

    function pickChaoticCard() {
      const previous = document.querySelector(".card.chaotic");
      if (previous && !previous.hidden) { syncSpotlight(); return; }
      previous?.classList.remove("chaotic");
      const cards = document.querySelectorAll(".card[data-page]:not([hidden])");
      if (!cards.length) { syncSpotlight(); return; }
      const chosenCard = cards[Math.floor(Math.random() * cards.length)];
      chosenCard.classList.add("chaotic");
      const weirdColors = ["#ff00ff","#39ff14","#ff4500","#9400d3","#00ffff","#ffff00","#ff1493","#7fff00","#ff69b4","#00ff7f","#ff0000","#8a2be2"];
      const randomColor = weirdColors[Math.floor(Math.random() * weirdColors.length)];
      // Choose the more readable of black and white for every random color.
      const rgb = randomColor.slice(1).match(/../g).map(value => parseInt(value,16)/255);
      const linear = rgb.map(value => value <= 0.04045 ? value/12.92 : Math.pow((value+0.055)/1.055,2.4));
      const luminance = linear[0]*0.2126 + linear[1]*0.7152 + linear[2]*0.0722;
      chosenCard.style.setProperty("--chaos-bg",randomColor);
      chosenCard.style.setProperty("--chaos-ink",luminance > 0.179 ? "#000000" : "#ffffff");
      syncSpotlight();
    }
  </script>
  <script>
    const projectTiles = Array.from(document.querySelectorAll(".card[data-page]"));
    let accessGeneration = 0;

    async function refreshProjectAccess() {
      const generation = ++accessGeneration;
      for (const tile of projectTiles) tile.hidden = true;

      const decisions = await Promise.all(projectTiles.map(async tile => {
        const page = tile.dataset.page;
        try {
          const response = await fetch("https://auth.shauryaswebsites.com/api/page-access/" + encodeURIComponent(page), {
            credentials: "include",
            cache: "no-store"
          });
          if (!response.ok) return false;
          const access = await response.json();
          return access.page === page && access.allowed === true;
        } catch {
          return false;
        }
      }));

      if (generation !== accessGeneration) return;
      projectTiles.forEach((tile, index) => { tile.hidden = !decisions[index]; });
      pickChaoticCard();
    }

    window.addEventListener("shaurya:auth-changed", refreshProjectAccess);
    void refreshProjectAccess();
  </script>

<script defer src="https://feedback.shauryaswebsites.com/widget.js"></script>
<script defer src="https://navigation.shauryaswebsites.com/launcher.js"></script>
<script defer src="https://auth.shauryaswebsites.com/widget.js"></script>
</body>
</html>`;

    if (url.pathname === "/sitemap.xml") {
      // Use the same project destinations and guest-access policy as the homepage.
      const projects = Array.from(html.matchAll(/<a class="card" data-page="([^"]+)"[^>]*href="(https:\/\/[^"]+)"/g));
      const decisions = await Promise.all(projects.filter(([, page]) => page !== "admin").map(async ([, page, href]) => {
        try {
          const response = await fetch("https://auth.shauryaswebsites.com/api/page-access/" + encodeURIComponent(page), { headers: { "Accept": "application/json" } });
          if (!response.ok) return { error: true };
          const access = await response.json();
          if (access.page !== page || typeof access.allowed !== "boolean") return { error: true };
          return { href, allowed: access.allowed };
        } catch { return { error: true }; }
      }));
      if (decisions.some(decision => decision.error)) {
        return new Response("Sitemap temporarily unavailable", { status: 503, headers: { "Retry-After": "300", "Cache-Control": "no-store" } });
      }
      const urls = ["https://www.shauryaswebsites.com/", ...decisions.filter(decision => decision.allowed).map(decision => decision.href)];
      const xml = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
        [...new Set(urls)].map(href => "<url><loc>" + href.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</loc></url>").join("") + "</urlset>";
      return new Response(xml, {
        headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" }
      });
    }

    return new Response(html, {
      headers: {
        "Content-Type": "text/html;charset=UTF-8"
      }
    });
  }
};
