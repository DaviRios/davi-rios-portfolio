"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { DESKTOP, MOTION_OK, gsap, useGSAP } from "@/components/motion/gsap";
import { projects, type Project } from "./content";
import type { DiagramKind, Dictionary, ProjectCopy } from "./i18n";

type Copy = Dictionary["projects"];
type LocalizedProject = Project & ProjectCopy;

function ArchitectureVisual({ nodes }: { nodes: readonly string[] }) {
  return (
    <div className="relative grid min-h-[300px] place-items-center overflow-hidden bg-[#11100e] p-6 sm:min-h-[390px] sm:p-10">
      <span className="absolute inset-x-[10%] top-1/2 h-px bg-gold/30" aria-hidden="true">
        <span className="flow-dot flow-dot-x" />
        <span className="flow-dot flow-dot-x [animation-delay:1.6s]" />
      </span>
      <span className="absolute top-[12%] bottom-[12%] left-1/2 w-px bg-gold/15" aria-hidden="true">
        <span className="flow-dot flow-dot-y [animation-delay:.8s]" />
      </span>
      <span className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgb(216_173_79/0.14)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" aria-hidden="true" />
      <div className="relative grid w-full max-w-[670px] grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {nodes.map((node, index) => (
          <div data-node className="group relative flex min-h-28 flex-col justify-between border border-gold/35 bg-ink p-4 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_0_30px_rgb(216_173_79/0.18)] sm:min-h-36" key={node}>
            <span className="text-[0.62rem] font-bold tracking-[0.14em] text-gold uppercase">0{index + 1}</span>
            <strong className="max-w-[10ch] font-serif text-[clamp(1.15rem,2vw,1.65rem)] leading-tight font-normal text-paper">{node}</strong>
            {index < nodes.length - 1 && (
              <span className="absolute top-1/2 -right-[1.05rem] z-10 hidden -translate-y-1/2 text-gold sm:block" aria-hidden="true">→</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectPreview({ project, copy }: { project: LocalizedProject; copy: Copy }) {
  if (project.image) {
    return (
      <div className="group relative aspect-[16/9] overflow-hidden bg-[#12110f]">
        <div data-preview-image className="absolute inset-0">
        <Image
          className="object-cover object-top transition duration-700 ease-out group-hover:scale-[1.025]"
          src={project.image}
          alt={project.imageAlt ?? ""}
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          priority={project.id === "orvian"}
        />
        </div>
        <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_40%,rgb(245_217_136/0.12)_50%,transparent_60%)] bg-[length:250%_100%] bg-[position:120%_0] transition-[background-position] duration-1000 ease-out group-hover:bg-[position:-20%_0]" aria-hidden="true" />
        <span className="pointer-events-none absolute inset-0 border border-white/10" aria-hidden="true" />
      </div>
    );
  }

  return <ArchitectureVisual nodes={copy.nodes[project.visual as DiagramKind]} />;
}

function ProjectLinks({ project, copy }: { project: LocalizedProject; copy: Copy }) {
  if (!project.liveUrl && !project.repoUrl) {
    return <p className="mt-8 text-xs tracking-[0.1em] text-soft uppercase">{copy.confidential}</p>;
  }

  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {project.liveUrl && (
        <a data-magnetic="0.25" className="inline-flex items-center gap-4 bg-paper px-4 py-3 text-xs font-extrabold tracking-[0.1em] text-ink uppercase transition-colors hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold" href={project.liveUrl} target="_blank" rel="noreferrer">
          {copy.viewProject} <span aria-hidden="true">↗</span>
        </a>
      )}
      {project.repoUrl && (
        <a data-magnetic="0.25" className="inline-flex items-center gap-4 border border-gold/55 px-4 py-3 text-xs font-bold tracking-[0.1em] text-gold-light uppercase transition-colors hover:border-gold hover:bg-gold/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold" href={project.repoUrl} target="_blank" rel="noreferrer">
          {copy.viewCode} <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );
}

export function Projects({ copy }: { copy: Copy }) {
  const items: LocalizedProject[] = projects.map((project) => {
    const text = copy.items[project.id];
    return { ...project, ...text, stack: text.stack ?? project.stack };
  });
  const [activeId, setActiveId] = useState(projects[0].id);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const selected = items.find((project) => project.id === activeId) ?? items[0];
  const panel = useRef<HTMLElement>(null);
  const tilt = useRef<{ rx: (value: number) => void; ry: (value: number) => void } | null>(null);

  // Troca de case: cortina na prévia, texto em cascata e nós da arquitetura.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        const find = (selector: string) => gsap.utils.toArray<HTMLElement>(selector, panel.current);
        const image = find("[data-preview-image]");
        const nodes = find("[data-node]");

        tl.fromTo(find("[data-preview]"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "expo.inOut" })
          .from(find("[data-panel-item]"), { autoAlpha: 0, y: 30, stagger: 0.07, duration: 0.9 }, 0.3)
          .from(find("[data-chip]"), { autoAlpha: 0, x: -12, stagger: 0.04, duration: 0.5 }, 0.7);
        if (image.length) tl.from(image, { scale: 1.18, duration: 1.6 }, 0.15);
        if (nodes.length) {
          tl.from(nodes, { autoAlpha: 0, y: 40, rotationX: -50, transformPerspective: 700, stagger: 0.09, duration: 1 }, 0.35);
        }
      });
      mm.add(`${MOTION_OK} and ${DESKTOP}`, () => {
        const target = panel.current?.querySelector("[data-preview]");
        if (!target) return;
        gsap.set(target, { transformPerspective: 1200 });
        tilt.current = {
          rx: gsap.quickTo(target, "rotationX", { duration: 0.7, ease: "power3.out" }),
          ry: gsap.quickTo(target, "rotationY", { duration: 0.7, ease: "power3.out" }),
        };
        return () => {
          tilt.current = null;
        };
      });
    },
    { scope: panel, dependencies: [selected.id], revertOnUpdate: true },
  );

  function tiltPreview(event: React.PointerEvent<HTMLDivElement>) {
    if (!tilt.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    tilt.current.ry(((event.clientX - rect.left) / rect.width - 0.5) * 5);
    tilt.current.rx(-((event.clientY - rect.top) / rect.height - 0.5) * 5);
  }

  function resetPreview() {
    tilt.current?.rx(0);
    tilt.current?.ry(0);
  }

  function selectFromKeyboard(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;

    event.preventDefault();
    const last = projects.length - 1;
    const next = event.key === "Home"
      ? 0
      : event.key === "End"
        ? last
        : event.key === "ArrowDown" || event.key === "ArrowRight"
          ? (index + 1) % projects.length
          : (index - 1 + projects.length) % projects.length;

    setActiveId(projects[next].id);
    buttons.current[next]?.focus();
  }

  return (
    <section className="px-4 py-[clamp(7rem,12vw,12rem)] sm:px-6 md:px-[6vw]" id="cases">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-[clamp(4rem,8vw,7rem)] grid grid-cols-1 gap-7 lg:grid-cols-[0.6fr_1.4fr] lg:items-end">
          <p className="m-0 text-xs font-bold tracking-[0.16em] text-gold uppercase">{copy.eyebrow}</p>
          <div>
            <h2 data-split className="m-0 max-w-[16ch] font-serif text-[clamp(3rem,7vw,7rem)] leading-[0.9] font-normal tracking-[-0.055em]">{copy.title}</h2>
            <p data-reveal className="mt-7 max-w-[68ch] text-lg leading-relaxed text-[#bcb5aa]">{copy.intro}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 border-y border-gold/30 lg:grid-cols-[minmax(250px,0.62fr)_minmax(0,1.38fr)]">
          <div className="grid grid-cols-2 border-b border-gold/30 lg:block lg:border-r lg:border-b-0" role="tablist" aria-label={copy.tablist} aria-orientation="vertical" data-stagger>
            {items.map((project, index) => {
              const active = project.id === selected.id;
              return (
                <button
                  className={`group relative min-h-28 border-r border-b border-gold/20 lg:w-full p-4 text-left transition-colors last:border-b-0 even:border-r-0 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-gold lg:min-h-24 lg:border-r-0 lg:p-5 ${active ? "bg-gold text-ink" : "bg-transparent text-paper hover:bg-gold/[0.06]"}`}
                  key={project.id}
                  id={`project-tab-${project.id}`}
                  role="tab"
                  aria-selected={active}
                  aria-controls={`project-panel-${project.id}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setActiveId(project.id)}
                  onKeyDown={(event) => selectFromKeyboard(event, index)}
                  ref={(element) => { buttons.current[index] = element; }}
                  type="button"
                >
                  <span className={`block text-[0.62rem] font-bold tracking-[0.14em] uppercase ${active ? "text-ink/65" : "text-gold"}`}>{project.index} · {project.category.split(" · ")[0]}</span>
                  <span className="mt-2 block font-serif text-[clamp(1rem,2vw,1.4rem)] leading-tight">{project.title}</span>
                  <span className={`absolute top-0 bottom-0 left-0 w-[3px] origin-top bg-ink transition-transform duration-500 ${active ? "scale-y-100" : "scale-y-0"}`} aria-hidden="true" />
                  <span className={`absolute right-4 bottom-4 transition-transform group-hover:translate-x-1 ${active ? "opacity-100" : "opacity-40"}`} aria-hidden="true">→</span>
                </button>
              );
            })}
          </div>

          <article ref={panel} className="min-w-0 bg-[#0b0b0a]" id={`project-panel-${selected.id}`} key={selected.id} role="tabpanel" aria-labelledby={`project-tab-${selected.id}`} tabIndex={0}>
            <div data-preview className="overflow-hidden" onPointerMove={tiltPreview} onPointerLeave={resetPreview}>
              <ProjectPreview project={selected} copy={copy} />
            </div>
            <div className="p-[clamp(1.5rem,5vw,4.5rem)]">
              <p data-panel-item className="m-0 text-xs font-bold tracking-[0.16em] text-gold uppercase">{selected.category}</p>
              <h3 data-panel-item className="mt-4 max-w-[14ch] font-serif text-[clamp(2.7rem,6vw,6.5rem)] leading-[0.88] font-normal tracking-[-0.055em]">{selected.title}</h3>
              <p data-panel-item className="mt-7 max-w-[72ch] text-[clamp(1.05rem,1.5vw,1.3rem)] leading-relaxed text-[#d5cec2]">{selected.summary}</p>

              <div data-panel-item className="mt-10 grid grid-cols-1 gap-8 border-t border-gold/25 pt-8 md:grid-cols-2">
                <div>
                  <h4 className="text-xs font-bold tracking-[0.14em] text-gold uppercase">{copy.problem}</h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#aaa49a]">{selected.challenge}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold tracking-[0.14em] text-gold uppercase">{copy.decision}</h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#aaa49a]">{selected.solution}</p>
                </div>
              </div>

              <p data-panel-item className="mt-8 border-l-2 border-gold bg-gold/[0.055] px-5 py-4 font-serif text-[clamp(1.05rem,2vw,1.45rem)] text-gold-light">{selected.proof}</p>
              <ul className="mt-8 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-[0.68rem] font-bold tracking-[0.11em] text-[#c5beb2] uppercase" aria-label={`${copy.technologiesOf} ${selected.title}`}>
                {selected.stack.map((item) => <li data-chip className="before:mr-2 before:text-gold before:content-['◆']" key={item}>{item}</li>)}
              </ul>
              <ProjectLinks project={selected} copy={copy} />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
