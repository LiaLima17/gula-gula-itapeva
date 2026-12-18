"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Heart } from "./Art";

const slides = [
  { title: "Caseirinhos da casa", text: "Aquele cheirinho de bolo saindo do forno.", img: "/images/caseirinhos.webp", alt: "Caseirinhos da Gula Gula com cobertura de chocolate e leite em pó", pos: "50% 55%" },
  { title: "Torta de Oreo", text: "Cremosa e delicada, direto da vitrine.", img: "/images/torta-oreo.webp", alt: "Fatias de torta de Oreo na vitrine da Gula Gula", pos: "50% 58%" },
  { title: "Cannoli", text: "Crocante por fora, cremoso por dentro.", img: "/images/cannoli.webp", alt: "Cannoli de chocolate da Gula Gula em um prato", pos: "50% 72%" },
  { title: "Copo da Felicidade", text: "Brownie e creme, para comer de colher.", img: "/images/copo-brownie.webp", alt: "Copo da Felicidade de brownie da Gula Gula", pos: "50% 58%" },
  { title: "Pudim", text: "O clássico cremoso, com sabor de feito em casa.", img: "/images/pudim.webp", alt: "Pudim da Gula Gula servido na loja", pos: "50% 62%" },
  { title: "Torta de frango", text: "Salgado de vitrine para o lanche sem erro.", img: "/images/torta-frango.webp", alt: "Torta de frango em fatias na vitrine da Gula Gula", pos: "50% 55%" },
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const resumeTimer = useRef(null);
  const pauseFor = (ms) => { setPaused(true); clearTimeout(resumeTimer.current); resumeTimer.current = setTimeout(() => setPaused(false), ms); };

  const go = useCallback((next) => {
    setIndex(((next % slides.length) + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4500);
    return () => clearInterval(id);
  }, [paused, index]);

  const onPointerDown = (e) => { if (e.target.closest("button")) return; touchX.current = e.clientX; clearTimeout(resumeTimer.current); setPaused(true); };
  const onPointerUp = (e) => {
    if (touchX.current !== null) {
      const dx = e.clientX - touchX.current;
      if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    }
    touchX.current = null;
    pauseFor(6000); // respiro depois do toque antes de voltar a passar
  };

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Vitrine da Gula Gula"
      data-testid="hero-carousel"
      data-active={index}
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={(e) => { if (e.target === e.currentTarget) setPaused(true); }}
      onBlur={() => setPaused(false)}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => { touchX.current = null; pauseFor(3000); }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
    >
      {slides.map((slide, i) => (
        <figure key={slide.title} className={i === index ? "slide active" : "slide"} aria-hidden={i !== index}>
          <Image
            src={slide.img}
            alt={slide.alt}
            fill
            sizes="(max-width: 860px) 184vw, 1080px"
            priority={i === 0}
            loading={i === 0 ? undefined : "eager"}
            style={{ objectPosition: slide.pos }}
            draggable={false}
          />
          <figcaption className="slide-caption">
            <Heart />
            <strong>{slide.title}</strong>
            <span>{slide.text}</span>
          </figcaption>
        </figure>
      ))}
      <button type="button" className="carousel-arrow prev" aria-label="Foto anterior" onClick={() => go(index - 1)}>‹</button>
      <button type="button" className="carousel-arrow next" aria-label="Próxima foto" onClick={() => go(index + 1)}>›</button>
      <div className="carousel-dots">
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            type="button"
            className={i === index ? "dot active" : "dot"}
            aria-label={`Ver ${slide.title}`}
            aria-current={i === index}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </div>
  );
}
