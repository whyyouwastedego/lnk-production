"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";

const summerImages = [
  "/images/last-day-summer-hover.webp",
  "/images/last-day-summer-still.webp",
  "/images/Аниме на закате_ трое на крыше гаражей.png",
  "/images/Аниме-портрет на фоне гаражей на закате.png",
  "/images/Двое друзей на закатном берегу озера.png",
  "/images/Тихий разговор на лестнице.png",
];

const horrorImages = [
  "/images/У озера в туманном лесу.png",
  "/images/Мрачный дом в лунном лесу.png",
];

export default function LastDayOfSummerPage() {
  const [summerIndex, setSummerIndex] = useState(0);
  const [horrorIndex, setHorrorIndex] = useState(0);

  const previousSummer = () => setSummerIndex((index) => Math.max(0, index - 1));
  const nextSummer = () => setSummerIndex((index) => (index + 1) % summerImages.length);
  const previousHorror = () => setHorrorIndex((index) => Math.max(0, index - 1));
  const nextHorror = () => setHorrorIndex((index) => (index + 1) % horrorImages.length);

  return (
    <main className="game-showcase-page">
      <section className="game-showcase-summer" aria-label="Последний день лета">
        <div
          className="game-showcase-image summer-image"
          key={summerImages[summerIndex]}
          style={{ backgroundImage: `url("${summerImages[summerIndex]}")` }}
        />
        <div className="game-showcase-shade summer-shade" />
        <div className="game-showcase-copy">
          <p className="game-showcase-kicker">LNK PRODUCTION PRESENTS</p>
          <h1>Последний<br /><em>день лета</em></h1>
          <p className="game-showcase-tagline">Некоторые моменты хочется прожить ещё раз.</p>
        </div>
        <button className="showcase-arrow showcase-arrow-left" onClick={previousSummer} disabled={summerIndex === 0} aria-label="Предыдущий кадр">
          <ArrowLeft />
        </button>
        <button className="showcase-arrow showcase-arrow-right" onClick={nextSummer} aria-label="Следующий кадр">
          <ArrowRight />
        </button>
        <div className="showcase-dots" aria-label="Кадры игры">
          {summerImages.map((image, index) => (
            <button key={image} className={index === summerIndex ? "active" : ""} onClick={() => setSummerIndex(index)} aria-label={`Кадр ${index + 1}`} />
          ))}
        </div>
      </section>

      <section className="game-showcase-horror" aria-label="Анонс новой игры">
        <div
          className="game-showcase-image horror-image"
          key={horrorImages[horrorIndex]}
          style={{ backgroundImage: `url("${horrorImages[horrorIndex]}")` }}
        />
        <div className="horror-showcase-shade" />
        <div className="horror-showcase-grass horror-grass-back" />
        <div className="horror-showcase-grass horror-grass-front" />
        <div className="horror-showcase-title">СКОРО</div>
        <button className="showcase-arrow showcase-arrow-left" onClick={previousHorror} disabled={horrorIndex === 0} aria-label="Предыдущий кадр новой игры">
          <ArrowLeft />
        </button>
        <button className="showcase-arrow showcase-arrow-right" onClick={nextHorror} aria-label="Следующий кадр новой игры">
          <ArrowRight />
        </button>
        <div className="showcase-dots horror-dots" aria-label="Кадры анонса">
          {horrorImages.map((image, index) => (
            <button key={image} className={index === horrorIndex ? "active" : ""} onClick={() => setHorrorIndex(index)} aria-label={`Кадр анонса ${index + 1}`} />
          ))}
        </div>
      </section>
    </main>
  );
}
