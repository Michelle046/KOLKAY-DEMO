import { useState, useEffect } from "react";
import { C, CSS } from "./styles.js";

/* ─── IMAGES ─────────────────────────────────────────────────── */
const HERO_IMG  = "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1800&q=80";
const ROOM1_IMG = "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=900&q=80";
const ROOM2_IMG = "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=900&q=80";
const ROOM3_IMG = "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900&q=80";
const SVC1_IMG  = "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80";
const SVC2_IMG  = "https://images.unsplash.com/photo-1741522509438-a120c0bb5e88?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c3BhJTIwbWFzc2FnZXxlbnwwfHwwfHx8MA%3D%3D";
const SVC3_IMG  = "https://images.unsplash.com/photo-1562778612-e1e0cda9915c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGhvdGVsJTIwcG9vbHxlbnwwfHwwfHx8MA%3D%3D";

/* ─── DATA ───────────────────────────────────────────────────── */
const ROOMS_DATA = [
  { id:1, name:"Deluxe Room",     desc:"Queen bed · City view · 32 m²",  price:185, img:ROOM2_IMG, tag:"Popular"    },
  { id:2, name:"Executive Suite", desc:"King bed · Lounge · 56 m²",      price:320, img:ROOM3_IMG, tag:"Best Value" },
  { id:3, name:"Grand Penthouse", desc:"King bed · Panoramic · 110 m²",  price:590, img:ROOM1_IMG, tag:"Luxury", featured:true },
];

/* ─── NAV ────────────────────────────────────────────────────── */
function Nav({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`kk-nav${scrolled ? " scrolled" : ""}`}>
      <div className="kk-logo" onClick={() => setPage("home")}>
        Kol<span>k</span>ay
      </div>
      <div className="kk-links">
        <button className="kk-link" onClick={() => setPage("home")}>Home</button>
        <button className="kk-link">About</button>
        <button className="kk-link">Services</button>
        <button className="kk-link">Rooms</button>
        <button className="kk-link">Contact</button>
        <button className="kk-reserve" onClick={() => setPage("booking")}>Reserve</button>
      </div>
    </nav>
  );
}

/* ─── HOME PAGE ───────────────────────────────────────────────*/
function HomePage({ setPage }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  useEffect(() => {
    const img = new Image();
    img.src = HERO_IMG;
    img.onload = () => setImgLoaded(true);
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="kk-hero">
        <div
          className={`kk-hero-img${imgLoaded ? " loaded" : ""}`}
          style={{ backgroundImage: `url('${HERO_IMG}')` }}
        />
        <div className="kk-hero-overlay" />
        <div className="kk-hero-content">
          <span className="kk-hero-eyebrow">Welcome to Kolkay Hotel</span>
          <h1 className="kk-hero-title">
            Stay in <em>Pure</em><br />Comfort
          </h1>
          <p className="kk-hero-sub">
            A sanctuary of elegant rooms, curated service, and moments worth remembering — right in the heart of the city.
          </p>
          <div className="kk-hero-btns">
            <button className="kk-btn-gold" onClick={() => setPage("booking")}>Book Your Stay</button>
            <button className="kk-btn-ghost">Explore Rooms</button>
          </div>
        </div>
        <div className="kk-scroll-cue">
          <div className="kk-scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* INTRO STRIP */}
      <div className="kk-intro">
        <p className="kk-intro-text">"A place where every detail is attended to, and every guest feels at home."</p>
        <div className="kk-intro-line" />
        <div className="kk-intro-stats">
          {[["120+","Rooms"],["15","Years"],["4.9★","Rating"]].map(([n,l]) => (
            <div key={l}>
              <div className="kk-stat-num">{n}</div>
              <div className="kk-stat-lbl">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <section className="kk-sec kk-services-bg">
        <div className="kk-sec-eye">What We Offer</div>
        <h2 className="kk-sec-title">Our <em>Services</em></h2>
        <div className="kk-rule" />
        <p className="kk-sec-desc">From fine dining to a full wellness spa — every experience at Kalkay is designed to exceed expectation.</p>
        <div className="kk-services-grid">
          {[
            { img:SVC1_IMG,  name:"Fine Dining",    desc:"Savour chef-curated menus in our signature restaurant, celebrating local flavours with world-class technique.", tag:"Restaurant & Bar"  },
            { img:SVC2_IMG,  name:"Spa & Wellness", desc:"Restore your body and mind with our full-service spa, thermal pools, and personalised treatment packages.",    tag:"Wellness Centre"  },
            { img:SVC3_IMG,  name:"Pool & Leisure", desc:"Unwind at our rooftop pool with panoramic city views — open from sunrise to sunset, exclusively for guests.",  tag:"Rooftop Pool"     },
          ].map(s => (
            <div className="kk-svc-card" key={s.name}>
              <div className="kk-svc-img" style={{ backgroundImage:`url('${s.img}')` }} />
              <div className="kk-svc-body">
                <div className="kk-svc-icon">{s.icon}</div>
                <div className="kk-svc-name">{s.name}</div>
                <div className="kk-svc-desc">{s.desc}</div>
                <span className="kk-svc-tag">{s.tag} →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ROOMS */}
      <section className="kk-sec kk-rooms-bg">
        <div className="kk-sec-eye">Accommodations</div>
        <h2 className="kk-sec-title" style={{ color:"#fff" }}>Rooms & <em>Suites</em></h2>
        <div className="kk-rule" />
        <p className="kk-sec-desc">Each room is designed as a private retreat — generous space, warm light, and everything you need close at hand.</p>
        <div className="kk-rooms-grid">
          {/* Featured card */}
          {ROOMS_DATA.filter(r => r.featured).map(r => (
            <div className="kk-room-card featured" key={r.id}>
              <div style={{ overflow:"hidden" }}>
                <div className="kk-room-img" style={{ backgroundImage:`url('${r.img}')`, height:"100%", minHeight:320 }}>
                  <div className="kk-room-tag">{r.tag}</div>
                </div>
              </div>
              <div className="kk-room-body">
                <div className="kk-room-name">{r.name}</div>
                <div className="kk-room-detail">{r.desc}</div>
                <div className="kk-room-price"><sup>$</sup>{r.price}<sub> / night</sub></div>
                <button className="kk-room-btn" onClick={() => setPage("booking")}>Reserve Now</button>
              </div>
            </div>
          ))}
          {/* Regular cards */}
          {ROOMS_DATA.filter(r => !r.featured).map(r => (
            <div className="kk-room-card" key={r.id}>
              <div style={{ overflow:"hidden" }}>
                <div className="kk-room-img" style={{ backgroundImage:`url('${r.img}')` }}>
                  <div className="kk-room-tag">{r.tag}</div>
                </div>
              </div>
              <div className="kk-room-body">
                <div className="kk-room-name">{r.name}</div>
                <div className="kk-room-detail">{r.desc}</div>
                <div className="kk-room-price"><sup>$</sup>{r.price}<sub> / night</sub></div>
                <button className="kk-room-btn" onClick={() => setPage("booking")}>Reserve Now</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="kk-testimonial">
        <span className="kk-testi-mark">"</span>
        <p className="kk-testi-quote">Kolkay exceeded every expectation. The room was immaculate, the staff unforgettable, and the breakfast alone is worth the trip.</p>
        <div className="kk-testi-stars">★★★★★</div>
        <p className="kk-testi-author">Amara T. · Verified Guest</p>
      </section>

      {/* BOOKING STRIP */}
      <div className="kk-book-strip">
        <div className="kk-book-strip-text">
          <h3>Ready to arrive?</h3>
          <p>Secure your room in under two minutes.</p>
        </div>
        <div className="kk-book-strip-form">
          <input type="date" className="kk-strip-input" defaultValue="2026-06-20" />
          <input type="date" className="kk-strip-input" defaultValue="2026-06-23" />
          <select className="kk-strip-input">
            <option>1 Guest</option><option>2 Guests</option><option>3 Guests</option>
          </select>
          <button className="kk-strip-btn" onClick={() => setPage("booking")}>Check Availability</button>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="kk-footer">
        <div className="kk-footer-grid">
          <div>
            <div className="kk-f-logo">Kolkay</div>
            <p className="kk-f-desc">A premium hotel experience in the heart of the city. Comfort, elegance, and service — all in one address.</p>
          </div>
          <div>
            <div className="kk-f-head">Explore</div>
            {["Rooms & Suites","Dining","Spa","Events","Gallery"].map(l => <span key={l} className="kk-f-link">{l}</span>)}
          </div>
          <div>
            <div className="kk-f-head">Contact</div>
            <span className="kk-f-link">+1 (800) 525-2900</span>
            <span className="kk-f-link">hello@kalkayhotel.com</span>
            <span className="kk-f-link">14 Grand Avenue, Suite 1<br />New York, NY 10001</span>
          </div>
        </div>
        <div className="kk-footer-bar">
          <span>© 2026 Kolkay Hotel. All rights reserved.</span>
          <span>Privacy · Terms</span>
        </div>
      </footer>
    </>
  );
}

/* ─── BOOKING PAGE ───────────────────────────────────────────── */
function BookingPage({ setPage }) {
  const [selRoom,  setSelRoom]  = useState(1);
  const [checkin,  setCheckin]  = useState("2026-06-20");
  const [checkout, setCheckout] = useState("2026-06-23");
  const [guests,   setGuests]   = useState("2");
  const [form,     setForm]     = useState({ first:"", last:"", email:"", phone:"", notes:"" });
  const [success,  setSuccess]  = useState(false);

  const nights = Math.max(1, Math.round((new Date(checkout) - new Date(checkin)) / 86400000) || 1);
  const room   = ROOMS_DATA.find(r => r.id === selRoom);
  const sub    = room.price * nights;
  const tax    = Math.round(sub * 0.12);

  const submit = () => {
    if (!form.first || !form.email) { alert("Please enter your name and email."); return; }
    setSuccess(true);
  };

  return (
    <>
      {success && (
        <div className="kk-success">
          <div className="kk-success-icon">🎉</div>
          <h2 className="kk-success-title">Booking Confirmed!</h2>
          <p className="kk-success-sub">
            Thank you, {form.first}. We look forward to welcoming you.<br />
            A confirmation has been sent to {form.email}.
          </p>
          <div className="kk-success-ref">Ref: KLK-{Math.floor(`Math.random`()*90000+10000)}</div>
          <button className="kk-btn-gold" onClick={() => { setSuccess(false); setPage("home"); }}>Back to Home</button>
        </div>
      )}

      <div className="kk-bp-hero" style={{ backgroundImage:`url('${ROOM1_IMG}')` }}>
        <div className="kk-bp-hero-text">
          <div className="kk-bp-hero-eye">Reservations</div>
          <h1 className="kk-bp-hero-title">Book Your <em>Room</em></h1>
        </div>
      </div>

      <div className="kk-bp-layout">
        {/* MAIN FORM */}
        <div className="kk-bp-main">

          {/* Step 1: Dates */}
          <div className="kk-step">
            <div className="kk-step-title">1. Your Dates</div>
            <div className="kk-frow">
              <div className="kk-fg">
                <label className="kk-label">Check In</label>
                <input type="date" className="kk-input" value={checkin} onChange={e => setCheckin(e.target.value)} />
              </div>
              <div className="kk-fg">
                <label className="kk-label">Check Out</label>
                <input type="date" className="kk-input" value={checkout} onChange={e => setCheckout(e.target.value)} />
              </div>
            </div>
            <div className="kk-frow">
              <div className="kk-fg">
                <label className="kk-label">Guests</label>
                <select className="kk-input" value={guests} onChange={e => setGuests(e.target.value)}>
                  <option>1 Guest</option><option>2 Guests</option><option>3 Guests</option><option>4 Guests</option>
                </select>
              </div>
              <div className="kk-fg" style={{ display:"flex", alignItems:"flex-end" }}>
                <div style={{ background:C.offwhite, padding:"13px 16px", width:"100%", textAlign:"center", border:`1px solid ${C.light}` }}>
                  <div style={{ fontSize:9, letterSpacing:3, color:C.mid, textTransform:"uppercase", marginBottom:4 }}>Duration</div>
                  <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:24, color:C.charcoal, fontWeight:600 }}>{nights} Night{nights!==1?"s":""}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2: Room Selection */}
          <div className="kk-step">
            <div className="kk-step-title">2. Choose a Room</div>
            {ROOMS_DATA.map(r => (
              <div key={r.id} className={`kk-room-opt${selRoom===r.id?" sel":""}`} onClick={() => setSelRoom(r.id)}>
                <div className="kk-room-opt-thumb" style={{ backgroundImage:`url('${r.img}')` }} />
                <div>
                  <div className="kk-room-opt-name">{r.name}</div>
                  <div className="kk-room-opt-info">{r.desc}</div>
                  <div className="kk-room-opt-price">${r.price} <span>/ night</span></div>
                </div>
              </div>
            ))}
          </div>

          {/* Step 3: Guest Details */}
          <div className="kk-step">
            <div className="kk-step-title">3. Your Details</div>
            <div className="kk-frow">
              <div className="kk-fg">
                <label className="kk-label">First Name</label>
                <input className="kk-input" placeholder="James" value={form.first} onChange={e => setForm({...form,first:e.target.value})} />
              </div>
              <div className="kk-fg">
                <label className="kk-label">Last Name</label>
                <input className="kk-input" placeholder="Osei" value={form.last} onChange={e => setForm({...form,last:e.target.value})} />
              </div>
            </div>
            <div className="kk-frow">
              <div className="kk-fg">
                <label className="kk-label">Email</label>
                <input type="email" className="kk-input" placeholder="james@email.com" value={form.email} onChange={e => setForm({...form,email:e.target.value})} />
              </div>
              <div className="kk-fg">
                <label className="kk-label">Phone</label>
                <input type="tel" className="kk-input" placeholder="+1 555 000 0000" value={form.phone} onChange={e => setForm({...form,phone:e.target.value})} />
              </div>
            </div>
            <div className="kk-fg">
              <label className="kk-label">Special Requests</label>
              <textarea className="kk-input" rows={4} placeholder="Late check-in, dietary needs, celebration setup..." value={form.notes} onChange={e => setForm({...form,notes:e.target.value})} style={{ resize:"vertical" }} />
            </div>
          </div>

          <button className="kk-submit" onClick={submit}>Complete Reservation</button>
        </div>

        {/* SIDEBAR */}
        <div className="kk-bp-side">
          <div className="kk-side-card">
            <div className="kk-side-card-title">Booking Summary</div>
            <div className="kk-side-row"><span>{room.name}</span><span style={{ fontSize:11, color:C.mid }}>{room.tag}</span></div>
            <div className="kk-side-row"><span>{nights} night{nights!==1?"s":""} × ${room.price}</span><span>${sub}</span></div>
            <div className="kk-side-row"><span>Taxes & fees</span><span>${tax}</span></div>
            <div className="kk-side-total"><span>Total</span><span style={{ color:C.gold }}>${sub+tax}</span></div>
          </div>
          <div className="kk-side-card">
            <div className="kk-side-card-title">Included</div>
            {["Daily breakfast for 2","Free Wi-Fi","Access to pool & spa","Welcome drink on arrival","Nightly turndown service"].map(p => (
              <div className="kk-perk" key={p}><div className="kk-perk-dot" />{p}</div>
            ))}
          </div>
          <div style={{ background:C.charcoal, padding:22, textAlign:"center" }}>
            <div style={{ color:C.gold, fontSize:9, letterSpacing:3, textTransform:"uppercase", marginBottom:8 }}>Need Help?</div>
            <div style={{ color:C.white, fontFamily:"Cormorant Garamond,serif", fontSize:17, marginBottom:6 }}>Call our Concierge</div>
            <div style={{ color:"rgba(255,255,255,0.45)", fontSize:13 }}>+1 (800) 525-2900</div>
            <div style={{ color:"rgba(255,255,255,0.3)", fontSize:11, marginTop:4 }}>Available 24 / 7</div>
          </div>
        </div>
      </div>

      <div style={{ background:"#0e0e0e", padding:"22px 56px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <span style={{ color:C.gold, cursor:"pointer", fontSize:13, letterSpacing:1 }} onClick={() => setPage("home")}>← Back to Home</span>
        <span style={{ color:"rgba(255,255,255,0.25)", fontSize:11 }}>© 2026 Kalkay Hotel</span>
      </div>
    </>
  );
}

/* ─── APP ROOT ───────────────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState("home");
  useEffect(() => { window.scrollTo(0, 0); }, [page]);

  return (
    <>
      <style>{CSS}</style>
      <Nav page={page} setPage={setPage} />
      {page === "home"
        ? <HomePage setPage={setPage} />
        : <BookingPage setPage={setPage} />
      }
    </>
  );
}