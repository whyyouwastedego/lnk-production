"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="studio-home">
      <header className="topbar">
        <a className="brand" href="/" aria-label="LNK Production home">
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

      <section className="sp-featured" aria-labelledby="featured-title">
        <div className="sp-featured-image" />
        <div className="sp-featured-shade" />
        <div className="sp-featured-kicker"><span>НОВАЯ ИСТОРИЯ LNK PRODUCTION</span><span>01 — 02</span></div>
        <div className="sp-featured-copy">
          <p className="sp-eyebrow">НАША ПОСЛЕДНЯЯ ИГРА</p>
          <h1 id="featured-title">Последний<br /><em>день лета</em></h1>
          <p>Некоторые моменты хочется прожить ещё раз.</p>
          <a className="sp-button" href="/games/last-day-of-summer">ОТКРЫТЬ ИГРУ <ArrowUpRight size={17} /></a>
        </div>
        <div className="sp-featured-bottom"><span>ВИЗУАЛЬНАЯ НОВЕЛЛА</span><span>ИЗДАНО</span></div>
      </section>

      <section className="sp-studio-intro" id="studio">
        <div className="sp-section-number">LNK PRODUCTION <span> / СТУДИЯ</span></div>
        <div className="sp-intro-grid">
          <h2>Создаём игры,<br />в которых <em>живут истории.</em></h2>
          <div className="sp-intro-copy">
            <p>LNK Production — независимая игровая студия. Мы работаем над собственными проектами, создаём игровые миры и рассказываем истории, к которым хочется возвращаться.</p>
            <a className="sp-text-link" href="mailto:hello@lnkproduction.com">СВЯЗАТЬСЯ С НАМИ <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </section>

      <section className="sp-manifesto">
        <p className="sp-eyebrow">НАШ ПОДХОД</p>
        <h2>Мы любим создавать<br /><em>новые миры.</em></h2>
        <p>От первой идеи до последнего кадра — внимание к деталям, атмосфере и самому главному: истории, которую мы хотим рассказать.</p>
      </section>

      <section className="sp-games" id="games">
        <div className="sp-games-heading">
          <div><p className="sp-eyebrow">LNK PRODUCTION</p><h2>Наши <em>игры</em></h2></div>
          <span>МИРЫ, КОТОРЫЕ МЫ СОЗДАЁМ</span>
        </div>
        <div className="sp-game-grid">
          <a className="sp-game-card sp-game-summer" href="/games/last-day-of-summer">
            <div className="sp-game-image" />
            <div className="sp-game-card-shade" />
            <div className="sp-game-card-top"><span>ВИЗУАЛЬНАЯ НОВЕЛЛА</span><span>ИЗДАНО</span></div>
            <div className="sp-game-card-bottom"><div><h3>Последний<br /><em>день лета</em></h3><span>ПЕРЕЙТИ К ИГРЕ</span></div><i><ArrowUpRight size={20} /></i></div>
          </a>
          <a className="sp-game-card sp-game-zombie" href="/games/after-the-outbreak">
            <div className="sp-zombie-art"><span className="sp-zombie-glow" /></div>
            <div className="sp-game-card-shade" />
            <div className="sp-game-card-top"><span>SURVIVAL HORROR</span><span>В РАЗРАБОТКЕ</span></div>
            <div className="sp-game-card-bottom"><div><h3>Когда мир<br /><em>затихает навсегда.</em></h3><span>ПЕРЕЙТИ К ПРОЕКТУ</span></div><i><ArrowUpRight size={20} /></i></div>
          </a>
        </div>
      </section>

      <footer className="footer">
        <a className="footer-brand" href="/">lnk<span>.</span></a>
        <span>© 2026 LNK PRODUCTION. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</span>
        <a href="mailto:hello@lnkproduction.com">СВЯЗАТЬСЯ <ArrowUpRight size={13} /></a>
      </footer>
    </main>
  );
}
