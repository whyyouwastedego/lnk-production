"use client";

import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useState } from "react";

export default function LastDayOfSummerPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className="game-page">
      <header className="topbar">
        <a className="brand" href="/" aria-label="LNK Production home">
          <span className="brand-mark">lnk<span>.</span></span>
          <span className="brand-caption">PRODUCTION</span>
        </a>
        <nav className={menuOpen ? "navigation navigation-open" : "navigation"}>
          <a href="/#games" onClick={() => setMenuOpen(false)}>ИГРЫ</a>
          <a href="/#studio" onClick={() => setMenuOpen(false)}>СТУДИЯ</a>
          <a href="mailto:hello@lnkproduction.com" onClick={() => setMenuOpen(false)}>КОНТАКТЫ</a>
        </nav>
        <a className="topbar-cta" href="/#games">ВСЕ ПРОЕКТЫ <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Открыть меню">☰</button>
      </header>

      <section className="title-game-hero">
        <video className="title-game-video" autoPlay muted loop playsInline controls preload="metadata">
          <source src="/images/InHouse.mp4" type="video/mp4" />
        </video>
        <div className="title-game-video-shade" />
        <div className="title-game-heading">
          <p className="overline">LNK PRODUCTION PRESENTS</p>
          <h1>Последний<br /><em>день лета</em></h1>
          <p className="title-game-tagline">Некоторые моменты хочется прожить ещё раз.</p>
        </div>
      </section>

      <section className="title-game-story">
        <a className="back-to-games" href="/#games"><ArrowLeft size={15} /> ВСЕ ИГРЫ</a>
        <div className="title-game-story-grid">
          <div>
            <p className="overline">ОБ ИГРЕ</p>
            <h2>Лето,<br />которое <em>остаётся.</em></h2>
          </div>
          <div className="title-game-description">
            <p>«Последний день лета» — история о нескольких неделях, которые могут изменить привычный ход жизни.</p>
            <p>Вернувшись в родной город, Дима вновь встречает старого друга и постепенно знакомится с Машей. Впереди — последние летние дни, прогулки по знакомым улицам, долгие разговоры у озера и вечера, которые не хочется отпускать.</p>
            <p>Это тихая, эмоциональная история о первой любви, дружбе, взрослении и хрупкости мгновений. О людях, которые неожиданно становятся важной частью нашей жизни, и о воспоминаниях, к которым мы возвращаемся, когда лето уже позади.</p>
          </div>
        </div>
      </section>

      <section className="title-game-details">
        <div><span>ЖАНР</span><strong>Визуальная новелла</strong></div>
        <div><span>ТЕМЫ</span><strong>Дружба · Первая любовь · Взросление</strong></div>
        <div><span>СТУДИЯ</span><strong>LNK Production</strong></div>
        <div><span>СТАТУС</span><strong>Издано</strong></div>
      </section>

      <footer className="footer">
        <a className="footer-brand" href="/">lnk<span>.</span></a>
        <span>© 2026 LNK PRODUCTION. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</span>
        <a href="mailto:hello@lnkproduction.com">СВЯЗАТЬСЯ <ArrowUpRight size={13} /></a>
      </footer>
    </main>
  );
}
