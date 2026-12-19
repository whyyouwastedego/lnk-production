"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const oldGameImages = [
    "/images/самая первая на главном.png",
    "/images/Тихий разговор на лестнице.png",
    "/images/last-day-summer-still.webp",
    "/images/Аниме на закате_ трое на крыше гаражей.png",
    "/images/Аниме-портрет на фоне гаражей на закате.png",
    "/images/Двое друзей на закатном берегу озера.png",
    "/images/Тихий разговор на лестнице.png",
  ];
  const newGameImages = [
    "/images/У озера в туманном лесу.png",
    "/images/Мрачный дом в лунном лесу.png",
  ];
  const heroImages = [...oldGameImages, ...newGameImages];
  const [heroIndex, setHeroIndex] = useState(0);
  const showPrevious = () => setHeroIndex((current) => Math.max(0, current - 1));
  const showNext = () => setHeroIndex((current) => (current + 1) % heroImages.length);
  const isHorrorSlide = heroIndex >= oldGameImages.length;

  return (
    <main className={isHorrorSlide ? "studio-home horror-preview-active" : "studio-home"}>
      <header className={isHorrorSlide ? "topbar horror-ui-corrupted" : "topbar"}>
        <a className="brand" href="/" aria-label="LNK Production home">
          <span className="brand-mark">lnk<span>.</span></span>
          <span className="brand-caption">PRODUCTION</span>
        </a>
        <button
          className={menuOpen ? "menu-toggle menu-toggle-open" : "menu-toggle"}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={menuOpen ? "site-menu site-menu-open" : "site-menu"} aria-hidden={!menuOpen}>
          <a href="#games" onClick={() => setMenuOpen(false)}>ИГРЫ <ArrowUpRight size={18} /></a>
          <a href="#studio" onClick={() => setMenuOpen(false)}>СТУДИЯ <ArrowUpRight size={18} /></a>
          <a href="mailto:hello@lnkproduction.com" onClick={() => setMenuOpen(false)}>КОНТАКТЫ <ArrowUpRight size={18} /></a>
        </nav>
      </header>

      <section className={`${isHorrorSlide ? "sp-featured horror-preview horror-ui-corrupted" : "sp-featured"} hero-copy-aligned`} aria-labelledby="featured-title">
        <div className="sp-featured-image" key={heroImages[heroIndex]} style={{ backgroundImage: `url("${heroImages[heroIndex]}")` }} />
        <div className="sp-featured-shade" />
        <div className="hero-carousel-controls" aria-label="Переключение изображений">
          <button type="button" onClick={showPrevious} disabled={heroIndex === 0} aria-label="Предыдущее изображение"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 4.5 6.5 12l9 7.5" /></svg></button>
          <button type="button" onClick={showNext} aria-label="Следующее изображение"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8.5 4.5 9 7.5-9 7.5" /></svg></button>
        </div>
        <div className="hero-slide-indicator" role="group" aria-label="Выбор фотографии">
          {heroImages.map((image, index) => <button key={image} type="button" className={index === heroIndex ? "active" : ""} onClick={() => setHeroIndex(index)} aria-label={`Фотография ${index + 1} из ${heroImages.length}`} aria-current={index === heroIndex ? "true" : undefined} />)}
        </div>
        {isHorrorSlide && <div className="horror-coming-soon">СКОРО</div>}
        <div className="sp-featured-copy">
          <a className="featured-title-link" href="/games/last-day-of-summer" aria-label="Подробнее об игре «Последний день лета»"><h1 id="featured-title"><span>Последний</span><em>день лета</em></h1></a>
          <p className="featured-description">Некоторые моменты хочется прожить ещё раз.</p>
        </div>
      </section>

      <section className={isHorrorSlide ? "sp-studio-intro horror-corrupted" : "sp-studio-intro"} id="studio">
        <div className="sp-intro-grid">
          <h2>Создаём игры,<br />в которых <em>живут истории.</em></h2>
          <div className="sp-intro-copy">
            <p>LNK Production — независимая игровая студия. Мы работаем над собственными проектами, создаём игровые миры и рассказываем истории, к которым хочется возвращаться.</p>
            <a className="sp-text-link" href="mailto:hello@lnkproduction.com">СВЯЗАТЬСЯ С НАМИ <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </section>

      <section className={isHorrorSlide ? "sp-manifesto horror-corrupted" : "sp-manifesto"}>
        <p className="sp-eyebrow">НАШ ПОДХОД</p>
        <h2>Мы любим создавать<br /><em>новые миры.</em></h2>
        <p>От первой идеи до последнего кадра — внимание к деталям, атмосфере и самому главному: истории, которую мы хотим рассказать.</p>
      </section>

      <section className={isHorrorSlide ? "sp-games horror-corrupted" : "sp-games"} id="games">
        <div className="sp-games-heading">
          <div><h2>Наши <em>игры</em></h2></div>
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
            <div className="sp-zombie-art" role="img" aria-label="Персонаж из новой игры про зомби" />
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
