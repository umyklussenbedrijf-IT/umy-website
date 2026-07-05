import { useEffect, useState, useCallback } from "react";
import { useLang } from "./lang";
import { T } from "./content";
import Nav from "./Nav";
import Footer from "./Footer";
import { navigate } from "./router";
import { fetchDriveImages, driveImageUrl, driveConfigured, type DriveImage } from "./drive";
import { ArrowIcon } from "./Icons";

type State =
  | { status: "loading" }
  | { status: "error" }
  | { status: "empty" }
  | { status: "ready"; images: DriveImage[] };

export default function Gallery() {
  const { lang } = useLang();
  const [state, setState] = useState<State>({ status: "loading" });
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    if (!driveConfigured) {
      setState({ status: "empty" });
      return;
    }
    fetchDriveImages()
      .then((images) => {
        if (!alive) return;
        setState(images.length ? { status: "ready", images } : { status: "empty" });
      })
      .catch(() => alive && setState({ status: "error" }));
    return () => {
      alive = false;
    };
  }, []);

  const images = state.status === "ready" ? state.images : [];

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (d: number) => setActive((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, close, step]);

  return (
    <div id="top">
      <Nav />

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-brand/15 blur-[130px]" />
        <div className="relative mx-auto max-w-6xl px-5 pb-8 pt-32 md:pt-40">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-white"
          >
            <ArrowIcon className="h-4 w-4 rotate-180" />
            {T.gallery.back[lang]}
          </a>
          <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-brand">
            {T.gallery.eyebrow[lang]}
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">
            {T.gallery.title[lang]}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-400">{T.gallery.sub[lang]}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24 pt-4">
        {state.status === "loading" && (
          <div className="py-24 text-center text-slate-400">{T.gallery.loading[lang]}</div>
        )}
        {state.status === "error" && (
          <div className="py-24 text-center text-slate-400">{T.gallery.error[lang]}</div>
        )}
        {state.status === "empty" && (
          <div className="py-24 text-center text-slate-400">{T.gallery.empty[lang]}</div>
        )}

        {state.status === "ready" && (
          <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
            {images.map((img, i) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setActive(i)}
                className="group block w-full overflow-hidden rounded-xl border border-white/10 bg-ink-card"
              >
                <img
                  src={driveImageUrl(img.id, 800)}
                  alt=""
                  loading="lazy"
                  className="w-full transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </button>
            ))}
          </div>
        )}
      </section>

      <Footer />

      {/* Lightbox */}
      {active !== null && images[active] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            type="button"
            aria-label="Close"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            onClick={close}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous"
                className="absolute left-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:left-6"
                onClick={(e) => { e.stopPropagation(); step(-1); }}
              >
                <ArrowIcon className="h-5 w-5 rotate-180" />
              </button>
              <button
                type="button"
                aria-label="Next"
                className="absolute right-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:right-6"
                onClick={(e) => { e.stopPropagation(); step(1); }}
              >
                <ArrowIcon className="h-5 w-5" />
              </button>
            </>
          )}

          <img
            src={driveImageUrl(images[active].id, 1600)}
            alt=""
            className="max-h-[88vh] max-w-[92vw] rounded-lg object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
