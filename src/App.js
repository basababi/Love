import React, { useEffect, useRef, useState } from "react";
import "./App.css";

const characters = [
  { src: `${process.env.PUBLIC_URL}/characters/c (1).jpg`, top: "5%",  left: "4%",  size: 200 },
  { src: `${process.env.PUBLIC_URL}/characters/c (2).jpg`, top: "12%", left: "80%", size: 180 },
  { src: `${process.env.PUBLIC_URL}/characters/c (3).jpg`, top: "30%", left: "8%",  size: 170 },
  { src: `${process.env.PUBLIC_URL}/characters/c (4).jpg`, top: "20%", left: "62%", size: 220 },
  { src: `${process.env.PUBLIC_URL}/characters/c (8).jpg`, top: "50%", left: "87%", size: 190 },
  { src: `${process.env.PUBLIC_URL}/characters/c (6).jpg`, top: "58%", left: "5%",  size: 230 },
  { src: `${process.env.PUBLIC_URL}/characters/c (7).jpg`, top: "68%", left: "72%", size: 200 },
  { src: `${process.env.PUBLIC_URL}/characters/c (10).jpg`, top: "78%", left: "22%", size: 180 },
];

const memoryPhotos = [
  `${process.env.PUBLIC_URL}/characters/b (1).jpg`,
  `${process.env.PUBLIC_URL}/characters/b (2).jpg`,
  `${process.env.PUBLIC_URL}/characters/b (3).jpg`,
  `${process.env.PUBLIC_URL}/characters/b (4).jpg`,
  `${process.env.PUBLIC_URL}/characters/b (5).jpg`,
];

/* ── Scattered CSS flower decorations ── */
const flowerSpots = [
  { emoji: "🌸", top: "3%",  left: "2%",  size: "2.2rem", delay: "0s",   dur: "6s"  },
  { emoji: "🌺", top: "6%",  left: "88%", size: "2rem",   delay: "1s",   dur: "7s"  },
  { emoji: "🌷", top: "18%", left: "94%", size: "1.8rem", delay: "0.5s", dur: "8s"  },
  { emoji: "💐", top: "38%", left: "1%",  size: "2.4rem", delay: "2s",   dur: "9s"  },
  { emoji: "🌸", top: "55%", left: "96%", size: "2rem",   delay: "1.5s", dur: "6.5s"},
  { emoji: "🌹", top: "72%", left: "3%",  size: "1.9rem", delay: "3s",   dur: "7.5s"},
  { emoji: "🌷", top: "82%", left: "91%", size: "2.1rem", delay: "0.8s", dur: "8s"  },
  { emoji: "🌸", top: "92%", left: "48%", size: "2rem",   delay: "2.5s", dur: "6s"  },
  { emoji: "🌺", top: "25%", left: "48%", size: "1.6rem", delay: "4s",   dur: "10s" },
  { emoji: "💮", top: "62%", left: "50%", size: "1.7rem", delay: "1.2s", dur: "9s"  },
];

const FloatingFlowers = () => (
  <div className="flowers-fixed" aria-hidden="true">
    {flowerSpots.map((f, i) => (
      <span
        key={i}
        className="flower-spot"
        style={{
          top: f.top,
          left: f.left,
          fontSize: f.size,
          animationDelay: f.delay,
          animationDuration: f.dur,
        }}
      >
        {f.emoji}
      </span>
    ))}
  </div>
);

/* ── Falling petals ── */
const Petals = () => (
  <div className="petals-container" aria-hidden="true">
    {Array.from({ length: 22 }).map((_, i) => (
      <div
        key={i}
        className={`petal petal-${(i % 3) + 1}`}
        style={{
          left: `${(i * 4.6) % 100}%`,
          animationDuration: `${7 + (i % 5) * 1.5}s`,
          animationDelay: `${(i * 0.65) % 12}s`,
          width:  `${10 + (i % 4) * 4}px`,
          height: `${14 + (i % 4) * 4}px`,
        }}
      />
    ))}
  </div>
);

/* ── Page dots indicator ── */
const PageDots = ({ current, total }) => (
  <div className="page-dots" aria-hidden="true">
    {Array.from({ length: total }).map((_, i) => (
      <span key={i} className={`dot ${i === current ? "dot-active" : ""}`} />
    ))}
  </div>
);

/* ── Ripple button ── */
const RippleButton = ({ onClick, children, className }) => {
  const [ripples, setRipples] = useState([]);

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((r) => [...r, { x, y, id }]);
    setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 800);
    onClick && onClick(e);
  };

  return (
    <button className={`ripple-btn ${className || ""}`} onClick={handleClick}>
      {children}
      {ripples.map((rp) => (
        <span
          key={rp.id}
          className="ripple"
          style={{ left: rp.x, top: rp.y }}
        />
      ))}
    </button>
  );
};

/* ══════════════════════════════════════════
   MAIN COMPONENT — single-page, button nav
══════════════════════════════════════════ */
const BirthdayPage = () => {
  const audioRef   = useRef(null);
  const [page, setPage]     = useState(0); // 0 | 1 | 2
  const [visible, setVisible] = useState(true);
  const [playing, setPlaying] = useState(false);
  const TOTAL = 3;

  /* Transition helper */
  const goTo = (next) => {
    setVisible(false);
    setTimeout(() => {
      setPage(next);
      setVisible(true);
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 500);
  };

  /* Start music + go to page 1 */
  const startJourney = () => {
    if (audioRef.current && !playing) {
      audioRef.current.volume = 0;
      audioRef.current.play().catch(() => {});
      let vol = 0;
      const fade = setInterval(() => {
        vol += 0.02;
        if (vol >= 0.45) { vol = 0.45; clearInterval(fade); }
        audioRef.current.volume = vol;
      }, 100);
      setPlaying(true);
    }
    goTo(1);
  };

  return (
    <div className="birthday-container">
      <audio
        ref={audioRef}
        src={`${process.env.PUBLIC_URL}/music/background.mp3`}
        loop
        preload="auto"
      />

      <Petals />
      <FloatingFlowers />

      <div className="bg-characters">
        {characters.map((c, i) => (
          <img
            key={i}
            src={c.src}
            alt=""
            className="bg-character"
            style={{ top: c.top, left: c.left, width: c.size, animationDelay: `${i * 1.8}s` }}
          />
        ))}
      </div>

      <PageDots current={page} total={TOTAL} />

      {/* ═══════ Page Wrapper ═══════ */}
      <div className={`page-wrapper ${visible ? "page-in" : "page-out"}`}>

        {/* ── Page 0 : HERO ── */}
        {page === 0 && (
          <div className="page page-1">
            <div className="hero">
              {/* Decorative flower arch */}
              <div className="hero-flowers">
                <span>🌸</span><span>🌺</span><span>🌷</span><span>💐</span><span>🌷</span><span>🌺</span><span>🌸</span>
              </div>

              <div className="date-badge">🌸 Эмэгтэйчүүдийн өдөр — 3 сарын 8 🌸</div>

              <h1>
                Хайрт минь,<br />
                <span className="gradient-text">Хайриай шүү</span>
              </h1>

              <p className="hero-sub">
                Чи минь энэ дэлхий дээр байх,<br />
                Цэцэгсийн хамгийн үзэсгэлэнтэй нь.
              </p>

              <div className="divider-flowers">✿ ✿ ✿</div>

              <p className="hero-quote">
                "Чи бол миний амьдралд<br />гарч ирсэн ховорхон бөгөөд хайрлаад ханашгүй тиймэл хүн хамтдаа 100 жил нэгнээ хайрлий."
              </p>

              <RippleButton onClick={startJourney} className="cta-btn">
                🌸 &nbsp;Ахийн доо энд дар 🤭&nbsp; 🌸
              </RippleButton>

              <div className="hero-flowers bottom">
                <span>🌹</span><span>💮</span><span>🌸</span><span>🌺</span><span>🌸</span><span>💮</span><span>🌹</span>
              </div>
            </div>
          </div>
        )}

        {/* ── Page 1 : PHOTOS ── */}
        {page === 1 && (
          <div className="page page-2">
            <div className="content">
              <div className="section-eyebrow">🌷 Баярийн мээнд бээб хха 🌷</div>
              <h2 className="section-title">
                Энэ зурагнуудыг хардаа хөөрхөн байгаа биз чи минь хамгийн хөөрхөн нь<br />
              </h2>
              <p className="section-sub">
                Чи минь иймэл хөөрхөн бас үзэсгэлэнтэй нь би чамайг яагаад ийм хөөрхөн юм бол миний амьдралд ямар азаар орж ирсэн юм бол бас алдчихвий гомдоочихвий гэж байнга боддог хха. Чиний энэ хөөрхөн царайг хараад л би өөрийн эрхгүй инээмсэглээд л, сэтгэл дотор минь нэг л дулаахан мэдрэмж төрдөг юм. Чамайг харах бүртээ би аз жаргалтай болдог, Хэний мэдэрж чадахгүй тэр л гайхалтай мэдрэмжийг би чамаас мэдэрдэг
              </p>

              <div className="photo-grid">
                {memoryPhotos.map((src, i) => (
                  <div key={i} className={`photo-wrap pw-${i}`}>
                    <img src={src} alt={`memory-${i}`} />
                    <div className="photo-shine" />
                    <div className="photo-label">🌸</div>
                  </div>
                ))}
              </div>

              <div className="btn-row">
                <RippleButton onClick={() => goTo(0)} className="nav-btn nav-back">
                  ← Буцах
                </RippleButton>
                <RippleButton onClick={() => goTo(2)} className="nav-btn nav-next">
                  Захиа уншах &nbsp;💌
                </RippleButton>
              </div>
            </div>
          </div>
        )}

        {/* ── Page 2 : LETTER ── */}
        {page === 2 && (
          <div className="page page-3">
            <div className="message-card">
              {/* Top flower row */}
              <div className="card-flowers-row top-row">
                🌸&nbsp;🌺&nbsp;🌷&nbsp;💐&nbsp;🌷&nbsp;🌺&nbsp;🌸
              </div>

              <h2>Хайрт минь…</h2>

              {/* Inline flower separator */}
              <div className="inline-sep">✦ ✿ ✦</div>

              <p>
                Зиаа захиа бичнээ хха. Чамаасаа холдоод иййййй гэцүү байнааа өдөр бүр сэтгэл дотроо чамайгаа л бодож орой бүр чамайгаа л санаж унтаж байна шүү.
                Удахгүй уулзана хамт байна чамайгаа тэврэнэ үнсэнэ гэсэн бодлын үзүүрт л тэсэж байна даа. Нэгэл мэдхэд шүү хайр минь бид уулзчихсан чи минь ЭЕШ ээ амжилттай өнсөн болсон бүх явдлаа яриад хамдаа эрхлэлдээд суунаа.
                Хол байх зарим нэг давуу тал байна хха бид бие биенийхээ үнэ цэнийг ямар эрхэм нандин болохийг илүү мэдэрж байна тэхдээ зөндөө олон сул тал байнаа ийй санаад байна.

              </p>

              {/* Mid flower decoration */}
              <div className="mid-flowers">🌸 🌷 🌸</div>

              <p>
                Одоо хол байгаа миний мэдрэмж бол үхэл ханхлуулж байна хха. Чи миний бяцхан зүрхийг дуулаацуулдаг заримдаа үгээр хэлхий араггүй догдлуулдаг бас заримдаа уйлуулдаг. Тэхдээ зүгээрэй энэ бүх мэдрэмж надаа үнэ цэнтэй бас юугаар ч орлуулж нөхөх боломжгүй.
                Зүгээрэл чамд би чамд шалтгаангүй хайртай болж байна хэн нэгнийг хайралхад шалтгаан хэрэггүй гэдгийг ойлгож байна яагаад гэвэл миний чамайг гэх хайр хаанаас ч юм зүгээрэл ундардаг би чамд яагаад хайртай гэвэл би шалтгаангүй л гэнэ магадгүй чиний бүх зүйлд хайртай байх зүгээрэл чиний оршхуй мөн чанар хөөрхөн нүд зөрүүд зан гээд бүх зүйлд чинь хайртай.
              </p>

              <p>
                Ирээдүй ямар
                байхыг би мэдэхгүй ч хажууд чинь байж, инээж, бодож,
                хайрлахыг бас зөндөөөө хайрлуулхыг хүсэж байна.
              </p>

              <p className="highlight">
                Энэ бүхнийг чамтай хамт туулмаар байна,<br />
                Чи бас би үүрд нэгнээ хайрлана.<br />
                Чи миний амьдралын нэг хэсэн.<br />
                Тийм болохоор…<br />
                <span className="love-line">би чамд хайртай 💕</span>
              </p>

              {/* Bottom flower row */}
              <div className="card-flowers-row bottom-row">
                🌹&nbsp;💮&nbsp;🌸&nbsp;🌺&nbsp;🌸&nbsp;💮&nbsp;🌹
              </div>

              <div className="btn-row">
                <RippleButton onClick={() => goTo(1)} className="nav-btn nav-back">
                  ← Буцах
                </RippleButton>
                <RippleButton onClick={() => goTo(0)} className="nav-btn nav-home">
                  🏠 Эхэнд
                </RippleButton>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default BirthdayPage;