import { useLang } from "./lang";
import { COMPANY, T } from "./content";
import { InstagramIcon, TikTokIcon, FacebookIcon } from "./Icons";

export default function Footer() {
  const { lang } = useLang();

  return (
    <footer className="border-t border-white/10 bg-ink-soft">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <img src="/images/logo-mark.png" alt={COMPANY.name} className="h-10 w-auto" />
            <span className="text-sm font-semibold text-white">
              UMY <span className="text-brand">Klussenbedrijf</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-slate-400">{T.footer.tagline[lang]}</p>
          <p className="mt-2 text-sm italic text-brand-light">“{COMPANY.slogan[lang]}”</p>
        </div>

        <div className="text-sm text-slate-400">
          <div className="font-semibold text-white">{T.nav.contact[lang]}</div>
          <a href={`tel:+${COMPANY.phoneIntl}`} className="mt-3 block hover:text-white">{COMPANY.phoneDisplay}</a>
          <a href={`mailto:${COMPANY.email}`} className="mt-1 block break-all hover:text-white">{COMPANY.email}</a>
          <div className="mt-1">{COMPANY.address}</div>
          <div className="mt-1 text-slate-500">KVK {COMPANY.kvk}</div>
        </div>

        <div>
          <div className="text-sm font-semibold text-white">Social</div>
          <div className="mt-3 flex gap-3">
            {[
              { href: COMPANY.socials.instagram, Icon: InstagramIcon, label: "Instagram" },
              { href: COMPANY.socials.tiktok, Icon: TikTokIcon, label: "TikTok" },
              { href: COMPANY.socials.facebook, Icon: FacebookIcon, label: "Facebook" },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-brand/50 hover:bg-brand/10 hover:text-brand"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {COMPANY.name}. {T.footer.rights[lang]}
      </div>
    </footer>
  );
}
