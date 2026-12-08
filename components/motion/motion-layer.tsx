"use client";

import Lenis from "lenis";
import { useEffect, useRef } from "react";
import { DESKTOP, MOTION_OK, ScrollTrigger, SplitText, gsap, useGSAP } from "./gsap";

/**
 * Camada única de movimento da página.
 *
 * As seções continuam como Server Components e apenas declaram intenções com
 * atributos `data-*`. Este componente lê esses atributos e cria as animações
 * GSAP/ScrollTrigger, a rolagem suave com Lenis, o cursor e a barra de
 * progresso. Tudo fica dentro de `gsap.matchMedia`, então quem prefere menos
 * movimento recebe a página estática, sem Lenis e sem transformações.
 */
export function MotionLayer() {
  const progressRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  // Rolagem suave sincronizada com o relógio do GSAP.
  useEffect(() => {
    const media = window.matchMedia(MOTION_OK);
    if (!media.matches) return;

    const lenis = new Lenis({
      lerp: 0.1,
      anchors: { offset: -88 },
      autoRaf: false,
    });
    const tick = (time: number) => lenis.raf(time * 1000);

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useGSAP(() => {
    const root = document.documentElement;
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, () => {
      const q = <T extends Element = HTMLElement>(selector: string) => gsap.utils.toArray<T>(selector);
      const splits: SplitText[] = [];

      // Barra de progresso da página.
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
        );
      }

      // Header some ao descer e volta ao subir.
      q("[data-autohide]").forEach((header) => {
        const show = gsap.quickTo(header, "yPercent", { duration: 0.45, ease: "power3.out" });
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            if (self.scroll() < 160) show(0);
            else show(self.direction === 1 ? -100 : 0);
          },
        });
      });

      // Abertura do hero: título palavra a palavra, depois o resto.
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      q("[data-split='hero']").forEach((heading) => {
        const split = SplitText.create(heading, { type: "lines,words", mask: "lines", linesClass: "split-line" });
        splits.push(split);
        intro
          .set(heading, { visibility: "visible" }, 0)
          .from(split.words, { yPercent: 115, rotate: 4, duration: 1.4, stagger: 0.07 }, 0.1);
      });
      const heroFades = q("[data-hero-fade]");
      if (heroFades.length) {
        intro
          .set(heroFades, { visibility: "visible" }, 0)
          .from(heroFades, { autoAlpha: 0, y: 32, duration: 1.1, stagger: 0.12 }, 0.55);
      }

      // Títulos de seção: linhas sobem por trás de uma máscara.
      q("[data-split]:not([data-split='hero'])").forEach((heading) => {
        const split = SplitText.create(heading, { type: "lines", mask: "lines", linesClass: "split-line" });
        splits.push(split);
        gsap.set(heading, { visibility: "visible" });
        gsap.from(split.lines, {
          yPercent: 110,
          duration: 1.2,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: { trigger: heading, start: "top 85%", once: true },
        });
      });

      root.classList.add("motion-ready");

      // Revelações simples.
      q("[data-reveal]").forEach((element) => {
        const kind = element.dataset.reveal;
        const from: gsap.TweenVars =
          kind === "left" ? { x: -60 } : kind === "right" ? { x: 60 } : kind === "scale" ? { scale: 0.9 } : { y: 48 };
        gsap.from(element, {
          ...from,
          autoAlpha: 0,
          duration: 1.1,
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });

      // Filhos entrando em sequência.
      q("[data-stagger]").forEach((group) => {
        gsap.from(group.children, {
          autoAlpha: 0,
          y: 36,
          rotationX: group.dataset.stagger === "flip" ? -35 : 0,
          transformPerspective: 800,
          transformOrigin: "50% 0%",
          duration: 0.9,
          stagger: 0.08,
          scrollTrigger: { trigger: group, start: "top 94%", once: true },
        });
      });

      // Linhas que se desenham.
      q("[data-draw-x]").forEach((line) => {
        gsap.from(line, {
          scaleX: 0,
          transformOrigin: "0% 50%",
          duration: 1.4,
          ease: "expo.inOut",
          scrollTrigger: { trigger: line, start: "top 90%", once: true },
        });
      });

      // Contadores.
      q("[data-count]").forEach((element) => {
        const match = element.textContent?.match(/^(\D*)(\d+)([\s\S]*)$/);
        if (!match) return;
        const [, prefix, digits, suffix] = match;
        const state = { value: 0 };
        gsap.to(state, {
          value: Number(digits),
          duration: 2,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
          onUpdate: () => {
            element.textContent = `${prefix}${Math.round(state.value)}${suffix}`;
          },
        });
      });

      // Parallax: valor = fração da altura da viewport percorrida.
      q("[data-parallax]").forEach((element) => {
        const speed = Number(element.dataset.parallax) || 0.2;
        gsap.fromTo(
          element,
          { y: () => -window.innerHeight * speed * 0.5 },
          {
            y: () => window.innerHeight * speed * 0.5,
            ease: "none",
            scrollTrigger: {
              trigger: element.parentElement ?? element,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      // Rotação guiada pelo scroll.
      q("[data-rotate-scroll]").forEach((element) => {
        gsap.to(element, {
          rotation: Number(element.dataset.rotateScroll) || 45,
          ease: "none",
          scrollTrigger: { trigger: element.parentElement ?? element, start: "top bottom", end: "bottom top", scrub: 1 },
        });
      });

      // Imagens que aproximam dentro da moldura.
      q("[data-zoom-image]").forEach((image) => {
        gsap.fromTo(
          image,
          { scale: 1.22, yPercent: -6 },
          {
            scale: 1.02,
            yPercent: 6,
            ease: "none",
            scrollTrigger: { trigger: image.parentElement ?? image, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      // Saída do hero: conteúdo recua em profundidade.
      q("[data-hero-exit]").forEach((element) => {
        gsap.to(element, {
          yPercent: -18,
          autoAlpha: 0.15,
          scale: 0.96,
          ease: "none",
          scrollTrigger: { trigger: element, start: "top top+=80", end: "bottom top", scrub: true },
        });
      });

      // Marquee inclina conforme a velocidade do scroll.
      q("[data-velocity-skew]").forEach((element) => {
        const skew = gsap.quickTo(element, "skewX", { duration: 0.5, ease: "power3.out" });
        ScrollTrigger.create({
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => skew(gsap.utils.clamp(-14, 14, self.getVelocity() / -260)),
          onLeave: () => skew(0),
          onLeaveBack: () => skew(0),
        });
      });

      // Timeline da experiência: linha cresce, marcos acendem, cartões entram.
      q("[data-timeline]").forEach((timeline) => {
        const progress = timeline.querySelector<HTMLElement>("[data-timeline-progress]");
        const tip = timeline.querySelector<HTMLElement>("[data-timeline-tip]");
        const trigger = { trigger: timeline, start: "top 65%", end: "bottom 65%", scrub: 0.6 };
        if (progress) gsap.fromTo(progress, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: trigger });
        if (tip) gsap.fromTo(tip, { top: "0%" }, { top: "100%", ease: "none", scrollTrigger: trigger });

        timeline.querySelectorAll<HTMLElement>("[data-timeline-item]").forEach((item) => {
          const node = item.querySelector<HTMLElement>("[data-timeline-node]");
          const card = item.querySelector<HTMLElement>("[data-timeline-card]");
          if (node) {
            gsap.timeline({ scrollTrigger: { trigger: item, start: "top 65%", toggleActions: "play none none reverse" } })
              .to(node, { backgroundColor: "#806020", color: "#eee8dc", borderColor: "#806020", scale: 1.08, duration: 0.45 })
              .to(node, { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.4)" });
          }
          if (card) {
            gsap.from(card, {
              autoAlpha: 0,
              x: 80,
              rotationY: -18,
              transformPerspective: 1200,
              transformOrigin: "0% 50%",
              duration: 1.2,
              ease: "expo.out",
              scrollTrigger: { trigger: item, start: "top 82%", once: true },
            });
            gsap.from(card.querySelectorAll("li, [data-tech]"), {
              autoAlpha: 0,
              x: 18,
              duration: 0.6,
              stagger: 0.05,
              delay: 0.35,
              scrollTrigger: { trigger: item, start: "top 82%", once: true },
            });
          }
        });
      });

      // Fluxo de camadas: cada etapa acende conforme a rolagem.
      q("[data-flow]").forEach((flow) => {
        const steps = flow.querySelectorAll<HTMLElement>("[data-flow-step]");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: flow, start: "top 80%", end: "bottom 35%", scrub: 0.8 },
        });
        steps.forEach((step, index) => {
          tl.fromTo(
            step,
            { backgroundColor: "rgba(8,8,8,1)", color: "#f4efe5" },
            { backgroundColor: "rgba(216,173,79,1)", color: "#080808", duration: 1, ease: "none" },
            index * 0.6,
          );
        });
      });

      return () => splits.forEach((split) => split.revert());
    });

    // Interações de ponteiro só fazem sentido com mouse.
    mm.add(`${MOTION_OK} and ${DESKTOP}`, () => {
      const cleanups: Array<() => void> = [];

      gsap.utils.toArray<HTMLElement>("[data-tilt]").forEach((element) => {
        const strength = Number(element.dataset.tilt) || 8;
        gsap.set(element, { transformPerspective: 1000 });
        const rx = gsap.quickTo(element, "rotationX", { duration: 0.6, ease: "power3.out" });
        const ry = gsap.quickTo(element, "rotationY", { duration: 0.6, ease: "power3.out" });
        const move = (event: PointerEvent) => {
          const rect = element.getBoundingClientRect();
          const px = (event.clientX - rect.left) / rect.width - 0.5;
          const py = (event.clientY - rect.top) / rect.height - 0.5;
          ry(px * strength);
          rx(-py * strength);
          element.style.setProperty("--glare-x", `${(px + 0.5) * 100}%`);
          element.style.setProperty("--glare-y", `${(py + 0.5) * 100}%`);
        };
        const leave = () => {
          rx(0);
          ry(0);
        };
        element.addEventListener("pointermove", move);
        element.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          element.removeEventListener("pointermove", move);
          element.removeEventListener("pointerleave", leave);
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((element) => {
        const strength = Number(element.dataset.magnetic) || 0.25;
        const x = gsap.quickTo(element, "x", { duration: 0.5, ease: "power3.out" });
        const y = gsap.quickTo(element, "y", { duration: 0.5, ease: "power3.out" });
        const move = (event: PointerEvent) => {
          const rect = element.getBoundingClientRect();
          x((event.clientX - rect.left - rect.width / 2) * strength);
          y((event.clientY - rect.top - rect.height / 2) * strength);
        };
        const leave = () => {
          gsap.to(element, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)" });
        };
        element.addEventListener("pointermove", move);
        element.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          element.removeEventListener("pointermove", move);
          element.removeEventListener("pointerleave", leave);
        });
      });

      // Cursor: ponto preciso + anel com atraso.
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (dot && ring) {
        const dx = gsap.quickTo(dot, "x", { duration: 0.08, ease: "none" });
        const dy = gsap.quickTo(dot, "y", { duration: 0.08, ease: "none" });
        const rx = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3.out" });
        const ry = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3.out" });
        let visible = false;
        const move = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          if (!visible) {
            visible = true;
            gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
          }
          dx(event.clientX);
          dy(event.clientY);
          rx(event.clientX);
          ry(event.clientY);
          const interactive = (event.target as Element | null)?.closest("a, button, [role='tab'], [data-tilt]");
          ring.classList.toggle("is-active", Boolean(interactive));
        };
        const hide = () => {
          visible = false;
          gsap.to([dot, ring], { opacity: 0, duration: 0.3 });
        };
        window.addEventListener("pointermove", move, { passive: true });
        document.documentElement.addEventListener("pointerleave", hide);
        cleanups.push(() => {
          window.removeEventListener("pointermove", move);
          document.documentElement.removeEventListener("pointerleave", hide);
        });
      }

      return () => cleanups.forEach((cleanup) => cleanup());
    });

    // Recalcula posições quando as fontes e imagens terminam de carregar.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh).catch(() => undefined);

    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  });

  return (
    <>
      <div
        ref={progressRef}
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-gradient-to-r from-gold-dark via-gold to-gold-light motion-reduce:hidden"
        aria-hidden="true"
      />
      <div ref={dotRef} className="motion-cursor motion-cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="motion-cursor motion-cursor-ring" aria-hidden="true" />
    </>
  );
}
