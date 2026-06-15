/* ─── DESIGN TOKENS ─────────────────────────────────────────── */
export const C = {
  gold:      "#B89A5E",
  goldLight: "#D4B87A",
  white:     "#FFFFFF",
  offwhite:  "#F9F6F2",
  charcoal:  "#1A1A1A",
  mid:       "#555555",
  light:     "#E8E2D9",
};

/* ─── GLOBAL CSS STRING ─────────────────────────────────────── */
export const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Jost:wght@300;400;500;600&display=swap');

*, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
html { scroll-behavior: smooth; }
body { font-family:'Jost',sans-serif; background:${C.offwhite}; color:${C.charcoal}; }

/* ── NAV ── */
.kk-nav {
  position: fixed; top:0; left:0; right:0; z-index:200;
  display: flex; align-items:center; justify-content:space-between;
  padding: 22px 56px;
  background: rgba(0,0,0,0.18);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  border-bottom: 1px solid rgba(255,255,255,0.12);
  transition: background 0.4s, padding 0.4s;
}
.kk-nav.scrolled {
  background: rgba(20,15,10,0.95);
  padding: 16px 56px;
}
.kk-logo {
  font-family:'Cormorant Garamond',serif;
  font-size:28px; font-weight:600; letter-spacing:4px;
  text-transform:uppercase; color:${C.white}; cursor:pointer;
}
.kk-logo span { color:${C.gold}; }
.kk-links { display:flex; gap:32px; align-items:center; }
.kk-link {
  color:rgba(255,255,255,0.85); font-size:12px; font-weight:500;
  letter-spacing:2px; text-transform:uppercase; cursor:pointer;
  transition:color 0.2s; border:none; background:none; font-family:'Jost',sans-serif;
}
.kk-link:hover { color:${C.gold}; }
.kk-reserve {
  background: transparent;
  border: 1px solid ${C.gold};
  color: ${C.gold};
  padding: 9px 24px;
  font-size:11px; font-weight:600; letter-spacing:2px; text-transform:uppercase;
  cursor:pointer; font-family:'Jost',sans-serif; transition: all 0.25s;
}
.kk-reserve:hover { background:${C.gold}; color:${C.charcoal}; }

/* ── HERO ── */
.kk-hero {
  height: 100vh; min-height:600px;
  position:relative; display:flex; align-items:center; justify-content:center;
  overflow:hidden;
}
.kk-hero-img {
  position:absolute; inset:0;
  background-size:cover; background-position:center;
  transform:scale(1.04);
  transition: transform 8s ease-out;
}
.kk-hero-img.loaded { transform:scale(1); }
.kk-hero-overlay {
  position:absolute; inset:0;
  background: linear-gradient(
    to bottom,
    rgba(0,0,0,0.38) 0%,
    rgba(0,0,0,0.22) 50%,
    rgba(0,0,0,0.60) 100%
  );
}
.kk-hero-content {
  position:relative; text-align:center; padding:0 24px; max-width:780px;
}
.kk-hero-eyebrow {
  color:${C.gold}; font-size:11px; letter-spacing:5px; text-transform:uppercase;
  font-weight:500; margin-bottom:20px; display:block;
}
.kk-hero-title {
  font-family:'Cormorant Garamond',serif;
  font-size:clamp(54px,9vw,104px); font-weight:300; color:${C.white};
  line-height:1.0; margin-bottom:22px; letter-spacing:2px;
}
.kk-hero-title em { font-style:italic; color:${C.goldLight}; }
.kk-hero-sub {
  color:rgba(255,255,255,0.72); font-size:15px; font-weight:300;
  line-height:1.8; max-width:440px; margin:0 auto 40px;
}
.kk-hero-btns { display:flex; gap:14px; justify-content:center; flex-wrap:wrap; }
.kk-btn-gold {
  background:${C.gold}; color:${C.charcoal};
  padding:14px 38px; font-size:11px; font-weight:700;
  letter-spacing:2.5px; text-transform:uppercase;
  border:none; cursor:pointer; font-family:'Jost',sans-serif;
  transition:all 0.22s;
}
.kk-btn-gold:hover { background:${C.goldLight}; transform:translateY(-1px); }
.kk-btn-ghost {
  background:transparent; color:${C.white};
  padding:14px 38px; font-size:11px; font-weight:500;
  letter-spacing:2px; text-transform:uppercase;
  border:1px solid rgba(255,255,255,0.45); cursor:pointer;
  font-family:'Jost',sans-serif; transition:all 0.22s;
}
.kk-btn-ghost:hover { border-color:${C.gold}; color:${C.gold}; }

/* scroll cue */
.kk-scroll-cue {
  position:absolute; bottom:36px; left:50%; transform:translateX(-50%);
  display:flex; flex-direction:column; align-items:center; gap:8px;
  color:rgba(255,255,255,0.45); font-size:9px; letter-spacing:3px; text-transform:uppercase;
}
.kk-scroll-line {
  width:1px; height:44px;
  background:linear-gradient(to bottom, transparent, ${C.gold});
  animation:kkPulse 2s ease-in-out infinite;
}
@keyframes kkPulse { 0%,100%{opacity:0.25} 50%{opacity:1} }

/* ── INTRO STRIP ── */
.kk-intro {
  background:${C.charcoal}; padding:52px 56px;
  display:flex; align-items:center; justify-content:space-between; gap:40px;
}
.kk-intro-text {
  font-family:'Cormorant Garamond',serif;
  font-size:clamp(20px,2.2vw,28px); color:${C.white};
  font-weight:300; font-style:italic; line-height:1.5; max-width:520px;
}
.kk-intro-line { width:1px; height:60px; background:${C.gold}; flex-shrink:0; }
.kk-intro-stats { display:flex; gap:48px; }
.kk-stat-num {
  font-family:'Cormorant Garamond',serif; font-size:38px; color:${C.gold}; font-weight:600;
}
.kk-stat-lbl { font-size:10px; letter-spacing:2px; text-transform:uppercase; color:rgba(255,255,255,0.45); margin-top:2px; }

/* ── SECTION SHARED ── */
.kk-sec { padding:96px 56px; }
.kk-sec-eye { color:${C.gold}; font-size:10px; letter-spacing:4px; text-transform:uppercase; font-weight:600; margin-bottom:12px; }
.kk-sec-title {
  font-family:'Cormorant Garamond',serif;
  font-size:clamp(34px,4vw,54px); color:${C.charcoal}; font-weight:300; line-height:1.1;
}

.kk-rule { width:40px; height:2px; background:${C.gold}; margin:20px 0 32px; }
.kk-sec-desc { color:${C.mid}; font-size:20px; line-height:1.8; font-weight:300; max-width:500px; }

/* ── SERVICES ── */
.kk-services-bg { background:${C.offwhite}; }
.kk-services-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:15px; margin-top:52px; background:${C.light}; }
.kk-svc-card { background:${C.white}; overflow:hidden; position:relative; cursor:pointer; }
.kk-svc-img {
  height:240px; background-size:cover; background-position:center;
  transition:transform 0.5s ease;
}
.kk-svc-card:hover .kk-svc-img { transform:scale(1.05); }
.kk-svc-body { padding:28px 28px 32px; }
.kk-svc-icon { font-size:22px; margin-bottom:12px; }
.kk-svc-name { font-family:'Cormorant Garamond',serif; font-size:22px; color:${C.charcoal}; margin-bottom:8px; }
.kk-svc-desc { font-size:13px; color:${C.mid}; line-height:1.7; }
.kk-svc-tag {
  display:inline-block; margin-top:14px;
  font-size:9px; font-weight:700; letter-spacing:2px; text-transform:uppercase;
  color:${C.gold}; border-bottom:1px solid ${C.gold}; padding-bottom:2px;
}

/* ── ROOMS ── */
.kk-rooms-bg { background:${C.charcoal}; }
.kk-rooms-bg .kk-sec-title { color:${C.white}; }
.kk-rooms-bg .kk-sec-eye { color:${C.gold}; }
.kk-rooms-bg .kk-sec-desc { color:rgba(255,255,255,0.5); }
.kk-rooms-grid { display:grid; grid-template-columns:1fr 1fr; gap:2px; margin-top:52px; background:rgba(255,255,255,0.06); }
.kk-room-card { background:${C.charcoal}; overflow:hidden; cursor:pointer; transition:opacity 0.2s; }
.kk-room-card:hover { opacity:0.92; }
.kk-room-card.featured { grid-column:span 2; display:grid; grid-template-columns:1.1fr 1fr; }
.kk-room-img {
  height:260px; background-size:cover; background-position:center; position:relative;
  transition:transform 0.5s ease; overflow:hidden;
}
.kk-room-card.featured .kk-room-img { height:100%; min-height:320px; }
.kk-room-card:hover .kk-room-img { transform:scale(1.03); }
.kk-room-tag {
  position:absolute; top:18px; left:18px;
  background:${C.gold}; color:${C.charcoal};
  font-size:9px; font-weight:700; letter-spacing:2px; text-transform:uppercase;
  padding:4px 12px;
}
.kk-room-body { padding:30px; display:flex; flex-direction:column; justify-content:center; }
.kk-room-name { font-family:'Cormorant Garamond',serif; font-size:24px; color:${C.white}; margin-bottom:8px; }
.kk-room-detail { font-size:12px; color:rgba(255,255,255,0.4); margin-bottom:16px; line-height:1.6; }
.kk-room-price { font-size:28px; font-weight:300; color:${C.gold}; font-family:'Cormorant Garamond',serif; }
.kk-room-price sup { font-size:14px; vertical-align:super; }
.kk-room-price sub { font-size:11px; color:rgba(255,255,255,0.35); font-family:'Jost',sans-serif; }
.kk-room-btn {
  margin-top:20px; display:inline-block;
  background:transparent; border:1px solid rgba(255,255,255,0.2);
  color:rgba(255,255,255,0.7); padding:10px 24px;
  font-size:10px; font-weight:600; letter-spacing:2px; text-transform:uppercase;
  cursor:pointer; font-family:'Jost',sans-serif; transition:all 0.2s; width:fit-content;
}
.kk-room-btn:hover { border-color:${C.gold}; color:${C.gold}; }

/* ── TESTIMONIAL ── */
.kk-testimonial {
  background: linear-gradient(135deg, #1a1108 0%, #2a1f0e 100%);
  padding:96px 56px; text-align:center;
}
.kk-testi-mark {
  font-family:'Cormorant Garamond',serif; font-size:72px;
  color:${C.gold}; line-height:0.6; display:block; margin-bottom:32px; opacity:0.6;
}
.kk-testi-quote {
  font-family:'Cormorant Garamond',serif; font-size:clamp(20px,2.8vw,32px);
  color:${C.white}; font-weight:300; font-style:italic;
  line-height:1.55; max-width:700px; margin:0 auto 32px;
}
.kk-testi-stars { color:${C.gold}; font-size:16px; letter-spacing:5px; margin-bottom:20px; }
.kk-testi-author { color:rgba(255,255,255,0.4); font-size:11px; letter-spacing:3px; text-transform:uppercase; }

/* ── BOOKING STRIP ── */
.kk-book-strip {
  background:${C.gold}; padding:60px 56px;
  display:flex; align-items:center; justify-content:space-between; gap:32px;
  flex-wrap:wrap;
}
.kk-book-strip-text h3 {
  font-family:'Cormorant Garamond',serif; font-size:36px; color:${C.charcoal}; font-weight:600;
}
.kk-book-strip-text p { font-size:14px; color:rgba(26,26,26,0.65); margin-top:6px; font-weight:300; }
.kk-book-strip-form { display:flex; gap:2px; flex-wrap:wrap; }
.kk-strip-input {
  padding:14px 18px; border:none; background:rgba(0,0,0,0.12);
  font-size:13px; font-family:'Jost',sans-serif; color:${C.charcoal};
  outline:none; min-width:160px;
}
.kk-strip-input::placeholder { color:rgba(26,26,26,0.5); }
.kk-strip-btn {
  background:${C.charcoal}; color:${C.white};
  padding:14px 32px; font-size:11px; font-weight:700;
  letter-spacing:2px; text-transform:uppercase;
  border:none; cursor:pointer; font-family:'Jost',sans-serif;
  transition:background 0.2s; white-space:nowrap;
}
.kk-strip-btn:hover { background:#333; }

/* ── FOOTER ── */
.kk-footer { background:#0e0e0e; padding:64px 56px 28px; }
.kk-footer-grid { display:grid; grid-template-columns:1.6fr 1fr 1fr; gap:60px; margin-bottom:52px; }
.kk-f-logo { font-family:'Cormorant Garamond',serif; font-size:26px; color:${C.gold}; letter-spacing:3px; text-transform:uppercase; margin-bottom:16px; }
.kk-f-desc { color:rgba(255,255,255,0.35); font-size:13px; line-height:1.9; max-width:260px; }
.kk-f-head { color:${C.white}; font-size:10px; letter-spacing:3px; text-transform:uppercase; font-weight:600; margin-bottom:18px; }
.kk-f-link { display:block; color:rgba(255,255,255,0.35); font-size:13px; margin-bottom:10px; cursor:pointer; transition:color 0.2s; }
.kk-f-link:hover { color:${C.gold}; }
.kk-footer-bar { border-top:1px solid rgba(255,255,255,0.07); padding-top:22px; display:flex; justify-content:space-between; color:rgba(255,255,255,0.22); font-size:11px; }

/* ── BOOKING PAGE ── */
.kk-bp-hero {
  height:38vh; min-height:280px;
  background-size:cover; background-position:center;
  position:relative; display:flex; align-items:flex-end; padding:48px 56px;
}
.kk-bp-hero::after { content:''; position:absolute; inset:0; background:rgba(0,0,0,0.58); }
.kk-bp-hero-text { position:relative; z-index:1; }
.kk-bp-hero-eye { color:${C.gold}; font-size:10px; letter-spacing:4px; text-transform:uppercase; margin-bottom:10px; font-weight:600; }
.kk-bp-hero-title { font-family:'Cormorant Garamond',serif; font-size:clamp(36px,5vw,60px); color:${C.white}; font-weight:300; }

.kk-bp-layout { display:grid; grid-template-columns:1fr 360px; }
.kk-bp-main { padding:60px 56px; background:${C.white}; }
.kk-bp-side { padding:52px 36px; background:${C.offwhite}; border-left:1px solid ${C.light}; }

.kk-step { margin-bottom:52px; }
.kk-step-title {
  font-family:'Cormorant Garamond',serif; font-size:24px; color:${C.charcoal};
  padding-bottom:16px; border-bottom:1px solid ${C.light}; margin-bottom:28px;
}
.kk-frow { display:grid; grid-template-columns:1fr 1fr; gap:20px; }
.kk-fg { margin-bottom:24px; }
.kk-label { display:block; font-size:9px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:${C.charcoal}; margin-bottom:9px; }
.kk-input {
  width:100%; padding:13px 15px; border:1.5px solid ${C.light};
  background:${C.white}; font-size:14px; font-family:'Jost',sans-serif;
  color:${C.charcoal}; outline:none; transition:border-color 0.2s; border-radius:0;
  -webkit-appearance:none;
}
.kk-input:focus { border-color:${C.gold}; }

.kk-room-opt {
  border:1.5px solid ${C.light}; padding:20px 20px 20px 20px;
  margin-bottom:10px; cursor:pointer; transition:all 0.2s; position:relative;
  display:grid; grid-template-columns:70px 1fr; gap:16px; align-items:center;
}
.kk-room-opt:hover { border-color:${C.gold}; }
.kk-room-opt.sel { border-color:${C.charcoal}; background:${C.offwhite}; }
.kk-room-opt.sel::after { content:'✓'; position:absolute; top:18px; right:18px; color:${C.gold}; font-size:17px; font-weight:700; }
.kk-room-opt-thumb { width:70px; height:70px; background-size:cover; background-position:center; flex-shrink:0; }
.kk-room-opt-name { font-family:'Cormorant Garamond',serif; font-size:18px; color:${C.charcoal}; margin-bottom:2px; }
.kk-room-opt-info { font-size:11px; color:${C.mid}; margin-bottom:6px; }
.kk-room-opt-price { font-size:17px; font-weight:600; color:${C.charcoal}; }
.kk-room-opt-price span { font-size:11px; color:${C.mid}; font-weight:400; }

.kk-submit {
  width:100%; background:${C.charcoal}; color:${C.white};
  padding:18px; font-size:12px; font-weight:700; letter-spacing:2.5px;
  text-transform:uppercase; border:none; cursor:pointer;
  font-family:'Jost',sans-serif; transition:all 0.22s;
}
.kk-submit:hover { background:#2a2a2a; }

/* sidebar */
.kk-side-card { background:${C.white}; padding:26px; margin-bottom:18px; border:1px solid ${C.light}; }
.kk-side-card-title { font-family:'Cormorant Garamond',serif; font-size:17px; color:${C.charcoal}; margin-bottom:16px; }
.kk-side-row { display:flex; justify-content:space-between; font-size:13px; color:${C.mid}; margin-bottom:9px; }
.kk-side-total { display:flex; justify-content:space-between; font-size:15px; font-weight:600; color:${C.charcoal}; padding-top:14px; border-top:1px solid ${C.light}; }
.kk-perk { display:flex; align-items:flex-start; gap:9px; font-size:12px; color:${C.mid}; margin-bottom:9px; line-height:1.5; }
.kk-perk-dot { width:5px; height:5px; background:${C.gold}; flex-shrink:0; margin-top:6px; }

/* success overlay */
.kk-success {
  position:fixed; inset:0; background:rgba(14,14,14,0.97); z-index:999;
  display:flex; flex-direction:column; align-items:center; justify-content:center;
  text-align:center; padding:40px;
}
.kk-success-icon { font-size:56px; margin-bottom:24px; }
.kk-success-title { font-family:'Cormorant Garamond',serif; font-size:44px; color:${C.white}; margin-bottom:12px; font-weight:300; }
.kk-success-sub { color:rgba(255,255,255,0.5); font-size:15px; line-height:1.8; margin-bottom:10px; }
.kk-success-ref { color:${C.gold}; font-size:12px; letter-spacing:3px; margin:20px 0 36px; }
`;