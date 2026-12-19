"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import "./gallery.css";

const frames = [
  ["У озера в туманном лесу.png", "Озеро в туманном лесу"],
  ["Мрачный дом в лунном лесу.png", "Дом в лунном свете"],
  ["zombie-game.webp", "Портрет персонажа"],
  ["outbreak.jpg", "Фигура с белыми глазами на фоне зарешёченного окна"],
];

const number = (value: number) => String(value).padStart(2, "0");

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const section = useRef<HTMLElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  function step(delta: number) {
    setIndex(i => (i + delta + frames.length) % frames.length);
  }

  useEffect(() => {
    function navigate(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const rect = section.current!.getBoundingClientRect();
      if (!dialog.current?.open && (rect.bottom <= 0 || rect.top >= innerHeight)) return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        step(event.key === "ArrowRight" ? 1 : -1);
      }
    }
    window.addEventListener("keydown", navigate);
    return () => window.removeEventListener("keydown", navigate);
  }, []);

  function viewer(expanded: boolean) {
    return (
      <div className="film-view">
        <button
          className="film-frame"
          aria-label={expanded ? "Свернуть изображение" : "На весь экран"}
          onPointerDown={event => {
            swiped.current = false;
            start.current = event.isPrimary ? { x: event.clientX, y: event.clientY } : null;
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerCancel={() => { start.current = null; }}
          onPointerUp={event => {
            if (!start.current) return;
            const dx = event.clientX - start.current.x;
            const dy = event.clientY - start.current.y;
            start.current = null;
            if (Math.abs(dx) > Math.max(38, Math.abs(dy) * 1.4)) {
              swiped.current = true;
              step(dx < 0 ? 1 : -1);
            }
          }}
          onClick={event => {
            if (swiped.current && event.detail) return;
            if (expanded) dialog.current?.close();
            else dialog.current?.showModal();
          }}
        >
          {frames.map(([file, alt], i) => (
            <Image key={file} src={"/images/" + file} alt={alt} fill draggable={false}
              aria-hidden={i !== index} />
          ))}
        </button>
        <div className="film-controls">
          <button onClick={() => step(-1)} aria-label="Предыдущий кадр"><ChevronLeft /></button>
          <span aria-live="polite" aria-atomic="true">
            {number(index + 1)} / {number(frames.length)}
            <span className="film-description">{frames[index][1]}</span>
          </span>
          <button onClick={() => step(1)} aria-label="Следующий кадр"><ChevronRight /></button>
        </div>
      </div>
    );
  }

  return (
    <section className="film" aria-label="Галерея игры" ref={section}>
      {viewer(false)}
      <dialog ref={dialog} aria-label="Полноэкранный просмотр">
        <button className="film-close" aria-label="Закрыть" onClick={() => dialog.current?.close()}><X /></button>
        {viewer(true)}
      </dialog>
    </section>
  );
}
