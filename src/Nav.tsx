import { useEffect, useState } from "react";
import { useLang } from "./lang";
import { COMPANY, T, waLink, type Lang } from "./content";
import { navigate, usePath } from "./router";

const sections = ["services", "work", "about", "contact"] as const;

export default function Nav() {
  const { lang, setLang } = useLang();
  const path = usePath();
  const onHome = path === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goToSection = (id: string) => {
    setOpen(false);
    const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    if (onHome) {
      scroll();
    } else {
      navigate("/");
      // Wait for the home page to mount before scrolling.
      setTimeout(scroll, 60);
    }
  };

  const goToGallery = () => {
    setOpen(false);
    navigate("/gallery");
  };

  const link = (id: (typeof sections)[number]) => (
    <a
      key={id}
      href={`/#${id}`}
      onClick={(e) => {
        e.preventDefault();
        goToSection(id);
      }}
      className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
    >
      {T.nav[id][lang]}
    </a>
  );

  const LangBtn = ({ l }: { l: Lang }) => (
    <button
      type="button"
      onClick={() => setLang(l)}
      className={`rounded-md px-2 py-1 text-xs font-bold uppercase transition-colors ${
        lang === l ? "bg-brand text-ink" : "text-slate-400 hover:text-white"
      }`}
      aria-pressed={lang === l}
    >
      {l}
    </button>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open || !onHome
          ? "border-b border-white/10 bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <a
          href="/"
          className="flex items-center gap-2.5"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            if (onHome) window.scrollTo({ top: 0, behavior: "smooth" });
            else navigate("/");
          }}
        >
          <img src="/images/logo-mark.png" alt={COMPANY.name} className="h-10 w-auto" />
          <span className="hidden text-sm font-semibold tracking-tight text-white sm:block">
            UMY <span className="text-brand">Klussenbedrijf</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {sections.map(link)}
          <a
            href="/gallery"
            onClick={(e) => {
              e.preventDefault();
              goToGallery();
            }}
            className={`text-sm font-medium transition-colors hover:text-white ${
              path === "/gallery" ? "text-white" : "text-slate-300"
            }`}
          >
            {T.nav.gallery[lang]}
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-0.5 rounded-lg border border-white/10 p-0.5 sm:flex">
            <LangBtn l="nl" />
            <LangBtn l="en" />
          </div>
          <a
            href={waLink(T.hero.waMsg[lang])}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-brand-light md:inline-block"
          >
            {T.nav.cta[lang]}
          </a>
          <button
            type="button"
            className="md:hidden"
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="flex flex-col gap-1 border-t border-white/10 bg-ink/95 px-5 py-4 md:hidden">
          {sections.map((id) => (
            <a
              key={id}
              href={`/#${id}`}
              onClick={(e) => {
                e.preventDefault();
                goToSection(id);
              }}
              className="rounded-lg px-2 py-2.5 text-base font-medium text-slate-200 hover:bg-white/5"
            >
              {T.nav[id][lang]}
            </a>
          ))}
          <a
            href="/gallery"
            onClick={(e) => {
              e.preventDefault();
              goToGallery();
            }}
            className="rounded-lg px-2 py-2.5 text-base font-medium text-slate-200 hover:bg-white/5"
          >
            {T.nav.gallery[lang]}
          </a>
          <div className="mt-2 flex items-center gap-2 px-2">
            <span className="text-xs text-slate-500">Taal / Language:</span>
            <div className="flex items-center gap-0.5 rounded-lg border border-white/10 p-0.5">
              <LangBtn l="nl" />
              <LangBtn l="en" />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
