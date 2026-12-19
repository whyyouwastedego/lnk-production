import Gallery from "./Gallery";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Новый проект — LNK Production",
  description: "Будущий сюжетный survival horror от LNK Production."
};

export default function UpcomingGamePage() {
  return (
    <main className="game-page after-the-outbreak">
      <header className="topbar">
        <a className="brand" href="/" aria-label="LNK Production home">
          <span className="brand-mark">lnk<span>.</span></span>
          <span className="brand-caption">PRODUCTION</span>
        </a>
        <nav className="navigation">
          <a href="/#games">ИГРЫ</a><a href="/#studio">СТУДИЯ</a><a href="mailto:hello@lnkproduction.com">КОНТАКТЫ</a>
        </nav>
        <a className="topbar-cta" href="/#games">ВСЕ ПРОЕКТЫ <ArrowUpRight size={14} /></a>
      </header>
      <section className="upcoming-detail-hero">
        <div className="outbreak-hero-art" role="img" aria-label="Персонаж из новой игры про зомби" />
        <div className="outbreak-hero-shade" />
        <p className="overline">СКОРО · LNK PRODUCTION</p>
        <h1>Когда мир<br />затихает <em>навсегда.</em></h1>
        <p>История о выживании в мире, который уже не будет прежним.</p>
      </section>
      <section className="title-game-story upcoming-detail-story">
        <a className="back-to-games" href="/#games"><ArrowLeft size={15} /> ВСЕ ИГРЫ</a>
        <div className="title-game-story-grid">
          <div><p className="overline">СЛЕДУЮЩИЙ ПРОЕКТ</p><h2>Мир после<br /><em>вспышки.</em></h2></div>
          <div className="title-game-description">
            <p>Сюжетный survival horror о людях, оказавшихся перед лицом неизвестной инфекции и мира, стремительно теряющего привычный порядок.</p>
            <p>Заброшенные места, нехватка ресурсов и постоянное чувство опасности станут частью пути, в котором на кону будет не только выживание, но и то, что делает человека человеком.</p>
            <p className="upcoming-detail-status">ПРОЕКТ НАХОДИТСЯ В РАЗРАБОТКЕ</p>
          </div>
        </div>
      </section>
      <Gallery />
      <footer className="footer">
        <a className="footer-brand" href="/">lnk<span>.</span></a>
        <span>© 2026 LNK PRODUCTION. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</span>
        <a href="mailto:hello@lnkproduction.com">СВЯЗАТЬСЯ <ArrowUpRight size={13} /></a>
      </footer>
    </main>
  );
}
