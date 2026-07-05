import { useLang } from "./lang";
import { useReveal } from "./useReveal";
import { COMPANY, SERVICES, GALLERY, T, waLink } from "./content";
import Nav from "./Nav";
import Footer from "./Footer";
import BeforeAfter from "./BeforeAfter";
import { navigate } from "./router";
import {
  ServiceIcon,
  WhatsAppIcon,
  PhoneIcon,
  MailIcon,
  PinIcon,
  ArrowIcon,
  CheckIcon,
} from "./Icons";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center text-sm font-semibold uppercase tracking-wider text-brand">
      {children}
    </span>
  );
}

export default function App() {
  const { lang } = useLang();
  useReveal();

  return (
    <div id="top">
      <Nav />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-brand/15 blur-[130px]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(52,179,241,0.12),transparent_55%)]" />
        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-36 md:pt-44">
          <div className="reveal mx-auto max-w-3xl text-center">
            <img src="/images/logo-mark.png" alt={COMPANY.name} className="mx-auto mb-8 h-24 w-auto md:h-28" />
            <Eyebrow>{T.hero.eyebrow[lang]}</Eyebrow>
            <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-6xl">
              {T.hero.title[lang]}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-300">{T.hero.sub[lang]}</p>
            <p className="mt-4 text-base font-medium italic text-brand-light">“{COMPANY.slogan[lang]}”</p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={waLink(T.hero.waMsg[lang])}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-base font-semibold text-ink transition-all hover:bg-brand-light hover:shadow-[0_0_30px_-5px] hover:shadow-brand/60 sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5" />
                {T.hero.ctaPrimary[lang]}
              </a>
              <a
                href="#work"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/5 sm:w-auto"
              >
                {T.hero.ctaSecondary[lang]}
                <ArrowIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="scroll-mt-20 border-t border-white/5 bg-ink-soft py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <div className="reveal max-w-2xl">
            <Eyebrow>{T.services.eyebrow[lang]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              {T.services.title[lang]}
            </h2>
            <p className="mt-4 text-lg text-slate-400">{T.services.sub[lang]}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((svc, i) => (
              <div
                key={svc.icon}
                className="reveal group rounded-2xl border border-white/10 bg-ink-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_10px_40px_-15px] hover:shadow-brand/40"
                style={{ animationDelay: `${(i % 4) * 70}ms` }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-ink">
                  <ServiceIcon name={svc.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{svc.title[lang]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{svc.desc[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORK / BEFORE-AFTER */}
      <section id="work" className="scroll-mt-20 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <div className="reveal max-w-2xl">
            <Eyebrow>{T.work.eyebrow[lang]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              {T.work.title[lang]}
            </h2>
            <p className="mt-4 text-lg text-slate-400">{T.work.sub[lang]}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY.map((item, i) => (
              <div key={item.before} className="reveal" style={{ animationDelay: `${(i % 4) * 70}ms` }}>
                <BeforeAfter
                  before={item.before}
                  after={item.after}
                  beforeLabel={T.work.before[lang]}
                  afterLabel={T.work.after[lang]}
                  caption={item.label[lang]}
                />
              </div>
            ))}
          </div>

          <div className="reveal mt-10 flex justify-center">
            <a
              href="/gallery"
              onClick={(e) => {
                e.preventDefault();
                navigate("/gallery");
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/5"
            >
              {T.gallery.viewAll[lang]}
              <ArrowIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-20 border-y border-white/5 bg-ink-soft py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
          <div className="reveal">
            <Eyebrow>{T.about.eyebrow[lang]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              {T.about.title[lang]}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">{T.about.body[lang]}</p>
            <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {T.about.points[lang].map((p) => (
                <li key={p} className="flex items-center gap-3 text-slate-200">
                  <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-brand/15 text-brand">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <span className="text-[15px] font-medium">{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal grid grid-cols-2 gap-4">
            <img src="/images/reno-2.png" alt="" className="aspect-[3/4] w-full rounded-2xl border border-white/10 object-cover" />
            <img src="/images/bathroom-after.png" alt="" className="mt-8 aspect-[3/4] w-full rounded-2xl border border-white/10 object-cover" />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-20 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <div className="reveal mx-auto max-w-2xl text-center">
            <Eyebrow>{T.contact.eyebrow[lang]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              {T.contact.title[lang]}
            </h2>
            <p className="mt-4 text-lg text-slate-400">{T.contact.sub[lang]}</p>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-3">
            <a
              href={waLink(T.contact.waMsg[lang])}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-ink-card p-7 text-center transition-all hover:-translate-y-1 hover:border-brand/40"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <WhatsAppIcon className="h-6 w-6" />
              </span>
              <span className="font-semibold text-white">{T.contact.whatsapp[lang]}</span>
              <span className="text-sm text-slate-400">{COMPANY.phoneDisplay}</span>
            </a>
            <a
              href={`tel:+${COMPANY.phoneIntl}`}
              className="reveal flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-ink-card p-7 text-center transition-all hover:-translate-y-1 hover:border-brand/40"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <PhoneIcon className="h-6 w-6" />
              </span>
              <span className="font-semibold text-white">{T.contact.call[lang]}</span>
              <span className="text-sm text-slate-400">{COMPANY.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="reveal flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-ink-card p-7 text-center transition-all hover:-translate-y-1 hover:border-brand/40"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <MailIcon className="h-6 w-6" />
              </span>
              <span className="font-semibold text-white">{T.contact.emailUs[lang]}</span>
              <span className="break-all text-sm text-slate-400">{COMPANY.email}</span>
            </a>
          </div>

          {/* Company details */}
          <div className="reveal mx-auto mt-6 max-w-4xl rounded-2xl border border-white/10 bg-ink-card p-7">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              {T.contact.detailsTitle[lang]}
            </h3>
            <div className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <PinIcon className="mt-0.5 h-5 w-5 flex-none text-brand" />
                <div>
                  <div className="text-xs uppercase tracking-wide text-slate-500">{T.contact.addressLabel[lang]}</div>
                  <div className="text-[15px] text-slate-200">{COMPANY.address}</div>
                </div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wide text-slate-500">{COMPANY.name}</div>
                <div className="text-[15px] text-slate-200">{COMPANY.owner}</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wide text-slate-500">{T.contact.kvkLabel[lang]}</div>
                <div className="text-[15px] text-slate-200">{COMPANY.kvk}</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wide text-slate-500">{T.contact.vestLabel[lang]}</div>
                <div className="text-[15px] text-slate-200">{COMPANY.vestigingsnummer}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />

      {/* Floating WhatsApp */}
      <a
        href={waLink(T.hero.waMsg[lang])}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/40 transition-transform hover:scale-110"
      >
        <WhatsAppIcon className="h-7 w-7" />
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30" />
      </a>
    </div>
  );
}
