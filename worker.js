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
    .hero { position:relative; z-index:3; }
    .hero-top { display:flex; align-items:center; justify-content:space-between; gap:10px; min-height:76px; }
    .spotlight-slot { flex:0 0 76px; height:76px; display:flex; align-items:center; justify-content:center; margin-right:clamp(0px,8vw,112px); }
    .spotlight-toggle { position:relative; display:grid; place-items:center; width:76px; height:76px; padding:0; border:0; border-radius:10px; background:transparent; cursor:pointer; touch-action:manipulation; -webkit-tap-highlight-color:transparent; }
    .spotlight-toggle:disabled { opacity:.45; cursor:default; }
    .spotlight-toggle:focus-visible { outline:2px solid #ffd76a; outline-offset:3px; }
    .spotlight-head { position:relative; display:block; width:50px; height:70px; transform-origin:50% 13%; transform:rotate(var(--lamp-angle,0deg)); filter:drop-shadow(0 3px 3px #0009); pointer-events:none; }
    .spotlight-head img { width:100%; height:100%; display:block; object-fit:contain; filter:brightness(.86); transition:filter .2s; }
    .spotlight-toggle:not(:disabled):hover img { filter:brightness(1.2); }
    .spotlight-head::after { content:""; position:absolute; top:79%; left:50%; width:58%; height:14%; transform:translateX(-50%); border-radius:50%; background:radial-gradient(ellipse,#fffef2 0%,#fff3c2 32%,#ffc56a 72%,#ffb74200 100%); box-shadow:0 0 12px 3px #ffe3aecc; filter:blur(.6px); opacity:0; transition:opacity .2s; }
    .spotlight-toggle[aria-pressed="true"] { position:fixed; top:8px; right:clamp(16px,10.5vw,155px); z-index:5; }
    .spotlight-toggle[aria-pressed="true"] .spotlight-head img { filter:brightness(1.18) drop-shadow(0 2px 4px #ffcb6655); }
    .spotlight-toggle[aria-pressed="true"] .spotlight-head::after { opacity:1; }
    .spotlight-beam { position:fixed; inset:0; width:100%; height:100%; overflow:hidden; pointer-events:none; z-index:2; }
    .spotlight-beam[hidden] { display:none; }
    .projects { position:relative; }
    footer { position:relative; z-index:1; }
    body.spotlight-on .card:not(.chaotic) { filter:brightness(.43) saturate(.68); }
    body.spotlight-on .card:not(.chaotic):hover,body.spotlight-on .card:not(.chaotic):focus-visible { filter:none; }
    body.spotlight-on .card.chaotic:not([hidden]) { z-index:4; border-color:#fff1c8; box-shadow:0 0 0 1px #ffe6aa,0 0 22px 3px #ffe1a56b,0 0 65px 10px #f7b95330; }
    /* Hidden prism mode: unlocked by the hundredth lamp click. */
    body.spotlight-prism #spotlight-gradient stop:nth-child(1) { stop-color:#d8faff; }
    body.spotlight-prism #spotlight-gradient stop:nth-child(2) { stop-color:#50d9ff; stop-opacity:.42; }
    body.spotlight-prism #spotlight-gradient stop:nth-child(3) { stop-color:#a78bfa; stop-opacity:.28; }
    body.spotlight-prism #spotlight-gradient stop:nth-child(4) { stop-color:#c084fc; stop-opacity:.08; }
    body.spotlight-prism .spotlight-toggle[aria-pressed="true"] .spotlight-head img { filter:brightness(1.25) hue-rotate(165deg) drop-shadow(0 2px 5px #58dcff88); }
    body.spotlight-prism .spotlight-head::after { background:radial-gradient(ellipse,#effdff 0%,#b4f1ff 32%,#8b8dff 72%,#8b8dff00 100%); box-shadow:0 0 15px 4px #7bdcffcc; }
    body.spotlight-prism.spotlight-on .card.chaotic:not([hidden]) { border-color:#cdf6ff; box-shadow:0 0 0 1px #92e7ff,0 0 24px 4px #67d9ff9c,0 0 65px 12px #a78bfa65; }
    .spotlight-status { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; border:0; }
    @media(max-width:480px) { .hero-top { min-height:58px; } .spotlight-slot { height:58px; flex-basis:58px; margin-right:0; } .spotlight-toggle { width:58px; height:58px; } .spotlight-head { width:38px; height:53px; } .spotlight-toggle[aria-pressed="true"] { right:16px; } }
    @media(prefers-reduced-motion:reduce) { .spotlight-head img,.spotlight-head::after { transition:none; } }
    @media(forced-colors:active) { .spotlight-toggle { border:1px solid ButtonText; } body.spotlight-on .card:not(.chaotic) { filter:none; } body.spotlight-on .card.chaotic:not([hidden]) { outline:3px solid Highlight; outline-offset:3px; } .spotlight-beam { display:none; } }
    .subtitle { color:var(--muted); font-size:14px; line-height:1.6; max-width:760px; margin:0; }
    .site-description { margin-top:8px; }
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
    @media(max-width:620px) { .page { width:calc(100% - 32px); padding-top:64px; } .projects { grid-template-columns:1fr; } .card { min-height:170px; } footer { align-items:flex-start; flex-direction:column; } }
    @media(prefers-reduced-motion:reduce) { .card { transition:none; } .card:hover { transform:none; } }
  </style>
</head>

<body>
  <main class="page">

    <svg class="spotlight-beam" id="spotlight-beam" aria-hidden="true" focusable="false" hidden>
      <defs>
        <linearGradient id="spotlight-gradient" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff2ca" stop-opacity=".6"/><stop offset=".27" stop-color="#ffe3aa" stop-opacity=".23"/><stop offset=".82" stop-color="#ffdba0" stop-opacity=".14"/><stop offset="1" stop-color="#ffdca0" stop-opacity=".04"/></linearGradient>
        <filter id="spotlight-haze" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="12"/></filter>
        <filter id="spotlight-edge" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.2"/></filter>
      </defs>
      <polygon id="spotlight-cone" fill="url(#spotlight-gradient)" filter="url(#spotlight-haze)"/>
      <polygon id="spotlight-core" fill="url(#spotlight-gradient)" filter="url(#spotlight-edge)" opacity=".38"/>
    </svg>

    <header class="hero">
      <div class="hero-top">
        <div class="eyebrow">✦ a bit of this, and a bit of that...</div>
        <div class="spotlight-slot">
          <button class="spotlight-toggle" id="spotlight-toggle" type="button" aria-pressed="false" aria-label="Spotlight the Chaotic Pick" title="Spotlight the Chaotic Pick" disabled>
            <span class="spotlight-head" aria-hidden="true"><img src="data:image/webp;base64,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" alt="" width="157" height="220" draggable="false"></span>
          </button>
        </div>
        <span class="spotlight-status" id="spotlight-status" role="status"></span>
      </div>

      <h1 class="hero-title">Shaurya's <span class="wordmark"><span class="websites">Websites</span><svg class="brand-spark" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" focusable="false"><path d="M13 2C14.6 9.3 17.7 12.4 25 14C17.7 15.6 14.6 18.7 13 26C11.4 18.7 8.3 15.6 1 14C8.3 12.4 11.4 9.3 13 2Z"/><path opacity=".86" d="M26 19C26.8 22.6 28.4 24.2 32 25C28.4 25.8 26.8 27.4 26 31C25.2 27.4 23.6 25.8 20 25C23.6 24.2 25.2 22.6 26 19Z"/></svg></span></h1>

      <p class="subtitle">
        Build an empire, lead your soccer team to championship glory, or try something unexpected. Your move...
      </p>
      <p class="subtitle site-description">Explore free online strategy games, election simulators, soccer management games and interactive puzzles. Play directly in your browser.</p>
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
          Explore political redistricting in an interactive gerrymandering simulator.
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
          Play a US presidential election simulator and build your campaign to win the White House.
        </p>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>

      <a class="card" data-page="soccer-sim" hidden
         href="https://soccersim.shauryaswebsites.com/">
        <div class="chaos-label">✨ Chaotic Pick</div>
        <div class="icon-box">⚽</div>
        <h2>League Lab</h2>
        <p>
          Manage a soccer club and compete for the league championship.
        </p>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>

      <a class="card" data-page="army" hidden
         href="https://army.shauryaswebsites.com/">
        <div class="chaos-label">✨ Chaotic Pick</div>
        <div class="icon-box">🛡️</div>
        <h2>Battleground</h2>
        <p>
          Command armies in an interactive medieval and modern military strategy simulator.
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
        <p>Command warships in a tactical naval strategy game.</p>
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
    const spotlightCore = document.getElementById("spotlight-core");
    const spotlightHead = spotlightToggle.querySelector(".spotlight-head");
    const spotlightGradient = document.getElementById("spotlight-gradient");
    const spotlightStatus = document.getElementById("spotlight-status");
    let spotlightOn = false;
    let spotlightClicks = 0;
    let beamFramePending = false;

    function getChaoticPick() {
      return document.querySelector(".card.chaotic:not([hidden])");
    }

    function drawSpotlight() {
      beamFramePending = false;
      const card = getChaoticPick();
      if (!spotlightOn || !card) {
        spotlightBeam.setAttribute("hidden", "");
        spotlightHead.style.setProperty("--lamp-angle", "0deg");
        return;
      }
      const lamp = spotlightToggle.getBoundingClientRect();
      const target = card.getBoundingClientRect();
      const tx = target.left + target.width / 2;
      const ty = target.top + target.height / 2;
      if (target.bottom < 0 || target.top > window.innerHeight || ty < lamp.top) {
        spotlightBeam.setAttribute("hidden", "");
        return;
      }
      // Aim the mounted fixture, then originate the beam at the center of its actual lens.
      const headHeight = spotlightHead.offsetHeight;
      const px = lamp.left + lamp.width / 2;
      const py = lamp.top + (lamp.height - headHeight) / 2 + headHeight * .13;
      const angle = Math.max(-78, Math.min(78, Math.atan2(px - tx, ty - py) * 180 / Math.PI));
      const radians = angle * Math.PI / 180;
      spotlightHead.style.setProperty("--lamp-angle", angle + "deg");
      const x = px - Math.sin(radians) * headHeight * .73;
      const y = py + Math.cos(radians) * headHeight * .73;
      const length = Math.hypot(tx - x, ty - y) || 1;
      const nx = -(ty - y) / length;
      const ny = (tx - x) / length;
      const radius = Math.min(target.width * .49, 260);
      function cone(width, spread) {
        return [
          [x + nx * width, y + ny * width],
          [x - nx * width, y - ny * width],
          [tx - nx * spread, ty - ny * spread],
          [tx + nx * spread, ty + ny * spread]
        ].map(point => point.join(",")).join(" ");
      }
      spotlightCone.setAttribute("points", cone(spotlightHead.offsetWidth * .25, radius));
      spotlightCore.setAttribute("points", cone(spotlightHead.offsetWidth * .16, radius * .67));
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

    spotlightToggle.addEventListener("click", () => {
      if (spotlightToggle.disabled) return;
      spotlightClicks++;
      if (spotlightClicks === 100) {
        document.body.classList.add("spotlight-prism");
        // The hundredth click reveals the new color immediately, even if it would normally turn the lamp off.
        setSpotlight(true, true);
        spotlightStatus.textContent = "Secret prism spotlight unlocked!";
        return;
      }
      setSpotlight(!spotlightOn, true);
    });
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
