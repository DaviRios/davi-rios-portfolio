"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { MOTION_OK, ScrollTrigger } from "./gsap";

// Three.js só é baixado quando o navegador pode e deve exibir a cena.
const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Medalhão 3D do hero. O medalhão em CSS continua sendo o conteúdo inicial e
 * o fallback (sem WebGL ou com movimento reduzido); a cena 3D surge por cima
 * quando está pronta.
 */
export function HeroVisual({ fallback }: { fallback: ReactNode }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches || !supportsWebGL()) return;
    const isCompact = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
    const lowPower = (navigator.hardwareConcurrency ?? 8) <= 2;
    if (lowPower) return;
    // Montagem adiada para não competir com a pintura inicial.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    const handle = idle(() => {
      setCompact(isCompact);
      setEnabled(true);
    });
    return () => (window.cancelIdleCallback ?? window.clearTimeout)(handle as number);
  }, []);

  useEffect(() => {
    if (!enabled || !wrapper.current) return;
    const element = wrapper.current;

    // Pausa o render loop quando o hero sai da tela.
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: "120px" });
    observer.observe(element);

    const section = element.closest("section") ?? element;
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom top",
      onUpdate: (self) => {
        scrollRef.current = self.progress;
      },
    });

    const move = (event: PointerEvent) => {
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });

    return () => {
      observer.disconnect();
      trigger.kill();
      window.removeEventListener("pointermove", move);
    };
  }, [enabled]);

  return (
    <div ref={wrapper} className="relative">
      <div className={`transition-[opacity,scale] duration-1000 ${ready ? "scale-90 opacity-0" : "opacity-100"}`}>{fallback}</div>
      {enabled && (
        <div
          className={`pointer-events-none absolute -inset-[30%] transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
          aria-hidden="true"
        >
          <HeroScene
            scrollRef={scrollRef}
            pointerRef={pointerRef}
            compact={compact}
            active={active}
            onReady={() => window.requestAnimationFrame(() => setReady(true))}
          />
        </div>
      )}
    </div>
  );
}
