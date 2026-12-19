"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import "./photo.css";

const photo = "/images/outbreak.jpg";
const description = "Персонаж с белыми глазами у зарешеченного окна";

export default function HeroPhoto() {
  const viewer = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button className="outbreak-photo" aria-label="Открыть фото на весь экран"
        onClick={() => viewer.current?.showModal()}>
        <Image src={photo} alt={description} fill priority />
      </button>
      <dialog className="outbreak-viewer" ref={viewer} aria-label={description}
        onClick={() => viewer.current?.close()}>
        <Image src={photo} alt={description} fill />
        <button type="button" aria-label="Закрыть фото"><X strokeWidth={1.4} /></button>
      </dialog>
    </>
  );
}
