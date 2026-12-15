"use client";

import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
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
        <div className="hero-image" role="img" aria-label="Трое друзей встречают закат у озера"><div className="hero-still" /></div>
        <div className="hero-shade" />
        <div className="hero-topline">
          <span>ИГРЫ, СОЗДАННЫЕ С ЧУВСТВОМ</span>
          <span>INDEPENDENT GAME STUDIO <i>·</i> EST. 2026</span>
        </div>

        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-line" /></div>
          <h1>Последний<br /><em>день лета</em></h1>
          <p className="hero-description">Некоторые моменты хочется прожить ещё раз.</p>
          <a className="discover-link" href="#game-info">
            <span>ОТКРЫТЬ ИГРУ</span><span className="discover-icon"><ArrowUpRight size={18} /></span>
          </a>
        </div>

        <div className="hero-bottom">
          
        </div>
      </section>

      <section className="game-intro" id="game-info">
        <div className="section-label">/ НАШИ ИГРЫ</div>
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

        <article className="upcoming-game">
          <div className="upcoming-game-top">
            <span className="upcoming-tag"><i /> В РАЗРАБОТКЕ</span>
            <span className="upcoming-index">02 / NEXT PROJECT</span>
          </div>
          <div className="upcoming-game-content">
            <div>
              <p className="overline">СЛЕДУЮЩИЙ ПРОЕКТ LNK</p>
              <h3>Когда мир<br />затихает <em>навсегда.</em></h3>
            </div>
            <div className="upcoming-copy">
              <p>Сюжетный survival horror в мире, пережившем вспышку неизвестной инфекции. Заброшенные места, постоянная опасность и история о людях, которым приходится бороться за жизнь.</p>
              <span className="upcoming-status">НАЗВАНИЕ И ДЕТАЛИ ПРОЕКТА СКОРО</span>
            </div>
          </div>
        </article>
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