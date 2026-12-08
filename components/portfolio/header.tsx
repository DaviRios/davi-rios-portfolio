import { locales, localeMeta, type Dictionary, type Locale } from "./i18n";

export function Header({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const { nav } = dict.header;
  const navigation = [
    [nav.projects, "#cases"],
    [nav.experience, "#experiencia"],
    [nav.stack, "#habilidades"],
    [nav.about, "#sobre"],
    [nav.contact, "#contato"],
  ] as const;

  return (
    <header data-autohide className="sticky top-0 z-50 flex min-h-[68px] items-center justify-between border-b border-gold/25 bg-ink/[0.88] px-4 backdrop-blur-xl sm:px-6 md:min-h-[78px] md:px-[5vw]">
      <a className="group inline-flex items-center gap-3" href="#inicio" aria-label={dict.header.home}>
        <span className="grid size-10 place-items-center rounded-full border border-gold font-serif text-[1.4rem] text-gold-light transition-transform duration-300 group-hover:rotate-[-8deg]">
          D
        </span>
        <span className="leading-none">
          <strong className="block font-serif text-base font-medium">Davi Rios</strong>
          <small className="mt-1 block text-[0.6rem] font-bold tracking-[0.2em] text-gold uppercase">
            Full Stack Engineer
          </small>
        </span>
      </a>

      <div className="flex items-center gap-4 sm:gap-6 md:gap-[clamp(1.2rem,2.5vw,2.4rem)]">
        <nav className="flex items-center gap-4 font-serif text-[0.95rem] tracking-[-0.01em] text-[#d0c9bd] sm:gap-6 md:gap-[clamp(1.2rem,3vw,2.8rem)] md:text-[1.05rem]" aria-label={dict.header.navLabel}>
          {navigation.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={`${href === "#contato" ? "block max-[369px]:hidden" : href === "#cases" ? "hidden sm:block" : "hidden md:block"} relative pb-0.5 transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-gold-light hover:after:scale-x-100 focus-visible:after:scale-x-100 focus-visible:text-gold-light focus-visible:outline-none`}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Troca de idioma: links reais (recarregam a página) para cada rota estática. */}
        <div className="flex items-center border border-gold/30 font-sans text-[0.62rem] font-bold tracking-[0.14em]" role="group" aria-label={dict.header.languageLabel}>
          {locales.map((code) => {
            const active = code === locale;
            return (
              <a
                key={code}
                href={localeMeta[code].path}
                hrefLang={localeMeta[code].htmlLang}
                lang={localeMeta[code].htmlLang}
                aria-current={active ? "true" : undefined}
                title={localeMeta[code].name}
                className={`px-2 py-1.5 transition-colors duration-200 sm:px-2.5 ${active ? "bg-gold text-ink" : "text-soft hover:bg-gold/10 hover:text-gold-light"} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold`}
              >
                <span aria-hidden="true">{localeMeta[code].label}</span>
                <span className="sr-only">{localeMeta[code].name}</span>
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
}
