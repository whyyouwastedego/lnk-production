"use client";

import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { useRef, useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const heroVideo = useRef<HTMLVideoElement>(null);

  const playHeroVideo = () => {
    const video = heroVideo.current;
    if (!video) return;
    video.currentTime = 0;
    void video.play().catch(() => {});
  };

  const stopHeroVideo = () => {
    const video = heroVideo.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  };

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#" aria-label="LNK Production home">
          <span className="brand-mark">lnk<span>.</span></span>
          <span className="brand-caption">PRODUCTION</span>
        </a>

        <nav className={menuOpen ? "navigation navigation-open" : "navigation"}>
          <a href="#games" onClick={() => setMenuOpen(false)}>ИГРЫ</a>
          <a href="#studio" onClick={() => setMenuOpen(false)}>СТУДИЯ</a>
          <a href="mailto:hello@lnkproduction.com" onClick={() => setMenuOpen(false)}>КОНТАКТЫ</a>
        </nav>

        <a className="topbar-cta" href="#games">НАШИ ПРОЕКТЫ <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Открыть меню">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero" id="games">
        <div className="hero-image" onMouseEnter={playHeroVideo} onMouseLeave={stopHeroVideo} role="img" aria-label="Трое друзей встречают закат у озера"><div className="hero-still" /><video ref={heroVideo} className="hero-motion" muted loop playsInline preload="none" aria-hidden="true"><source src="/images/InHouse.mp4" type="video/mp4" /></video></div>
        <div className="hero-shade" />
        <div className="hero-topline">
          <span>ИГРЫ, СОЗДАННЫЕ С ЧУВСТВОМ</span>
          <span>INDEPENDENT GAME STUDIO <i>·</i> EST. 2026</span>
        </div>

        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-line" /> ПРЕДСТАВЛЯЕМ НАШУ ИГРУ</div>
          <h1>Последний<br /><em>день лета</em></h1>
          <p className="hero-description">Некоторые моменты хочется прожить ещё раз.</p>
          <a className="discover-link" href="#game-info">
            <span>ОТКРЫТЬ ИГРУ</span><span className="discover-icon"><ArrowUpRight size={18} /></span>
          </a>
        </div>

        <div className="hero-bottom">
          <span className="scroll-cue"><ArrowDown size={14} /> ПРОКРУТИТЕ, ЧТОБЫ УЗНАТЬ БОЛЬШЕ</span>
          <span className="hero-index">01 <i>/</i> 01</span>
        </div>
        <div className="hover-hint"><span /> НАВЕДИТЕ, ЧТОБЫ ОЖИВИТЬ МОМЕНТ</div>
      </section>

      <section className="game-intro" id="game-info">
        <div className="section-label"><span>01</span> / НАШИ ИГРЫ</div>
        <div className="intro-grid">
          <div>
            <p className="overline">LNK PRODUCTION PRESENTS</p>
            <h2>Истории,<br />которые <em>остаются.</em></h2>
          </div>
          <div className="intro-copy">
            <p>«Последний день лета»</p>
            <p>Один вечер. Тёплый свет уходящего солнца. Разговоры, которые хочется запомнить. Знакомство с миром нашей игры начинается здесь.</p>
            <a href="mailto:hello@lnkproduction.com" className="text-link">СЛЕДИТЬ ЗА ПРОЕКТОМ <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="game-meta">
          <div><span>ПРОЕКТ</span><strong>Последний день лета</strong></div>
          <div><span>СТУДИЯ</span><strong>LNK Production</strong></div>
          <div><span>СТАТУС</span><strong>Издано</strong></div>
        </div>
      </section>

      <section className="studio-strip" id="studio">
        <span>НЕ ПРОСТО ИГРЫ.</span>
        <p>МИРЫ, В КОТОРЫЕ ХОЧЕТСЯ <em>ВЕРНУТЬСЯ.</em></p>
        <span className="strip-index">LNK® — 2026</span>
      </section>

      <footer className="footer">
        <a className="footer-brand" href="#">lnk<span>.</span></a>
        <span>© 2026 LNK PRODUCTION. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</span>
        <a href="mailto:hello@lnkproduction.com">СВЯЗАТЬСЯ <ArrowUpRight size={13} /></a>
      </footer>
    </main>
  );
}