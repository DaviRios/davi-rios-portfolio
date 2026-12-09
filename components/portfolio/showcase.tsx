"use client";

import Image from "next/image";
import { useRef } from "react";
import { showcase } from "./content";
import type { Dictionary } from "./i18n";

type Copy = Dictionary["showcase"];

/** Carrossel de projetos: cada imagem leva ao link do projeto. */
export function Showcase({ copy }: { copy: Copy }) {
  const track = useRef<HTMLUListElement>(null);

  if (showcase.length === 0) return null;

  function move(direction: 1 | -1) {
    const list = track.current;
    if (!list) return;
    const slide = list.querySelector<HTMLElement>("li");
    const step = slide ? slide.offsetWidth + 24 : list.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({ left: step * direction, behavior: reduce ? "auto" : "smooth" });
  }

  const arrow =
    "grid size-12 place-items-center border border-gold/55 text-gold-light transition-colors hover:border-gold hover:bg-gold/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

  return (
    <section className="px-4 pb-[clamp(5rem,9vw,9rem)] sm:px-6 md:px-[6vw]" id="showcase" aria-roledescription="carousel" aria-label={copy.label}>
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="m-0 text-xs font-bold tracking-[0.16em] text-gold uppercase">{copy.eyebrow}</p>
            <h2 data-split className="mt-4 mb-0 font-serif text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[0.95] font-normal tracking-[-0.045em]">{copy.title}</h2>
          </div>
          <div className="flex gap-3">
            <button className={arrow} type="button" onClick={() => move(-1)} aria-label={copy.previous}>
              <span aria-hidden="true">←</span>
            </button>
            <button className={arrow} type="button" onClick={() => move(1)} aria-label={copy.next}>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <ul
          ref={track}
          className="m-0 flex list-none snap-x snap-mandatory gap-6 overflow-x-auto p-0 pb-4 [scrollbar-color:rgb(216_173_79/0.4)_transparent] [scrollbar-width:thin]"
          data-stagger
        >
          {showcase.map((item, index) => {
            const text = copy.items[item.id];
            return (
              <li className="w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-[calc((100%-3rem)/3)]" key={item.id} aria-roledescription="slide" aria-label={`${index + 1} / ${showcase.length}`}>
                <a
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="relative aspect-[16/9] overflow-hidden border border-gold/25 bg-[#12110f] transition-colors group-hover:border-gold">
                    <Image
                      className="object-cover object-top transition duration-700 ease-out group-hover:scale-[1.04]"
                      src={item.image}
                      alt={text.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 60vw, 85vw"
                    />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <span className="block text-[0.62rem] font-bold tracking-[0.14em] text-gold uppercase">{text.category}</span>
                      <span className="mt-1 block font-serif text-[clamp(1.15rem,1.8vw,1.5rem)] leading-tight text-paper">{text.title}</span>
                    </div>
                    <span className="mt-1 text-gold transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true">↗</span>
                  </div>
                  <span className="sr-only">{copy.opensNewTab}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
