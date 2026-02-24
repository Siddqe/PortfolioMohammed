import { useState, useEffect } from "react";

const OMNITRIX_IMG = "data:image/webp;base64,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";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Exo+2:wght@300;400;500;600;700;800;900&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg:#050f05; --bg2:#071207; --card:#0a1a0a;
    --green:#00e676; --green2:#00c853; --green-glow:#69f0ae; --green-dim:#1b5e20;
    --text:#e8f5e9; --muted:#81c784;
    --border:rgba(0,230,118,0.2); --border-bright:rgba(0,230,118,0.5);
  }
  @keyframes spin-slow  { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes spin-rev   { from{transform:rotate(0deg)} to{transform:rotate(-360deg)} }
  @keyframes float      { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
  @keyframes scanline   { 0%{top:-5%} 100%{top:105%} }
  @keyframes blink      { 0%,100%{opacity:1} 50%{opacity:0.25} }
  @keyframes pulse-ring {
    0%  {box-shadow:0 0 0 0 rgba(0,230,118,0.6)}
    70% {box-shadow:0 0 0 22px rgba(0,230,118,0)}
    100%{box-shadow:0 0 0 0 rgba(0,230,118,0)}
  }
  @keyframes omni-glow {
    0%,100%{filter:drop-shadow(0 0 18px #00e676) drop-shadow(0 0 40px rgba(0,230,118,0.4))}
    50%    {filter:drop-shadow(0 0 40px #00e676) drop-shadow(0 0 80px rgba(0,200,83,0.7)) drop-shadow(0 0 120px rgba(0,200,83,0.3))}
  }
  @keyframes radar-sweep { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes glow-pulse  {
    0%,100%{text-shadow:0 0 10px var(--green),0 0 20px var(--green)}
    50%    {text-shadow:0 0 20px var(--green),0 0 45px var(--green2)}
  }
  @keyframes flicker     { 0%,94%,100%{opacity:1} 95%{opacity:.3} 97%{opacity:1} 98%{opacity:.2} }
  @keyframes status-blink{ 0%,100%{opacity:1} 50%{opacity:.3} }
  @keyframes transform-out {
    0%  {opacity:1;transform:scale(1);filter:brightness(1)}
    40% {opacity:1;transform:scale(1.4);filter:brightness(3)}
    100%{opacity:0;transform:scale(3);filter:brightness(15)}
  }
  @keyframes flash-green {
    0%{opacity:0} 40%{opacity:1} 100%{opacity:0}
  }
  @keyframes portfolio-in {
    0%  {opacity:0;filter:brightness(4) saturate(2)}
    100%{opacity:1;filter:brightness(1) saturate(1)}
  }
  @keyframes slide-up { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }

  html{scroll-behavior:smooth}
  body{background:#000;color:var(--text);font-family:'Exo 2',sans-serif;overflow-x:hidden}
  ::-webkit-scrollbar{width:5px}
  ::-webkit-scrollbar-track{background:#000}
  ::-webkit-scrollbar-thumb{background:var(--green2);border-radius:10px}

  /* ---- FLASH OVERLAY ---- */
  .flash{position:fixed;inset:0;z-index:10000;background:#7fff00;pointer-events:none;opacity:0}
  .flash.go{animation:flash-green 0.6s ease forwards}

  /* ---- INTRO ---- */
  .intro{
    position:fixed;inset:0;z-index:9999;background:#000;
    display:flex;flex-direction:column;align-items:center;justify-content:center;
    overflow:hidden;
  }
  .intro.exit{animation:transform-out 0.85s ease-in forwards;pointer-events:none}
  .intro-hexgrid{
    position:absolute;inset:0;opacity:.05;
    background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100'%3E%3Cpath d='M28 66L0 50V16L28 0l28 16v34L28 66zm0-6l22-13V19L28 6 6 19v28l22 13z' fill='%2300e676'/%3E%3C/svg%3E");
    background-size:56px 100px;
  }
  .intro-glow{
    position:absolute;inset:0;pointer-events:none;
    background:radial-gradient(ellipse 60% 60% at 50% 50%, rgba(0,200,83,.14) 0%, transparent 70%);
  }
  .intro-scanline{
    position:absolute;left:0;right:0;height:2px;pointer-events:none;
    background:linear-gradient(90deg,transparent,rgba(0,230,118,.3),transparent);
    animation:scanline 5s linear infinite;
  }
  .intro-title{
    font-family:'Rajdhani',sans-serif;font-weight:700;
    font-size:clamp(1rem,2.5vw,1.6rem);
    letter-spacing:8px;text-transform:uppercase;
    color:var(--green);margin-bottom:2.5rem;
    animation:slide-up .7s ease both;
  }
  .intro-title span{color:rgba(0,230,118,.35)}

  /* Watch wrapper – rings + image */
  .watch-wrap{
    position:relative;display:flex;align-items:center;justify-content:center;
    cursor:pointer;animation:float 3.5s ease-in-out infinite;user-select:none;
  }
  .watch-wrap:active{animation:none;transform:scale(.92)}

  .ring{position:absolute;border-radius:50%}
  .ring.r3{width:440px;height:440px;border:1px solid rgba(0,230,118,.08);animation:spin-rev 35s linear infinite}
  .ring.r2{width:380px;height:380px;border:1px dashed rgba(0,230,118,.15);animation:spin-slow 22s linear infinite}
  .ring.r1{width:320px;height:320px;border:2px solid rgba(0,230,118,.28);animation:spin-slow 14s linear infinite}
  .ring.r1::before{
    content:'';position:absolute;top:-6px;left:50%;margin-left:-6px;
    width:12px;height:12px;border-radius:50%;
    background:var(--green);box-shadow:0 0 14px var(--green);
  }

  /* Radar sweep */
  .radar{
    position:absolute;width:280px;height:280px;border-radius:50%;overflow:hidden;pointer-events:none;
  }
  .radar::after{
    content:'';position:absolute;top:50%;left:50%;
    width:140px;height:140px;
    background:conic-gradient(from 0deg,transparent 65%,rgba(0,230,118,.18) 100%);
    transform-origin:top left;
    animation:radar-sweep 4s linear infinite;
  }

  /* The actual Omnitrix image */
  .omnitrix-img{
    width:260px;height:260px;border-radius:50%;
    position:relative;z-index:2;
    animation:omni-glow 2.8s ease-in-out infinite;
    transition:transform .15s;
    -webkit-user-drag:none;
  }
  .watch-wrap:hover .omnitrix-img{transform:scale(1.05)}
  .watch-wrap:active .omnitrix-img{transform:scale(.92)}

  /* Click prompt */
  .click-hint{
    margin-top:2.8rem;display:flex;flex-direction:column;align-items:center;gap:.5rem;
    animation:slide-up .8s ease .4s both;
  }
  .click-text{
    font-family:'Rajdhani',sans-serif;font-size:.8rem;font-weight:700;
    letter-spacing:4px;text-transform:uppercase;color:var(--green);
    animation:blink 1.4s ease-in-out infinite;
  }
  .click-arrow{font-size:1.4rem;animation:blink 1.4s ease-in-out infinite .3s}

  /* ---- PORTFOLIO ---- */
  .pf{opacity:0;pointer-events:none}
  .pf.show{opacity:1;pointer-events:all;animation:portfolio-in .9s ease forwards}

  nav{
    position:fixed;top:0;left:0;right:0;z-index:200;
    height:64px;display:flex;align-items:center;justify-content:space-between;
    padding:0 3.5rem;
    background:rgba(0,0,0,.88);backdrop-filter:blur(20px);
    border-bottom:1px solid var(--border);
  }
  .nav-brand{display:flex;align-items:center;gap:.8rem}
  .nav-omni-mini{
    width:32px;height:32px;border-radius:50%;
    animation:pulse-ring 2.5s infinite;
  }
  .nav-logo{
    font-family:'Rajdhani',sans-serif;font-weight:700;font-size:1.2rem;
    color:var(--green);letter-spacing:2px;text-transform:uppercase;
    animation:flicker 9s infinite;
  }
  .nav-links{display:flex;gap:2.2rem}
  .nav-links a{
    color:var(--muted);text-decoration:none;font-family:'Rajdhani',sans-serif;
    font-size:.82rem;font-weight:600;letter-spacing:2px;text-transform:uppercase;
    position:relative;transition:color .2s;
  }
  .nav-links a::after{
    content:'';position:absolute;bottom:-4px;left:0;right:0;height:2px;
    background:var(--green);transform:scaleX(0);transform-origin:left;transition:transform .25s;
  }
  .nav-links a:hover{color:var(--green-glow)}
  .nav-links a:hover::after{transform:scaleX(1)}

  /* HERO */
  .hero{
    min-height:100vh;padding:8rem 4rem 4rem;
    display:grid;grid-template-columns:1fr 420px;align-items:center;gap:2rem;
    position:relative;overflow:hidden;background:var(--bg);
  }
  .hero-hexgrid{
    position:absolute;inset:0;opacity:.06;pointer-events:none;
    background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100'%3E%3Cpath d='M28 66L0 50V16L28 0l28 16v34L28 66zm0-6l22-13V19L28 6 6 19v28l22 13z' fill='%2300e676'/%3E%3C/svg%3E");
    background-size:56px 100px;
  }
  .hero-glow{
    position:absolute;inset:0;pointer-events:none;
    background:radial-gradient(ellipse 55% 60% at 80% 55%,rgba(0,200,83,.13) 0%,transparent 70%),
               radial-gradient(ellipse 35% 30% at 15% 80%,rgba(0,230,118,.07) 0%,transparent 60%);
  }
  .hero-scanline{
    position:absolute;left:0;right:0;height:2px;pointer-events:none;
    background:linear-gradient(90deg,transparent,rgba(0,230,118,.25),transparent);
    animation:scanline 7s linear infinite;
  }
  .hero-content{position:relative;z-index:2}
  .hero-badge{
    display:inline-flex;align-items:center;gap:.5rem;
    background:rgba(0,230,118,.08);border:1px solid var(--border-bright);
    color:var(--green);font-family:'Rajdhani',sans-serif;
    font-size:.72rem;font-weight:700;letter-spacing:3px;text-transform:uppercase;
    padding:.4rem 1rem;border-radius:4px;margin-bottom:1.5rem;
  }
  .hero-badge::before{content:'▶';font-size:.55rem}
  .hero-name{
    font-family:'Rajdhani',sans-serif;font-weight:1000;
    font-size:clamp(2.8rem,5vw,4.5rem);
    line-height:1.0;letter-spacing:2px;text-transform:uppercase;
    color:var(--text);margin-bottom:.5rem;
  }
  .hero-name .green{color:var(--green);animation:glow-pulse 3s ease-in-out infinite}
  .hero-sub{
    font-family:'Rajdhani',sans-serif;font-size:1rem;letter-spacing:4px;
    text-transform:uppercase;color:var(--green-dim);font-weight:600;
    border-left:3px solid var(--green);padding-left:.9rem;margin-bottom:1.8rem;
  }
  .hero-desc{font-size:1rem;color:var(--muted);line-height:1.85;max-width:500px;margin-bottom:2.4rem}
  .hero-btns{display:flex;gap:1rem;flex-wrap:wrap}

  /* Hero watch */
  .hw-wrap{
    position:relative;z-index:2;
    display:flex;align-items:center;justify-content:center;
    animation:float 4s ease-in-out infinite;
  }
  .hw-r1{position:absolute;width:310px;height:310px;border-radius:50%;border:2px dashed rgba(0,230,118,.3);animation:spin-slow 14s linear infinite}
  .hw-r1::before{content:'';position:absolute;top:-5px;left:50%;margin-left:-5px;width:10px;height:10px;border-radius:50%;background:var(--green);box-shadow:0 0 10px var(--green)}
  .hw-r2{position:absolute;width:340px;height:340px;border-radius:50%;border:1px solid rgba(0,230,118,.12);animation:spin-rev 22s linear infinite}
  .hw-img{width:255px;height:255px;border-radius:50%;animation:omni-glow 3s ease-in-out infinite;position:relative;z-index:2}

  /* Buttons */
  .btn-omni{
    padding:.85rem 2.1rem;background:var(--green);color:#000;
    font-family:'Rajdhani',sans-serif;font-size:.95rem;font-weight:700;
    letter-spacing:1.5px;text-transform:uppercase;border:none;
    border-radius:6px;text-decoration:none;display:inline-block;
    box-shadow:0 0 22px rgba(0,230,118,.45);cursor:pointer;
    transition:background .2s,transform .2s,box-shadow .2s;
  }
  .btn-omni:hover{background:var(--green-glow);transform:translateY(-2px);box-shadow:0 0 38px rgba(0,230,118,.7)}
  .btn-ghost{
    padding:.85rem 2.1rem;border:2px solid var(--border-bright);
    background:transparent;color:var(--green);
    font-family:'Rajdhani',sans-serif;font-size:.95rem;font-weight:700;
    letter-spacing:1.5px;text-transform:uppercase;
    border-radius:6px;text-decoration:none;display:inline-block;cursor:pointer;
    transition:border-color .2s,background .2s,transform .2s;
  }
  .btn-ghost:hover{border-color:var(--green);background:rgba(0,230,118,.07);transform:translateY(-2px)}

  /* SECTIONS */
  section{padding:6rem 4rem;position:relative}
  .alt{background:var(--bg2)}
  .sec-tag{
    font-family:'Rajdhani',sans-serif;font-size:.72rem;font-weight:700;
    letter-spacing:3px;text-transform:uppercase;color:var(--green);
    margin-bottom:.5rem;display:block;
  }
  .sec-tag::before{content:'// ';opacity:.5}
  .sec-title{
    font-family:'Rajdhani',sans-serif;font-weight:700;
    font-size:clamp(1.9rem,3.5vw,2.7rem);
    text-transform:uppercase;letter-spacing:2px;color:var(--text);margin-bottom:2.8rem;
  }
  .sec-title .g{color:var(--green)}
  .bcard{background:var(--card);border:1px solid var(--border);border-radius:8px;padding:2rem;position:relative}
  .bcard::before{content:'';position:absolute;top:-1px;left:-1px;width:18px;height:18px;border-top:3px solid var(--green);border-left:3px solid var(--green);border-radius:8px 0 0 0}
  .bcard::after {content:'';position:absolute;bottom:-1px;right:-1px;width:18px;height:18px;border-bottom:3px solid var(--green);border-right:3px solid var(--green);border-radius:0 0 8px 0}

  /* About */
  .about-grid{display:grid;grid-template-columns:1.3fr .7fr;gap:2.5rem;align-items:start}
  .about-text{font-size:.97rem;color:var(--muted);line-height:1.9}
  .about-text .g{color:var(--green);font-weight:600}
  .stats-grid{display:grid;grid-template-columns:1fr 1fr;gap:.9rem}
  .stat{background:rgba(0,230,118,.05);border:1px solid var(--border);border-radius:8px;padding:1.3rem;text-align:center;transition:border-color .2s}
  .stat:hover{border-color:var(--border-bright)}
  .stat-n{font-family:'Rajdhani',sans-serif;font-size:2.2rem;font-weight:700;color:var(--green);text-shadow:0 0 14px rgba(0,230,118,.4)}
  .stat-l{font-size:.75rem;color:var(--muted);letter-spacing:1px;margin-top:.2rem}

  /* Skills */
  .skills-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(185px,1fr));gap:1.2rem}
  .skill{background:var(--card);border:1px solid var(--border);border-radius:8px;padding:1.8rem 1.4rem;text-align:center;position:relative;overflow:hidden;transition:border-color .25s,transform .25s,box-shadow .25s}
  .skill::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:var(--green);transform:scaleX(0);transform-origin:left;transition:transform .3s}
  .skill:hover{border-color:var(--border-bright);transform:translateY(-5px);box-shadow:0 12px 30px rgba(0,230,118,.1)}
  .skill:hover::before{transform:scaleX(1)}
  .s-icon{font-size:2.2rem;margin-bottom:.9rem}
  .s-name{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:1.05rem;color:var(--text);letter-spacing:1px;text-transform:uppercase;margin-bottom:.3rem}
  .s-cat{font-size:.73rem;color:var(--green);letter-spacing:1.5px;text-transform:uppercase}

  /* Projects */
  .proj-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:1.5rem}
  .proj{background:var(--card);border:1px solid var(--border);border-radius:8px;padding:1.8rem;position:relative;overflow:hidden;transition:border-color .25s,transform .25s}
  .proj:hover{border-color:var(--border-bright);transform:translateY(-5px)}
  .proj-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem}
  .proj-tag{font-family:'Rajdhani',sans-serif;font-size:.68rem;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--green);background:rgba(0,230,118,.1);border:1px solid var(--border-bright);padding:.22rem .7rem;border-radius:4px}
  .proj-live{display:flex;align-items:center;gap:.4rem;font-family:'Rajdhani',sans-serif;font-size:.72rem;color:var(--green);letter-spacing:1px}
  .live-dot{width:7px;height:7px;border-radius:50%;background:var(--green);animation:status-blink 1.5s ease-in-out infinite;box-shadow:0 0 6px var(--green)}
  .proj-name{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:1.3rem;color:var(--text);text-transform:uppercase;letter-spacing:1px;margin-bottom:.7rem}
  .proj-desc{font-size:.93rem;color:var(--muted);line-height:1.75;margin-bottom:1.4rem}
  .proj-stack{display:flex;flex-wrap:wrap;gap:.5rem}
  .pill{background:rgba(0,230,118,.07);border:1px solid var(--border);color:var(--muted);font-size:.75rem;font-family:'Rajdhani',sans-serif;font-weight:600;letter-spacing:.5px;text-transform:uppercase;padding:.2rem .65rem;border-radius:4px}

  /* Education */
  .edu-list{max-width:620px}
  .edu-item{display:flex;gap:1.5rem;margin-bottom:2.5rem;position:relative}
  .edu-item::before{content:'';position:absolute;left:19px;top:42px;bottom:-2.5rem;width:2px;background:linear-gradient(to bottom,var(--green2),transparent)}
  .edu-item:last-child::before{display:none}
  .edu-dot{flex-shrink:0;width:40px;height:40px;border-radius:50%;background:rgba(0,230,118,.1);border:2px solid var(--green);display:flex;align-items:center;justify-content:center;font-size:1.1rem;box-shadow:0 0 16px rgba(0,230,118,.3)}
  .edu-yr{font-family:'Rajdhani',sans-serif;font-size:.7rem;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:var(--green);margin-bottom:.35rem}
  .edu-deg{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:1.15rem;color:var(--text);text-transform:uppercase;letter-spacing:.5px;margin-bottom:.25rem}
  .edu-sch{font-size:.9rem;color:var(--muted)}

  /* Contact */
  .contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:3rem}
  .contact-links{display:flex;flex-direction:column;gap:1rem}
  .clink{display:flex;align-items:center;gap:1.2rem;text-decoration:none;color:var(--text);background:var(--card);border:1px solid var(--border);border-radius:8px;padding:1.2rem 1.5rem;position:relative;overflow:hidden;transition:border-color .2s,transform .2s,box-shadow .2s}
  .clink::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--green);transform:scaleY(0);transform-origin:bottom;transition:transform .25s}
  .clink:hover{border-color:var(--border-bright);transform:translateX(6px);box-shadow:-5px 0 22px rgba(0,230,118,.12)}
  .clink:hover::before{transform:scaleY(1)}
  .clink-icon{font-size:1.5rem}
  .clink-label{font-family:'Rajdhani',sans-serif;font-size:.7rem;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--green)}
  .clink-val{font-size:.93rem;color:var(--text);margin-top:.15rem}
  .cform{display:flex;flex-direction:column;gap:1rem}
  .frow{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
  .fi{background:var(--card);border:1px solid var(--border);border-radius:6px;padding:.85rem 1.1rem;color:var(--text);font-family:'Exo 2',sans-serif;font-size:.92rem;outline:none;transition:border-color .2s,box-shadow .2s}
  .fi:focus{border-color:var(--green);box-shadow:0 0 14px rgba(0,230,118,.15)}
  .fi::placeholder{color:#2e5e2e}
  textarea.fi{resize:vertical;min-height:120px}

  footer{text-align:center;padding:2.5rem;border-top:1px solid var(--border);background:#000}
  footer p{font-family:'Rajdhani',sans-serif;font-size:.9rem;color:var(--muted);letter-spacing:1px}
  footer .gn{color:var(--green)}

  @media(max-width:768px){
    nav{padding:0 1.5rem}
    .nav-links{display:none}
    section{padding:4rem 1.5rem}
    .hero{padding:7rem 1.5rem 3rem;grid-template-columns:1fr}
    .hw-wrap{display:none}
    .about-grid,.contact-grid{grid-template-columns:1fr;gap:2rem}
    .frow{grid-template-columns:1fr}
    .ring.r3{width:300px;height:300px}
    .ring.r2{width:260px;height:260px}
    .ring.r1{width:220px;height:220px}
    .omnitrix-img{width:190px;height:190px}
    .radar{width:200px;height:200px}
    .radar::after{width:100px;height:100px}
  }
`;

const skills = [
  {icon:(
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="3.5" fill="#61DAFB"/>
        <ellipse cx="20" cy="20" rx="18" ry="7" stroke="#61DAFB" strokeWidth="1.8" fill="none"/>
        <ellipse cx="20" cy="20" rx="18" ry="7" stroke="#61DAFB" strokeWidth="1.8" fill="none" transform="rotate(60 20 20)"/>
        <ellipse cx="20" cy="20" rx="18" ry="7" stroke="#61DAFB" strokeWidth="1.8" fill="none" transform="rotate(120 20 20)"/>
      </svg>
      ),name:"React JS",cat:"Frontend"},
  {icon:(<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text x="4" y="26" fontFamily="'Courier New', monospace" fontSize="22" fontWeight="700" fill="#c9c9c9" letterSpacing="-2">ex</text>
        <path d="M28 14 L36 20 L28 26" stroke="#c9c9c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <path d="M4 32 H36" stroke="#555" strokeWidth="1" strokeDasharray="2 2"/>
      </svg>),name:"Express JS",cat:"Backend"},
  {icon:(<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 4 C20 4 12 14 12 22 C12 28.627 15.582 33.5 20 35 C24.418 33.5 28 28.627 28 22 C28 14 20 4 20 4Z" fill="#4DB33D"/>
        <path d="M20 4 C20 4 22 14 22 22 C22 28.627 21.2 33.5 20 35 L20 4Z" fill="#3FA02C"/>
        <rect x="19" y="34" width="2" height="5" rx="1" fill="#4DB33D"/>
      </svg>),name:"MongoDB",cat:"Database"},
  {icon:(<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="10" width="32" height="20" rx="3" fill="#0078D4" opacity="0.15"/>
        <rect x="4" y="10" width="32" height="20" rx="3" stroke="#0078D4" strokeWidth="1.8"/>
        <path d="M4 16 H36" stroke="#0078D4" strokeWidth="1.5"/>
        <circle cx="10" cy="13" r="1.5" fill="#0078D4"/>
        <circle cx="15" cy="13" r="1.5" fill="#0078D4"/>
        <circle cx="20" cy="13" r="1.5" fill="#0078D4" opacity="0.4"/>
        <path d="M10 23 H20 M10 27 H16" stroke="#0078D4" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M27 20 L31 24 L27 28" stroke="#0078D4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>),name:"BC 365 AL",cat:"Enterprise"},
  {icon:(    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* HTML badge */}
        <path d="M5 6 L7.5 34 L20 37.5 L32.5 34 L35 6 Z" fill="#E44D26" opacity="0.15"/>
        <path d="M5 6 L7.5 34 L20 37.5 L32.5 34 L35 6 Z" stroke="#E44D26" strokeWidth="1.5" fill="none"/>
        <text x="9" y="25" fontFamily="monospace" fontSize="9" fontWeight="700" fill="#E44D26">HTML</text>
        <text x="9" y="33" fontFamily="monospace" fontSize="7" fontWeight="700" fill="#264DE4">CSS</text>
        <circle cx="28" cy="28" r="6" fill="#264DE4" opacity="0.9"/>
        <text x="25" y="31.5" fontFamily="monospace" fontSize="7" fontWeight="900" fill="white">#</text>
      </svg>),name:"HTML & CSS",cat:"Frontend"},
{icon:(     <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="32" height="32" rx="4" fill="#F7DF1E" opacity="0.15"/>
        <rect x="4" y="4" width="32" height="32" rx="4" stroke="#F7DF1E" strokeWidth="1.8"/>
        <text x="9" y="30" fontFamily="'Georgia', serif" fontSize="20" fontWeight="900" fill="#F7DF1E">JS</text>
        <circle cx="30" cy="12" r="3" fill="#F7DF1E" opacity="0.6"/>
      </svg>),name:"JavaScript",cat:"Language"},
];

const projects = [{
  tag: "Web App",
  name: "Company Finance Website",
  desc: "Developed a full-featured finance management platform for a company — enabling real-time financial tracking, comprehensive reporting, and streamlined business operations.",
  stack: ["React", "Express.js", "MongoDB"],
  link: "https://ems-frontend-delta-five.vercel.app/login", // ← add this
}];

const education = [
  {icon:"⚡",year:"Completed 2022",deg:"Diploma in Electrical & Electronics Engg.",school:"XYZ College of Engineering"},
  {icon:"💻",year:"Completed 2025",deg:"B.E. Computer Science Engineering",school:"ABC College of Engineering"},
];

export default function Portfolio() {
  const [phase, setPhase] = useState("intro");
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = css;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);

  const activate = () => {
    if (phase !== "intro") return;
    setFlash(true);
    setPhase("exiting");
    setTimeout(() => { setFlash(false); setPhase("portfolio"); window.scrollTo(0,0); }, 900);
  };

  const go = id => document.getElementById(id)?.scrollIntoView({behavior:"smooth"});

  return (
    <>
      <div className={`flash ${flash ? "go" : ""}`} />

      {/* INTRO */}
      {phase !== "portfolio" && (
        <div className={`intro ${phase === "exiting" ? "exit" : ""}`}>
          <div className="intro-hexgrid" />
          <div className="intro-glow" />
          <div className="intro-scanline" />
          <div className="intro-title"><span>[ </span>OMNITRIX<span> ]</span></div>

          <div className="watch-wrap" onClick={activate}>
            <div className="ring r3" />
            <div className="ring r2" />
            <div className="ring r1" />
            <div className="radar" />
            <img className="omnitrix-img" src={OMNITRIX_IMG} alt="Omnitrix" draggable="false" />
          </div>

          <div className="click-hint">
            <div className="click-text">Click to Activate</div>
          </div>
        </div>
      )}

      {/* PORTFOLIO */}
      <div className={`pf ${phase === "portfolio" ? "show" : ""}`}>
        <nav>
          <div className="nav-brand">
            <img className="nav-omni-mini" src={OMNITRIX_IMG} alt="omnitrix" />
            <span className="nav-logo">Abubakkar</span>
          </div>
          <div className="nav-links">
            {["about","skills","projects","education","contact"].map(s=>(
              <a key={s} href={`#${s}`} onClick={e=>{e.preventDefault();go(s)}}>{s}</a>
            ))}
          </div>
        </nav>

        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-hexgrid"/><div className="hero-glow"/><div className="hero-scanline"/>
          <div className="hero-content">
            <div className="hero-badge">Full Stack Developer · AL Developer</div>
            <h1 className="hero-name">Mohammed<br/><span className="green">Abubakkar</span><br/>Siddque</h1>
            <div className="hero-sub">// Chennai, Chrompet · India</div>
            <p className="hero-desc">Like Ben 10's Omnitrix unlocks alien power — I unlock solutions through code. Building modern web apps with React &amp; Express, and enterprise systems with Business Central 365 AL.</p>
            <div className="hero-btns">
              <a className="btn-omni" href="#contact" onClick={e=>{e.preventDefault();go("contact")}}>▶ Get In Touch</a>
              <a className="btn-ghost" href="#projects" onClick={e=>{e.preventDefault();go("projects")}}>View Projects</a>
            </div>
          </div>
          <div className="hw-wrap">
            <div className="hw-r1"/><div className="hw-r2"/>
            <img className="hw-img" src={OMNITRIX_IMG} alt="omnitrix" />
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="alt">
          <span className="sec-tag">Who I Am</span>
          <h2 className="sec-title">About <span className="g">Me</span></h2>
          <div className="about-grid">
            <div className="bcard">
              <p className="about-text">
                Hey! I'm <span className="g">Mohammed Abubakkar Siddque</span> — a developer from <span className="g">Chennai, Chrompet</span>. I went from Electrical Engineering circuits to building full-stack apps — just like Ben Tennyson transformed from a normal kid to a hero with the Omnitrix.<br/><br/>
                I craft dynamic frontends with <span className="g">React JS</span>, robust APIs with <span className="g">Express.js &amp; MongoDB</span>, and enterprise ERP solutions using <span className="g">Microsoft Business Central 365 AL</span>.<br/><br/>
                Every project is a new transformation. Every challenge, a new alien form to master.
              </p>
            </div>
            <div className="stats-grid">
              {[["2+","Years Coding"],["1+","Projects Shipped"],["6+","Tech Skills"],["2","Degrees Earned"]].map(([n,l])=>(
                <div key={l} className="stat"><div className="stat-n">{n}</div><div className="stat-l">{l}</div></div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <span className="sec-tag">Alien Arsenal</span>
          <h2 className="sec-title">My <span className="g">Skills</span></h2>
          <div className="skills-grid">
            {skills.map(s=>(
              <div key={s.name} className="skill">
                <div className="s-icon">{s.icon}</div>
                <div className="s-name">{s.name}</div>
                <div className="s-cat">{s.cat}</div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="alt">
          <span className="sec-tag">Missions Completed</span>
          <h2 className="sec-title">My <span className="g">Projects</span></h2>
          <a href="https://ems-frontend-delta-five.vercel.app/login" target="_blank" rel="noopener noreferrer" style={{textDecoration:"none"}}>
          <div className="proj-grid">
            {projects.map(p=>(
              <div key={p.name} 
                className="proj">
                <div className="proj-top">
                  <span className="proj-tag">{p.tag}</span>
                  <span className="proj-live"><span className="live-dot"/> Live</span>
                </div>
                <div className="proj-name">{p.name}</div>
                <div className="proj-desc">{p.desc}</div>
                <div className="proj-stack">{p.stack.map(t=><span key={t} className="pill">{t}</span>)}</div>
              </div>
            ))}
          </div>
          </a>
        </section>

        {/* EDUCATION */}
        <section id="education">
          <span className="sec-tag">Origin Story</span>
          <h2 className="sec-title">My <span className="g">Education</span></h2>
          <div className="edu-list">
            {education.map(e=>(
              <div key={e.year} className="edu-item">
                <div className="edu-dot">{e.icon}</div>
                <div><div className="edu-yr">{e.year}</div><div className="edu-deg">{e.deg}</div><div className="edu-sch">{e.school}</div></div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="alt">
          <span className="sec-tag">Open Channel</span>
          <h2 className="sec-title">Get In <span className="g">Touch</span></h2>
          <div className="contact-grid">
            <div className="contact-links">
              {[
                {icon:"📧",label:"Email",val:"your@email.com",href:"mailto:your@email.com"},
                {icon:"💼",label:"LinkedIn",val:"linkedin.com/in/yourprofile",href:"https://linkedin.com/in/yourprofile"},
                {icon:"🐙",label:"GitHub",val:"github.com/yourgithub",href:"https://github.com/yourgithub"},
                {icon:"📍",label:"Location",val:"Chennai, Chrompet, India",href:null},
              ].map(c=>c.href
                ?<a key={c.label} className="clink" href={c.href} target={c.href.startsWith("http")?"_blank":undefined} rel="noreferrer">
                   <span className="clink-icon">{c.icon}</span>
                   <div><div className="clink-label">{c.label}</div><div className="clink-val">{c.val}</div></div>
                 </a>
                :<div key={c.label} className="clink" style={{cursor:"default"}}>
                   <span className="clink-icon">{c.icon}</span>
                   <div><div className="clink-label">{c.label}</div><div className="clink-val">{c.val}</div></div>
                 </div>
              )}
            </div>
            <div className="cform">
              <div className="frow">
                <input className="fi" type="text" placeholder="Your Name"/>
                <input className="fi" type="email" placeholder="Your Email"/>
              </div>
              <input className="fi" type="text" placeholder="Subject"/>
              <textarea className="fi" placeholder="Your Message..."/>
              <button className="btn-omni" style={{alignSelf:"flex-start"}}>▶ Send Message</button>
            </div>
          </div>
        </section>

        <footer>
          <p>Built with by <span className="gn">Mohammed Abubakkar Siddque</span> · Chennai · Going Hero! ⬡</p>
        </footer>
      </div>
    </>
  );
}
