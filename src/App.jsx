import { useState, useEffect, useRef, useCallback } from "react";

// ─── CONSTANTS ───────────────────────────────────────────────────────────────
const CAT_COLORS = {
  ACTION:   "#FF4500",
  THRILLER: "#A259FF",
  DRAMA:    "#00C9A7",
  "SCI-FI": "#00AEEF",
};

const CAT_BG = {
  ACTION:   "radial-gradient(ellipse at top left, #FF450012 0%, transparent 60%)",
  THRILLER: "radial-gradient(ellipse at top left, #A259FF12 0%, transparent 60%)",
  DRAMA:    "radial-gradient(ellipse at top left, #00C9A712 0%, transparent 60%)",
  "SCI-FI": "radial-gradient(ellipse at top left, #00AEEF12 0%, transparent 60%)",
};

const LOGO_GRADIENT = "linear-gradient(135deg, #FF4500 0%, #A259FF 50%, #00AEEF 100%)";
const CATS = ["ALL", "ACTION", "THRILLER", "DRAMA", "SCI-FI"];

const FILMS = [
  { id:1,  title:"NEON ABYSS",        tag:"ACTION",   rating:8.7, year:2023, duration:"2h 14m", genre:["Sci-Fi","Action"],     cast:"M. Reeves · S. Johansson · K. Urban",    director:"Denis Villeneuve",  desc:"A rogue AI awakens beneath the ocean floor, and one diver must stop it before it rewrites human consciousness.",              img:"https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=600&q=80" },
  { id:2,  title:"PHANTOM FREQ",      tag:"THRILLER", rating:9.1, year:2024, duration:"1h 58m", genre:["Thriller","Mystery"],  cast:"C. Blanchett · O. Ejiofor · A. Driver", director:"David Fincher",     desc:"A radio operator begins receiving transmissions from a station that went silent 40 years ago.",                               img:"https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=600&q=80" },
  { id:3,  title:"COLD MERIDIAN",     tag:"DRAMA",    rating:7.9, year:2023, duration:"2h 31m", genre:["Drama"],               cast:"T. Hanks · Z. Kazan · M. Shannon",      director:"Alfonso Cuaron",    desc:"In a fractured nation, two estranged siblings must cross war-torn borders to bury their father.",                            img:"https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=600&q=80" },
  { id:4,  title:"ECLIPSE PROTOCOL",  tag:"ACTION",   rating:8.3, year:2024, duration:"2h 02m", genre:["Action","Thriller"],   cast:"J. Renner · R. Isaac · Z. Saldana",     director:"Christopher Nolan", desc:"A covert team must disable a satellite weapon before it erases every major city from orbit.",                                 img:"https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&q=80" },
  { id:5,  title:"SALT FLATS",        tag:"DRAMA",    rating:8.8, year:2022, duration:"1h 47m", genre:["Drama","Romance"],     cast:"R. Pike · A. Hammer · H. Jackman",      director:"Greta Gerwig",      desc:"A woman drives across a dying landscape to find the man she abandoned twenty years ago.",                                   img:"https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&q=80" },
  { id:6,  title:"VORTEX",            tag:"SCI-FI",   rating:9.3, year:2024, duration:"2h 22m", genre:["Sci-Fi","Action"],     cast:"A. Vikander · C. Evans · I. Elba",      director:"James Cameron",     desc:"A wormhole tears open above Earth, and the only way to close it is from the other side.",                                   img:"https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600&q=80" },
  { id:7,  title:"INKBLOT",           tag:"THRILLER", rating:7.6, year:2023, duration:"1h 39m", genre:["Thriller"],            cast:"N. Portman · M. Fassbender · T. Hiddleston", director:"David Lynch",   desc:"A forensic psychologist realizes the killer she is profiling is profiling her back.",                                       img:"https://images.unsplash.com/photo-1518655048521-f130df041f66?w=600&q=80" },
  { id:8,  title:"RUST AND RAIN",     tag:"DRAMA",    rating:8.1, year:2022, duration:"2h 08m", genre:["Drama"],               cast:"B. Cumberbatch · C. Mulligan · J. Law",  director:"Mike Leigh",        desc:"A steelworker and a poet fall in love in a town that is slowly disappearing.",                                              img:"https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600&q=80" },
  { id:9,  title:"GHOST LATTICE",     tag:"SCI-FI",   rating:8.9, year:2024, duration:"2h 17m", genre:["Sci-Fi","Mystery"],    cast:"O. Colman · R. Pattinson · T. Thompson", director:"Alex Garland",    desc:"Quantum researchers discover their lab exists in a simulation and it is about to be shut down.",                            img:"https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80" },
  { id:10, title:"BURNING SEASON",    tag:"ACTION",   rating:7.8, year:2023, duration:"1h 55m", genre:["Action"],              cast:"K. Momoa · M. Rodriguez · V. Diesel",   director:"Kathryn Bigelow",   desc:"A wildfire fighter uncovers evidence of arson and the conspiracy goes all the way to the top.",                             img:"https://images.unsplash.com/photo-1498084393753-b411b2d26b34?w=600&q=80" },
  { id:11, title:"HOLLOW HOUR",       tag:"THRILLER", rating:9.0, year:2024, duration:"2h 04m", genre:["Thriller"],            cast:"A. Hathaway · J. Phoenix · B. Larson",  director:"Ari Aster",         desc:"Every night at 3 AM the world stops and something walks through the silence.",                                              img:"https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&q=80" },
  { id:12, title:"DEEP CARTOGRAPHY",  tag:"SCI-FI",   rating:8.4, year:2023, duration:"2h 28m", genre:["Sci-Fi","Drama"],      cast:"L. Neeson · M. Streep · J. Bridges",    director:"Ridley Scott",      desc:"An oceanographer maps the seafloor and finds a civilization that has been watching us.",                                   img:"https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80" },
  { id:13, title:"AMBER AND ASH",     tag:"DRAMA",    rating:7.5, year:2022, duration:"1h 52m", genre:["Drama","Romance"],     cast:"S. Ronan · T. Chalamet · F. McDormand", director:"Luca Guadagnino",   desc:"Two survivors of a wildfire meet in a refugee camp and slowly piece their lives back together.",                           img:"https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=600&q=80" },
  { id:14, title:"STATIC ZERO",       tag:"ACTION",   rating:8.6, year:2024, duration:"2h 11m", genre:["Action","Sci-Fi"],     cast:"R. Reynolds · S. Weaving · H. Berry",   director:"J.J. Abrams",       desc:"An EMP weapon knocks out every grid on Earth and one engineer has 72 hours to restart civilization.",                      img:"https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80" },
  { id:15, title:"MIRRORFALL",        tag:"THRILLER", rating:8.2, year:2023, duration:"1h 46m", genre:["Thriller","Mystery"],  cast:"C. Theron · J. Malkovich · W. Smith",   director:"Darren Aronofsky",  desc:"A detective investigating a suicide realizes every detail points to herself.",                                            img:"https://images.unsplash.com/photo-1509822929464-92b5d9c33b88?w=600&q=80" },
  { id:16, title:"THE LONG FOLD",     tag:"DRAMA",    rating:9.2, year:2024, duration:"2h 35m", genre:["Drama"],               cast:"A. Hopkins · E. Stone · B. Del Toro",   director:"Park Chan-wook",    desc:"A dying origami master spends his final days teaching a street kid the language of paper and patience.",                  img:"https://images.unsplash.com/photo-1533038590840-1cde6e668a91?w=600&q=80" },
  { id:17, title:"SIGNAL BREACH",     tag:"SCI-FI",   rating:8.0, year:2023, duration:"2h 00m", genre:["Sci-Fi","Thriller"],   cast:"D. Craig · N. Kidman · J. Law",         director:"Duncan Jones",      desc:"A decoded alien signal triggers a countdown and nobody knows what happens when it reaches zero.",                          img:"https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=600&q=80" },
  { id:18, title:"IRONCLAD",          tag:"ACTION",   rating:7.7, year:2022, duration:"1h 58m", genre:["Action"],              cast:"L. Neeson · V. Mortensen · C. Bale",    director:"Zack Snyder",       desc:"A retired soldier is pulled back in when a rogue submarine threatens to trigger World War III.",                          img:"https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80" },
];

const GENRE_ORDER = ["ACTION", "THRILLER", "DRAMA", "SCI-FI"];

// ─── STAR RATING ─────────────────────────────────────────────────────────────
function StarRating({ rating, accent }) {
  const filled = Math.round(rating / 2);
  return (
    <div style={{ display:"flex", gap:2, alignItems:"center" }}>
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ fontSize:11, color: i <= filled ? accent : "#2a2a2a", filter: i <= filled ? `drop-shadow(0 0 4px ${accent})` : "none" }}>★</span>
      ))}
      <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:13, color:accent, marginLeft:5, letterSpacing:1 }}>{rating}</span>
    </div>
  );
}

// ─── CUSTOM CURSOR ────────────────────────────────────────────────────────────
function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const mouse = useRef({ x:-100, y:-100 });
  const ringPos = useRef({ x:-100, y:-100 });

  useEffect(() => {
    let raf;
    const lerp = (a, b, t) => a + (b - a) * t;
    const onMove = e => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (dot.current) { dot.current.style.left = e.clientX + "px"; dot.current.style.top = e.clientY + "px"; }
    };
    const loop = () => {
      ringPos.current.x = lerp(ringPos.current.x, mouse.current.x, 0.1);
      ringPos.current.y = lerp(ringPos.current.y, mouse.current.y, 0.1);
      if (ring.current) { ring.current.style.left = ringPos.current.x + "px"; ring.current.style.top = ringPos.current.y + "px"; }
      raf = requestAnimationFrame(loop);
    };
    const onEnter = e => {
      const color = e.currentTarget.dataset.cursorColor || "#fff";
      if (ring.current) { ring.current.style.transform = "translate(-50%,-50%) scale(2.5)"; ring.current.style.borderColor = color; ring.current.style.background = color + "18"; }
      if (dot.current) dot.current.style.opacity = "0";
    };
    const onLeave = () => {
      if (ring.current) { ring.current.style.transform = "translate(-50%,-50%) scale(1)"; ring.current.style.borderColor = "rgba(255,255,255,0.4)"; ring.current.style.background = "transparent"; }
      if (dot.current) dot.current.style.opacity = "1";
    };
    document.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    const attach = () => {
      document.querySelectorAll("[data-cursor]").forEach(el => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
    };
    attach();
    const obs = new MutationObserver(attach);
    obs.observe(document.body, { childList: true, subtree: true });
    return () => { document.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); obs.disconnect(); };
  }, []);

  return (
    <>
      <div ref={dot} style={{ position:"fixed", pointerEvents:"none", zIndex:99999, width:6, height:6, borderRadius:"50%", background:"#fff", transform:"translate(-50%,-50%)", mixBlendMode:"difference", transition:"opacity 0.2s" }} />
      <div ref={ring} style={{ position:"fixed", pointerEvents:"none", zIndex:99998, width:34, height:34, borderRadius:"50%", border:"1.5px solid rgba(255,255,255,0.4)", transform:"translate(-50%,-50%) scale(1)", transition:"transform 0.4s cubic-bezier(.23,1.5,.7,1), border-color 0.25s, background 0.25s", mixBlendMode:"difference" }} />
    </>
  );
}

// ─── FLIP CARD ────────────────────────────────────────────────────────────────
function FlipCard({ film, inList, onToggle, onInfo, delay = 0 }) {
  const [flipped, setFlipped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const accent = CAT_COLORS[film.tag];

  return (
    <div
      data-cursor
      data-cursor-color={accent}
      onMouseEnter={() => { setHovered(true); setFlipped(true); }}
      onMouseLeave={() => { setHovered(false); setFlipped(false); }}
      style={{
        flexShrink: 0,
        width: 220,
        height: 340,
        perspective: "1200px",
        cursor: "none",
        animation: `cardReveal 0.45s ${delay}s both ease`,
        transform: hovered ? "translateY(-10px) scale(1.04)" : "translateY(0) scale(1)",
        transition: "transform 0.35s cubic-bezier(.23,1,.32,1)",
        position: "relative",
        zIndex: hovered ? 20 : 1,
      }}
    >
      <div style={{
        width: "100%", height: "100%",
        position: "relative", transformStyle: "preserve-3d",
        transition: "transform 0.65s cubic-bezier(.23,1,.32,1)",
        transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
      }}>

        {/* ── FRONT ── */}
        <div style={{
          position: "absolute", inset: 0,
          backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden",
          borderRadius: 16, overflow: "hidden",
          boxShadow: hovered
            ? `0 0 0 2.5px ${accent}, 0 28px 70px rgba(0,0,0,0.95), 0 0 60px ${accent}44`
            : `0 8px 28px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)`,
          transition: "box-shadow 0.3s ease",
        }}>
          <img src={film.img} alt={film.title}
            style={{ width:"100%", height:"100%", objectFit:"cover", display:"block", transition:"transform 0.5s ease", transform: hovered ? "scale(1.1)" : "scale(1)" }}
          />
          <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(0,0,0,0.97) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.05) 100%)" }} />
          <div style={{ position:"absolute", inset:0, background:`radial-gradient(ellipse at 50% 110%, ${accent}35 0%, transparent 65%)`, opacity: hovered ? 1 : 0, transition:"opacity 0.3s ease" }} />
          <div style={{ position:"absolute", top:12, left:12, background:accent+"25", border:`1px solid ${accent}99`, color:accent, fontFamily:"'Bebas Neue',sans-serif", fontSize:9, letterSpacing:3, padding:"3px 10px", borderRadius:4 }}>{film.tag}</div>
          <div style={{ position:"absolute", top:12, right:12, background:"rgba(0,0,0,0.75)", backdropFilter:"blur(8px)", borderRadius:6, padding:"4px 9px", fontFamily:"'Bebas Neue',sans-serif", fontSize:13, color:accent, letterSpacing:1 }}>★ {film.rating}</div>
          <div style={{ position:"absolute", bottom:14, left:14, right:14 }}>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:22, letterSpacing:2, color:"#fff", lineHeight:1.1, marginBottom:6 }}>{film.title}</div>
            <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:8 }}>
              <span style={{ color:"#999", fontSize:10, fontFamily:"'Bebas Neue',sans-serif", letterSpacing:1 }}>{film.year}</span>
              <span style={{ color:"#444" }}>·</span>
              <span style={{ color:"#999", fontSize:10, fontFamily:"'Bebas Neue',sans-serif", letterSpacing:1 }}>{film.duration}</span>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:5, color:accent, fontSize:9, fontFamily:"'Bebas Neue',sans-serif", letterSpacing:2.5, opacity: hovered ? 0 : 0.6, transition:"opacity 0.2s" }}>
              <span style={{ fontSize:12, display:"inline-block", animation:"spinHint 3s linear infinite" }}>↻</span>
              HOVER TO FLIP
            </div>
          </div>
          <div style={{ position:"absolute", bottom:0, left:0, right:0, height:2, background:`linear-gradient(to right, ${accent}, transparent)` }} />
        </div>

        {/* ── BACK ── */}
        <div style={{
          position: "absolute", inset: 0,
          backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden",
          transform: "rotateY(180deg)",
          borderRadius: 16, overflow: "hidden",
          background: "#0e0e0e",
          border: `1.5px solid ${accent}66`,
          boxShadow: `inset 0 0 100px ${accent}10, 0 28px 70px rgba(0,0,0,0.95)`,
          display: "flex", flexDirection: "column",
        }}>
          {/* hero strip */}
          <div style={{ position:"relative", height:100, flexShrink:0 }}>
            <img src={film.img} alt={film.title} style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }} />
            <div style={{ position:"absolute", inset:0, background:`linear-gradient(to bottom, rgba(14,14,14,0.15) 0%, rgba(14,14,14,1) 100%)` }} />
            <div style={{ position:"absolute", inset:0, background:`linear-gradient(135deg, ${accent}28 0%, transparent 55%)` }} />
            <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:`linear-gradient(90deg, ${accent}, ${accent}55, transparent)` }} />
            <div style={{ position:"absolute", bottom:9, left:13, right:13 }}>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:18, letterSpacing:2, color:"#fff", lineHeight:1, textShadow:`0 0 20px ${accent}99` }}>{film.title}</div>
            </div>
          </div>

          {/* content */}
          <div style={{ flex:1, padding:"10px 13px 12px", display:"flex", flexDirection:"column", gap:7, overflow:"hidden" }}>
            {/* rating + genres row */}
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:4 }}>
              <StarRating rating={film.rating} accent={accent} />
              <div style={{ display:"flex", gap:4, flexWrap:"wrap" }}>
                {film.genre.map(g => (
                  <span key={g} style={{ fontSize:7, letterSpacing:1.5, color:accent, fontFamily:"'Bebas Neue',sans-serif", border:`1px solid ${accent}44`, borderRadius:3, padding:"2px 5px", background:accent+"0d" }}>{g}</span>
                ))}
              </div>
            </div>

            {/* description */}
            <p style={{ color:"#ccc", fontSize:10.5, lineHeight:1.65, fontFamily:"'DM Serif Display',serif", fontStyle:"italic", margin:0, overflow:"hidden", display:"-webkit-box", WebkitLineClamp:3, WebkitBoxOrient:"vertical" }}>{film.desc}</p>

            {/* meta grid */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:5 }}>
              {[
                { l:"DIRECTOR", v: film.director },
                { l:"RUNTIME",  v: film.duration  },
                { l:"YEAR",     v: film.year       },
                { l:"SCORE",    v: `${film.rating}/10` },
              ].map(({ l, v }) => (
                <div key={l} style={{ background:"rgba(255,255,255,0.03)", borderRadius:6, padding:"5px 7px", border:`1px solid ${accent}18` }}>
                  <div style={{ fontSize:6.5, letterSpacing:2, color:"#444", fontFamily:"'Bebas Neue',sans-serif", marginBottom:2 }}>{l}</div>
                  <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:11, color:"#ddd", lineHeight:1.2 }}>{v}</div>
                </div>
              ))}
            </div>

            {/* cast */}
            <div style={{ background:`${accent}0a`, border:`1px solid ${accent}22`, borderRadius:6, padding:"5px 8px" }}>
              <div style={{ fontSize:6.5, letterSpacing:2, color:"#444", fontFamily:"'Bebas Neue',sans-serif", marginBottom:3 }}>CAST</div>
              <div style={{ fontFamily:"'DM Serif Display',serif", fontStyle:"italic", fontSize:10, color:"#aaa", lineHeight:1.4 }}>{film.cast}</div>
            </div>

            {/* buttons */}
            <div style={{ display:"flex", gap:6, marginTop:"auto" }}>
              <button
                data-cursor data-cursor-color={accent}
                onClick={e => { e.stopPropagation(); onInfo(film); }}
                style={{ flex:1, background:`linear-gradient(135deg, ${accent}, ${accent}bb)`, color:"#000", border:"none", borderRadius:8, padding:"9px 0", fontFamily:"'Bebas Neue',sans-serif", fontSize:11, letterSpacing:3, cursor:"none", fontWeight:900, transition:"filter 0.2s", boxShadow:`0 4px 14px ${accent}55` }}
                onMouseOver={e => e.currentTarget.style.filter = "brightness(1.2)"}
                onMouseOut={e => e.currentTarget.style.filter = "brightness(1)"}
              >▶ PLAY</button>
              <button
                data-cursor data-cursor-color={accent}
                onClick={e => { e.stopPropagation(); onToggle(film); }}
                title={inList ? "Remove from list" : "Add to My List"}
                style={{ width:36, background: inList ? accent+"33" : "rgba(255,255,255,0.05)", border:`1.5px solid ${inList ? accent : "#252525"}`, color: inList ? accent : "#555", borderRadius:8, cursor:"none", fontSize:15, display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.25s" }}
              >{inList ? "✓" : "+"}</button>
              <button
                data-cursor data-cursor-color={accent}
                onClick={e => { e.stopPropagation(); onInfo(film); }}
                style={{ width:36, background:"rgba(255,255,255,0.04)", border:"1.5px solid #252525", color:"#555", borderRadius:8, cursor:"none", fontSize:13, display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.2s" }}
                onMouseOver={e => { e.currentTarget.style.borderColor = accent; e.currentTarget.style.color = accent; }}
                onMouseOut={e => { e.currentTarget.style.borderColor = "#252525"; e.currentTarget.style.color = "#555"; }}
              >ℹ</button>
            </div>
          </div>

          <div style={{ height:2, background:`linear-gradient(270deg, ${accent}, transparent)`, flexShrink:0 }} />
        </div>
      </div>
    </div>
  );
}

// ─── CAROUSEL ROW ─────────────────────────────────────────────────────────────
function CarouselRow({ label, films, myList, onToggle, onInfo, idx }) {
  const trackRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startScroll = useRef(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const accent = CAT_COLORS[label] || "#fff";
  const CARD_W = 234;

  const checkEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 10);
    setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 10);
  }, []);

  useEffect(() => { setTimeout(checkEdges, 100); }, [films]);

  const scroll = dir => trackRef.current?.scrollBy({ left: dir * CARD_W * 2, behavior:"smooth" });

  const drag = {
    start: e => { isDragging.current = true; startX.current = e.pageX; startScroll.current = trackRef.current.scrollLeft; },
    move: e => { if (!isDragging.current) return; trackRef.current.scrollLeft = startScroll.current - (e.pageX - startX.current) * 1.3; },
    end: () => { isDragging.current = false; checkEdges(); },
  };

  return (
    <section style={{
      paddingBottom: 40,
      background: CAT_BG[label] || "transparent",
      borderBottom: "1px solid rgba(255,255,255,0.04)",
      position: "relative",
      animation: `rowSlide 0.55s ${idx * 0.1}s both ease`,
    }}>
      {/* edge fades */}
      <div style={{ position:"absolute", left:0, top:0, bottom:0, width:80, background:"linear-gradient(to right, #060606, transparent)", pointerEvents:"none", zIndex:5, opacity: atStart ? 0 : 1, transition:"opacity 0.3s" }} />
      <div style={{ position:"absolute", right:0, top:0, bottom:0, width:80, background:"linear-gradient(to left, #060606, transparent)", pointerEvents:"none", zIndex:5, opacity: atEnd ? 0 : 1, transition:"opacity 0.3s" }} />

      {/* header */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"22px 48px 14px", position:"relative", zIndex:6 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:3, height:24, borderRadius:2, background:accent, boxShadow:`0 0 14px ${accent}` }} />
          <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:22, letterSpacing:4, color:"#fff" }}>{label}</span>
          <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:10, letterSpacing:2, color:"#282828", marginLeft:2 }}>{films.length} TITLES</span>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          {[{d:-1,icon:"←"},{d:1,icon:"→"}].map(({d,icon}) => (
            <button key={d} data-cursor data-cursor-color={accent}
              onClick={() => scroll(d)}
              style={{ width:34, height:34, borderRadius:"50%", background:"transparent", border:`1px solid #282828`, color:"#666", fontSize:14, display:"flex", alignItems:"center", justifyContent:"center", cursor:"none", transition:"all 0.2s" }}
              onMouseOver={e => { e.currentTarget.style.borderColor = accent; e.currentTarget.style.color = accent; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = "#282828"; e.currentTarget.style.color = "#666"; }}
            >{icon}</button>
          ))}
        </div>
      </div>

      {/* track */}
      <div ref={trackRef}
        onMouseDown={drag.start} onMouseMove={drag.move} onMouseUp={drag.end} onMouseLeave={drag.end}
        onScroll={checkEdges}
        style={{ display:"flex", gap:14, overflowX:"auto", scrollbarWidth:"none", paddingLeft:48, paddingRight:48, paddingBottom:16, cursor:"none", userSelect:"none", position:"relative", zIndex:4 }}
      >
        {films.map((f, i) => (
          <FlipCard key={f.id} film={f} inList={myList.some(m => m.id === f.id)} onToggle={onToggle} onInfo={onInfo} delay={i * 0.03} />
        ))}
      </div>
    </section>
  );
}

// ─── MODAL ────────────────────────────────────────────────────────────────────
function Modal({ film, onClose, inList, onToggle }) {
  useEffect(() => {
    const fn = e => e.key === "Escape" && onClose();
    window.addEventListener("keydown", fn);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", fn); document.body.style.overflow = ""; };
  }, [onClose]);

  if (!film) return null;
  const accent = CAT_COLORS[film.tag];

  return (
    <div onClick={onClose}
      style={{ position:"fixed", inset:0, zIndex:9000, background:"rgba(0,0,0,0.9)", backdropFilter:"blur(22px)", display:"flex", alignItems:"center", justifyContent:"center", animation:"fadeIn 0.2s ease", padding:20 }}>
      <div onClick={e => e.stopPropagation()}
        style={{ width:"min(720px,95vw)", background:"#0e0e0e", borderRadius:20, overflow:"hidden", border:`1px solid ${accent}55`, boxShadow:`0 0 100px ${accent}22, 0 50px 120px rgba(0,0,0,0.95)`, animation:"modalPop 0.35s cubic-bezier(.23,1.5,.7,1)", maxHeight:"90vh", overflowY:"auto" }}>

        {/* hero */}
        <div style={{ position:"relative", height:300 }}>
          <img src={film.img} alt={film.title} style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }} />
          <div style={{ position:"absolute", inset:0, background:`linear-gradient(to top, #0e0e0e 0%, rgba(14,14,14,0.35) 55%, transparent 100%)` }} />
          <div style={{ position:"absolute", inset:0, background:`linear-gradient(135deg, ${accent}18 0%, transparent 55%)` }} />
          <button data-cursor data-cursor-color={accent} onClick={onClose}
            style={{ position:"absolute", top:16, right:16, background:"rgba(0,0,0,0.75)", backdropFilter:"blur(12px)", border:`1px solid ${accent}44`, color:"#fff", width:36, height:36, borderRadius:"50%", cursor:"none", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, transition:"all 0.2s" }}
            onMouseOver={e => { e.currentTarget.style.background = accent; e.currentTarget.style.color = "#000"; }}
            onMouseOut={e => { e.currentTarget.style.background = "rgba(0,0,0,0.75)"; e.currentTarget.style.color = "#fff"; }}
          >✕</button>
          <div style={{ position:"absolute", top:16, left:16, background:accent+"22", border:`1px solid ${accent}77`, color:accent, fontFamily:"'Bebas Neue',sans-serif", fontSize:9, letterSpacing:3, padding:"4px 12px", borderRadius:4 }}>✦ {film.tag}</div>
          <div style={{ position:"absolute", bottom:20, left:28, right:28 }}>
            <h2 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(28px,5vw,52px)", letterSpacing:3, color:"#fff", margin:0, marginBottom:10 }}>{film.title}</h2>
            <StarRating rating={film.rating} accent={accent} />
          </div>
        </div>

        {/* body */}
        <div style={{ padding:"20px 28px 28px" }}>
          <div style={{ height:2, background:`linear-gradient(to right, ${accent}, ${accent}44, transparent)`, marginBottom:20, borderRadius:2 }} />
          <p style={{ color:"#c4c4c4", fontSize:14.5, lineHeight:1.85, fontFamily:"'DM Serif Display',serif", fontStyle:"italic", marginBottom:22 }}>{film.desc}</p>

          {/* meta */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))", gap:10, marginBottom:20 }}>
            {[{l:"DIRECTOR",v:film.director},{l:"YEAR",v:film.year},{l:"RUNTIME",v:film.duration},{l:"RATING",v:`${film.rating} / 10`}].map(({l,v}) => (
              <div key={l} style={{ background:"rgba(255,255,255,0.03)", border:`1px solid ${accent}22`, borderRadius:8, padding:"10px 14px" }}>
                <div style={{ fontSize:8, letterSpacing:2.5, color:"#444", fontFamily:"'Bebas Neue',sans-serif", marginBottom:4 }}>{l}</div>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:17, color:"#fff" }}>{v}</div>
              </div>
            ))}
          </div>

          {/* genres */}
          <div style={{ marginBottom:16 }}>
            <div style={{ fontSize:8, letterSpacing:2.5, color:"#444", fontFamily:"'Bebas Neue',sans-serif", marginBottom:8 }}>GENRES</div>
            <div style={{ display:"flex", gap:7, flexWrap:"wrap" }}>
              {film.genre.map(g => (
                <span key={g} style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:11, letterSpacing:2, color:accent, border:`1px solid ${accent}55`, padding:"4px 12px", borderRadius:4, background:accent+"0d" }}>{g}</span>
              ))}
            </div>
          </div>

          {/* cast */}
          <div style={{ background:`${accent}0a`, border:`1px solid ${accent}22`, borderRadius:10, padding:"12px 16px", marginBottom:22 }}>
            <div style={{ fontSize:8, letterSpacing:2.5, color:"#444", fontFamily:"'Bebas Neue',sans-serif", marginBottom:6 }}>CAST</div>
            <div style={{ fontFamily:"'DM Serif Display',serif", fontStyle:"italic", fontSize:13, color:"#bbb", lineHeight:1.6 }}>{film.cast}</div>
          </div>

          {/* actions */}
          <div style={{ display:"flex", gap:10 }}>
            <button data-cursor data-cursor-color={accent}
              style={{ flex:1, background:`linear-gradient(135deg, ${accent}, ${accent}cc)`, color:"#000", border:"none", borderRadius:10, padding:"14px 0", fontFamily:"'Bebas Neue',sans-serif", fontSize:15, letterSpacing:3, cursor:"none", fontWeight:900, boxShadow:`0 6px 24px ${accent}55`, transition:"filter 0.2s" }}
              onMouseOver={e => e.currentTarget.style.filter = "brightness(1.15)"}
              onMouseOut={e => e.currentTarget.style.filter = "brightness(1)"}
            >▶ PLAY NOW</button>
            <button data-cursor data-cursor-color={accent} onClick={() => onToggle(film)}
              style={{ width:54, background: inList ? accent+"33" : "rgba(255,255,255,0.05)", border:`1.5px solid ${inList ? accent : "#2a2a2a"}`, color: inList ? accent : "#666", borderRadius:10, cursor:"none", fontSize:20, display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.25s" }}
            >{inList ? "✓" : "+"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── HERO BANNER ─────────────────────────────────────────────────────────────
function HeroBanner({ onInfo, myList, onToggle }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const featured = [FILMS[5], FILMS[1], FILMS[15], FILMS[8]];
  const film = featured[activeIdx];
  const accent = CAT_COLORS[film.tag];
  const inList = myList.some(m => m.id === film.id);

  useEffect(() => {
    const t = setInterval(() => setActiveIdx(i => (i + 1) % featured.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ position:"relative", height:"75vh", overflow:"hidden" }}>
      {featured.map((f, i) => (
        <img key={f.id} src={f.img} alt={f.title}
          style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", display:"block", opacity: i === activeIdx ? 1 : 0, transition:"opacity 1.2s ease" }}
        />
      ))}
      <div style={{ position:"absolute", inset:0, background:"linear-gradient(to right, rgba(6,6,6,0.97) 0%, rgba(6,6,6,0.55) 55%, rgba(6,6,6,0.1) 100%)" }} />
      <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, #060606 0%, transparent 45%)" }} />
      <div style={{ position:"absolute", inset:0, background:`radial-gradient(ellipse at 75% 50%, ${accent}14 0%, transparent 60%)`, transition:"background 1s ease" }} />

      <div style={{ position:"absolute", bottom:"16%", left:52, maxWidth:520 }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:accent+"1a", border:`1px solid ${accent}55`, color:accent, fontFamily:"'Bebas Neue',sans-serif", fontSize:10, letterSpacing:3, padding:"4px 12px", borderRadius:4, marginBottom:14 }}>
          ✦ FEATURED · {film.tag}
        </div>
        <h1 key={film.id} style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(50px,7vw,90px)", letterSpacing:4, lineHeight:0.9, color:"#fff", margin:0, marginBottom:16, animation:"heroIn 0.7s ease" }}>{film.title}</h1>
        <p style={{ color:"#aaa", fontSize:15, lineHeight:1.8, marginBottom:10, fontFamily:"'DM Serif Display',serif", fontStyle:"italic", maxWidth:420 }}>{film.desc}</p>
        <div style={{ display:"flex", gap:6, alignItems:"center", marginBottom:22 }}>
          <StarRating rating={film.rating} accent={accent} />
          <span style={{ color:"#444", marginLeft:6 }}>·</span>
          <span style={{ color:"#666", fontSize:11, fontFamily:"'Bebas Neue',sans-serif", letterSpacing:1 }}>{film.year}</span>
          <span style={{ color:"#444" }}>·</span>
          <span style={{ color:"#666", fontSize:11, fontFamily:"'Bebas Neue',sans-serif", letterSpacing:1 }}>{film.duration}</span>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <button data-cursor data-cursor-color={accent} onClick={() => onInfo(film)}
            style={{ background:accent, color:"#000", border:"none", borderRadius:10, padding:"13px 30px", fontFamily:"'Bebas Neue',sans-serif", fontSize:15, letterSpacing:3, cursor:"none", boxShadow:`0 4px 24px ${accent}66`, fontWeight:900, transition:"filter 0.2s" }}
            onMouseOver={e => e.currentTarget.style.filter = "brightness(1.15)"}
            onMouseOut={e => e.currentTarget.style.filter = "brightness(1)"}
          >▶ PLAY NOW</button>
          <button data-cursor data-cursor-color={accent} onClick={() => onToggle(film)}
            style={{ background: inList ? accent+"22" : "rgba(255,255,255,0.1)", color: inList ? accent : "#fff", border:`1.5px solid ${inList ? accent : "rgba(255,255,255,0.25)"}`, backdropFilter:"blur(8px)", borderRadius:10, padding:"13px 22px", fontFamily:"'Bebas Neue',sans-serif", fontSize:15, letterSpacing:3, cursor:"none", transition:"all 0.2s" }}
          >{inList ? "✓ SAVED" : "+ MY LIST"}</button>
          <button data-cursor data-cursor-color={accent} onClick={() => onInfo(film)}
            style={{ background:"rgba(255,255,255,0.08)", color:"#999", border:"1px solid rgba(255,255,255,0.15)", backdropFilter:"blur(8px)", borderRadius:10, padding:"13px 18px", fontFamily:"'Bebas Neue',sans-serif", fontSize:15, letterSpacing:2, cursor:"none", transition:"background 0.2s" }}
            onMouseOver={e => e.currentTarget.style.background = "rgba(255,255,255,0.16)"}
            onMouseOut={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
          >ℹ INFO</button>
        </div>
      </div>

      {/* dot nav */}
      <div style={{ position:"absolute", bottom:"8%", left:52, display:"flex", gap:6 }}>
        {featured.map((_, i) => (
          <button key={i} data-cursor data-cursor-color={accent} onClick={() => setActiveIdx(i)}
            style={{ width: i === activeIdx ? 24 : 6, height:6, borderRadius:3, background: i === activeIdx ? accent : "#2a2a2a", border:"none", cursor:"none", transition:"all 0.4s ease", padding:0 }}
          />
        ))}
      </div>

      <div style={{ position:"absolute", bottom:"16%", right:52, textAlign:"center" }}>
        <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:58, color:accent, lineHeight:1, filter:`drop-shadow(0 0 24px ${accent}88)` }}>{film.rating}</div>
        <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:9, letterSpacing:3, color:"#333" }}>/ 10</div>
      </div>
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({ activeCat, setActiveCat, showList, setShowList, myListCount, minRating, setMinRating }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{ position:"sticky", top:0, zIndex:500, background: scrolled ? "rgba(6,6,6,0.97)" : "rgba(6,6,6,0.65)", backdropFilter:"blur(18px)", borderBottom:`1px solid ${scrolled ? "#161616" : "transparent"}`, padding:"0 48px", height:60, display:"flex", alignItems:"center", transition:"background 0.4s, border-color 0.4s" }}>
      <div style={{ display:"flex", alignItems:"center", gap:6, marginRight:32, flexShrink:0 }}>
        <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:28, letterSpacing:5, background:LOGO_GRADIENT, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", filter:"drop-shadow(0 0 10px rgba(255,69,0,0.5))" }}>F</span>
        <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:14, letterSpacing:4, color:"rgba(255,255,255,0.3)", marginTop:4 }}>LIPSTREAM</span>
      </div>

      <div style={{ display:"flex", gap:2, flex:1 }}>
        {CATS.map(cat => {
          const active = activeCat === cat && !showList;
          const color = CAT_COLORS[cat] || "#fff";
          return (
            <button key={cat} data-cursor data-cursor-color={color}
              onClick={() => { setActiveCat(cat); setShowList(false); }}
              style={{ background: active ? color+"1a" : "transparent", border: active ? `1px solid ${color}44` : "1px solid transparent", color: active ? color : "#444", fontFamily:"'Bebas Neue',sans-serif", fontSize:11, letterSpacing:2.5, padding:"5px 14px", borderRadius:5, cursor:"none", transition:"all 0.2s" }}
              onMouseOver={e => { if (!active) { e.currentTarget.style.color = color; e.currentTarget.style.borderColor = color+"33"; } }}
              onMouseOut={e => { if (!active) { e.currentTarget.style.color = "#444"; e.currentTarget.style.borderColor = "transparent"; } }}
            >{cat}</button>
          );
        })}
      </div>

      <div style={{ display:"flex", alignItems:"center", gap:8, marginRight:20, flexShrink:0 }}>
        <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:9, letterSpacing:2, color:"#333", whiteSpace:"nowrap" }}>★ MIN</span>
        <input type="range" min={0} max={9} step={0.5} value={minRating} onChange={e => setMinRating(+e.target.value)} style={{ width:72, accentColor:"#fff", cursor:"none" }} />
        <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:12, color: minRating > 0 ? "#eee" : "#333", minWidth:28 }}>{minRating > 0 ? minRating.toFixed(1) : "—"}</span>
      </div>

      <button data-cursor data-cursor-color="#fff" onClick={() => setShowList(v => !v)}
        style={{ background: showList ? "#fff" : "transparent", border:"1px solid #2a2a2a", color: showList ? "#000" : "#555", fontFamily:"'Bebas Neue',sans-serif", fontSize:10, letterSpacing:2.5, padding:"5px 14px", borderRadius:5, cursor:"none", display:"flex", alignItems:"center", gap:6, transition:"all 0.2s", flexShrink:0 }}
      >
        MY LIST
        {myListCount > 0 && <span style={{ background: showList ? "#000" : "#fff", color: showList ? "#fff" : "#000", borderRadius:"50%", width:17, height:17, fontSize:8, fontWeight:900, display:"flex", alignItems:"center", justifyContent:"center" }}>{myListCount}</span>}
      </button>
    </nav>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [ready, setReady] = useState(false);
  const [myList, setMyList] = useState([]);
  const [modal, setModal] = useState(null);
  const [activeCat, setActiveCat] = useState("ALL");
  const [showList, setShowList] = useState(false);
  const [minRating, setMinRating] = useState(0);

  const toggle = useCallback(film => {
    setMyList(prev => prev.some(m => m.id === film.id) ? prev.filter(m => m.id !== film.id) : [...prev, film]);
  }, []);

  const filtered = FILMS.filter(f => {
    if (showList) return myList.some(m => m.id === f.id);
    if (activeCat !== "ALL" && f.tag !== activeCat) return false;
    if (f.rating < minRating) return false;
    return true;
  });

  const grouped = GENRE_ORDER.map(cat => ({ cat, films: filtered.filter(f => f.tag === cat) })).filter(g => g.films.length > 0);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Serif+Display:ital@0;1&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { cursor: none; scroll-behavior: smooth; }
        body { background: #060606; color: #fff; font-family: 'DM Serif Display', serif; overflow-x: hidden; }
        ::-webkit-scrollbar { width: 3px; height: 3px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: #1e1e1e; border-radius: 4px; }
        button { cursor: none !important; font-family: inherit; }
        input[type=range] { cursor: none !important; }
        [style*="scrollbar-width:none"]::-webkit-scrollbar { display: none; }
        @keyframes fadeIn    { from{opacity:0} to{opacity:1} }
        @keyframes heroIn    { from{opacity:0;transform:translateY(22px)} to{opacity:1;transform:none} }
        @keyframes modalPop  { from{opacity:0;transform:scale(0.88) translateY(24px)} to{opacity:1;transform:none} }
        @keyframes rowSlide  { from{opacity:0;transform:translateX(-18px)} to{opacity:1;transform:none} }
        @keyframes cardReveal{ from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:none} }
        @keyframes spinHint  { 0%,100%{transform:rotate(0deg);opacity:0.4} 50%{transform:rotate(180deg);opacity:1} }
        @keyframes marquee   { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes scanPulse { 0%,100%{opacity:0.018} 50%{opacity:0.038} }
        @keyframes introPop  { from{opacity:0;transform:scale(6)} to{opacity:1;transform:scale(1)} }
        @keyframes introOut  { from{opacity:1} to{opacity:0} }
      `}</style>

      <div style={{ position:"fixed", inset:0, zIndex:9980, pointerEvents:"none", background:"repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.025) 2px,rgba(0,0,0,0.025) 4px)", animation:"scanPulse 4s ease infinite" }} />

      <Cursor />

      {!ready && (
        <div style={{ position:"fixed", inset:0, zIndex:99999, background:"#060606", display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", animation:"introOut 0.8s 2.2s both ease" }}
          onAnimationEnd={() => setReady(true)}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:130, lineHeight:1, background:LOGO_GRADIENT, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", filter:"drop-shadow(0 0 60px rgba(255,69,0,0.7))", animation:"introPop 1s ease both" }}>F</div>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:16, letterSpacing:14, color:"rgba(255,255,255,0.35)", marginTop:-8 }}>LIPSTREAM</div>
        </div>
      )}

      {ready && (
        <div style={{ animation:"fadeIn 0.5s ease" }}>
          <Navbar activeCat={activeCat} setActiveCat={setActiveCat} showList={showList} setShowList={setShowList} myListCount={myList.length} minRating={minRating} setMinRating={setMinRating} />

          {/* ticker */}
          <div style={{ height:26, background:"#080808", borderBottom:"1px solid #111", overflow:"hidden", display:"flex", alignItems:"center" }}>
            <div style={{ display:"flex", whiteSpace:"nowrap", animation:"marquee 28s linear infinite", fontFamily:"'Bebas Neue',sans-serif", fontSize:9, letterSpacing:4, color:"#1c1c1c" }}>
              {Array(8).fill("HOVER TO FLIP  ✦  DRAG TO SCROLL  ✦  PRESS + TO SAVE  ✦  FILTER BY RATING  ✦  CLICK INFO FOR MORE  ✦  ").join("")}
            </div>
          </div>

          {!showList && activeCat === "ALL" && <HeroBanner onInfo={setModal} myList={myList} onToggle={toggle} />}

          {/* legend */}
          <div style={{ display:"flex", alignItems:"center", gap:20, padding:"10px 48px", borderBottom:"1px solid #111", background:"#080808" }}>
            {Object.entries(CAT_COLORS).map(([cat, color]) => (
              <div key={cat} style={{ display:"flex", alignItems:"center", gap:6 }}>
                <div style={{ width:8, height:8, borderRadius:"50%", background:color, boxShadow:`0 0 8px ${color}` }} />
                <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:9, letterSpacing:2, color:"#333" }}>{cat}</span>
              </div>
            ))}
            <div style={{ marginLeft:"auto", fontFamily:"'DM Serif Display',serif", fontStyle:"italic", fontSize:11, color:"#1e1e1e" }}>hover a card to flip and see details</div>
          </div>

          {(activeCat !== "ALL" || showList) && (
            <div style={{ padding:"26px 48px 6px", display:"flex", alignItems:"center", gap:14 }}>
              <div style={{ width:3, height:28, borderRadius:2, background: showList ? "#fff" : CAT_COLORS[activeCat] || "#fff" }} />
              <h2 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:26, letterSpacing:5, color:"#fff", margin:0 }}>{showList ? "MY LIST" : activeCat}</h2>
              <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:11, letterSpacing:2, color:"#2a2a2a" }}>{filtered.length} TITLES</span>
            </div>
          )}

          <main style={{ paddingBottom:60 }}>
            {showList ? (
              myList.length === 0 ? (
                <div style={{ textAlign:"center", padding:"80px 0" }}>
                  <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:56, letterSpacing:6, color:"#181818", marginBottom:12 }}>EMPTY</div>
                  <div style={{ fontFamily:"'DM Serif Display',serif", fontStyle:"italic", fontSize:14, color:"#2a2a2a" }}>Hover a card and press + to save films here</div>
                </div>
              ) : (
                <div style={{ padding:"16px 48px", display:"flex", flexWrap:"wrap", gap:14 }}>
                  {myList.map((f, i) => <FlipCard key={f.id} film={f} inList={true} onToggle={toggle} onInfo={setModal} delay={i * 0.04} />)}
                </div>
              )
            ) : activeCat === "ALL" ? (
              grouped.length === 0 ? (
                <div style={{ textAlign:"center", padding:"80px 0" }}>
                  <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:48, letterSpacing:6, color:"#181818", marginBottom:10 }}>NO RESULTS</div>
                  <div style={{ fontFamily:"'DM Serif Display',serif", fontStyle:"italic", fontSize:13, color:"#2a2a2a" }}>Try lowering the minimum rating</div>
                </div>
              ) : (
                grouped.map(({ cat, films }, i) => <CarouselRow key={cat} label={cat} films={films} myList={myList} onToggle={toggle} onInfo={setModal} idx={i} />)
              )
            ) : filtered.length === 0 ? (
              <div style={{ textAlign:"center", padding:"80px 0" }}>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:48, letterSpacing:6, color:"#181818", marginBottom:10 }}>NO RESULTS</div>
                <div style={{ fontFamily:"'DM Serif Display',serif", fontStyle:"italic", fontSize:13, color:"#2a2a2a" }}>Try lowering the minimum rating</div>
              </div>
            ) : (
              <CarouselRow label={activeCat} films={filtered} myList={myList} onToggle={toggle} onInfo={setModal} idx={0} />
            )}
          </main>

          <footer style={{ borderTop:"1px solid #0f0f0f", padding:"22px 48px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:18, letterSpacing:5, background:LOGO_GRADIENT, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>FLIPSTREAM</span>
            <div style={{ display:"flex", gap:18 }}>
              {Object.entries(CAT_COLORS).map(([cat, col]) => (
                <span key={cat} style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:9, letterSpacing:2.5, color:col, opacity:0.25 }}>{cat}</span>
              ))}
            </div>
            <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:9, letterSpacing:2, color:"#1c1c1c" }}>FLIP · DISCOVER · WATCH</span>
          </footer>
        </div>
      )}

      {modal && <Modal film={modal} onClose={() => setModal(null)} inList={myList.some(m => m.id === modal.id)} onToggle={toggle} />}
    </>
  );
}

