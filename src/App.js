import React, { useEffect, useRef } from "react";
import "./App.css";

const characters = [
  { src: `${process.env.PUBLIC_URL}/characters/c (1).jpg`, top: "8%", left: "6%", size: 200 },
  { src: `${process.env.PUBLIC_URL}/characters/c (2).jpg`, top: "15%", left: "78%", size: 180 },
  { src: `${process.env.PUBLIC_URL}/characters/c (3).jpg`, top: "32%", left: "10%", size: 170 },
  { src: `${process.env.PUBLIC_URL}/characters/c (4).jpg`, top: "22%", left: "60%", size: 220 },
  { src: `${process.env.PUBLIC_URL}/characters/c (8).jpg`, top: "48%", left: "85%", size: 190 },
  { src: `${process.env.PUBLIC_URL}/characters/c (6).jpg`, top: "55%", left: "8%", size: 230 },
  { src: `${process.env.PUBLIC_URL}/characters/c (7).jpg`, top: "65%", left: "70%", size: 200 },
  { src: `${process.env.PUBLIC_URL}/characters/c (5).jpg`, top: "75%", left: "20%", size: 180 },
];

const memoryPhotos = [
  `${process.env.PUBLIC_URL}/characters/b (1).jpg`,
  `${process.env.PUBLIC_URL}/characters/b (2).jpg`,
  `${process.env.PUBLIC_URL}/characters/b (3).jpg`,
  `${process.env.PUBLIC_URL}/characters/b (4).jpg`,
  `${process.env.PUBLIC_URL}/characters/b (5).jpg`,
];

const Section = ({ children, className }) => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={`page ${className}`}>
      {children}
    </section>
  );
};

const BirthdayPage = () => {
  const audioRef = useRef(null);

  // хөгжим аажмаар чангарна
  const startMusic = () => {
    if (!audioRef.current) return;

    audioRef.current.volume = 0;
    audioRef.current.play();

    let vol = 0;
    const fade = setInterval(() => {
      vol += 0.02;
      if (vol >= 0.4) {
        vol = 0.4;
        clearInterval(fade);
      }
      audioRef.current.volume = vol;
    }, 100);

    document
      .querySelector(".page-2")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="birthday-container">
      {/* ===== Background Music ===== */}
      <audio
        ref={audioRef}
        src={`${process.env.PUBLIC_URL}/music/background.mp3`}
        loop
        preload="auto"
      />

      {/* ===== Background Characters ===== */}
      <div className="bg-characters">
        {characters.map((c, i) => (
          <img
            key={i}
            src={c.src}
            alt=""
            className="bg-character"
            style={{
              top: c.top,
              left: c.left,
              width: c.size,
              animationDelay: `${i * 1.5}s`,
            }}
          />
        ))}
      </div>

      {/* ===== Page 1 ===== */}
      <Section className="page-1">
        <div className="hero">
          <h1>
            Хайртай шүү <br /> Хонгор минь
          </h1>
          <p>
            Чиний оршихуй миний <br />
            өдөр бүрийн хамгийн сайхан мэдрэмж.
          </p>
          <button onClick={startMusic}>🎶 Сонсъё</button>
        </div>
      </Section>

      {/* ===== Page 2 ===== */}
      <Section className="page-2">
        <div className="content">
          <h2 className="section-title">
            Бидний хамтдаа инээсэн мөчүүд
          </h2>

          <div className="photo-grid">
            {memoryPhotos.map((src, i) => (
              <img key={i} src={src} alt={`memory-${i}`} />
            ))}
          </div>
        </div>
      </Section>

      {/* ===== Page 3 ===== */}
      <Section className="page-3">
  <div className="message-card">
    <h2>Хайрт минь....</h2>

    <p>
      Энэ захиаг бичиж суухдаа би чамайгаа бодоод санаад хэдэн сайхан үг холбож сууна хха.
      Чи миний амьдралд орж ирснээс хойш чамайгаа учирсан энэ насны амьдрал минь үгээр хэлэхийн араггүй аз жаргал,
      бидэн 2-т маш олон саад тохиолдох юм даа ядаж байхад 2 уулаа бүтэлгүү тэхдээл хамтдаа байвал хэн хүнээс ч илүү аз жаргалтай гэдгийг хамгийн сайн мэднэ.
      Заримдаа юу ч ярихгүй, зүгээр л хажууд чинь суухад л
      бүх зүйл байрандаа орсон мэт мэдрэмж төрдөг.
    </p>

    <p>
      Чиний инээмсэглэл, хөөрхөн тэр харц үргэлжил сэтгэл дотор минь түрээсгүү оршино,
      чамайгаа хамт байх цаг хугацаа үргэлжил богино санагддаг чиний хажууд үүрд байгаал баймаар юу ч ярихгүй байсан ч яхав зүгээрэл тэврээд суугаал баймаар 
      Чи намайг байгаагаар минь хүлээн авч,
      ойлгож, дэмжиж чаддагт би өдөр бүр талархдаг.
      Чиний хажууд байхдаа би өөрийгөө илүү үнэн,
      илүү тайван хүн болж чаддаг юм шиг санагддаг.
    </p>

    <p>
      Бидний хамт өнгөрүүлсэн мөчүүд
      том зүйл биш байсан ч миний хувьд
      хамгийн үнэ цэнтэй дурсамжууд болж үлддэг.
      Ирээдүй ямар байхыг би мэдэхгүй ч
      хажууд чинь байж,
      инээж, бодож, чимээгүйхэн хамт алхахыг хүсдэг.
    </p>

    <p className="highlight">
      Энэ бүхнийг чамдтай хамт туулмаар байна,
      зүгээр л чин сэтгэлээсээ хэлэхийг хүссэн юм.
      Чи миний амьдралд хэрэгтэй хүн.
      Тийм болохоор…
      би чамд хайртай.
    </p>
  </div>
</Section>

    </div>
  );
};

export default BirthdayPage;
