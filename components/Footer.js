import Link from "next/link";
import Image from "next/image";
import { nav, company } from "@/lib/data";
import { Reveal } from "@/components/ui";

export default function Footer() {
  const fullAddress = `${company.name}, ${company.address.join(", ")}`;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;
  return (
    <footer id="contact" className="relative overflow-hidden border-t-2 border-gold dark-band bg-ink text-ivory">
      <Reveal y={20} className="container-x pb-10 pt-12 md:pt-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3.5" aria-label={`${company.short} home`}>
              <span className="relative block h-14 w-14 overflow-hidden rounded-full bg-white ring-2 ring-gold/70">
                <Image src="/logo.png" alt="" fill sizes="56px" className="object-cover" />
              </span>
              <span className="display text-3xl">{company.short}</span>
            </Link>
            <p className="display mt-6 max-w-md text-[clamp(2rem,3.2vw,2.9rem)] font-medium leading-[1.12] text-ivory">
              Every common person deserves a <em className="font-semibold text-gold-light">piece of land.</em>
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Explore</h2>
              <ul className="mt-4 space-y-2">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="link-underline pb-0.5 text-ivory/90 hover:text-white">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Visit us</h2>
              <address className="mt-4 space-y-1 not-italic leading-relaxed text-ivory/90">
                <span className="block text-ivory">{company.name}</span>
                {company.address.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </address>
              {company.phone && (
                <p className="mt-4"><a href={`tel:${company.phone}`} className="link-underline pb-0.5">{company.phone}</a></p>
              )}
              {company.email && (
                <p className="mt-1"><a href={`mailto:${company.email}`} className="link-underline pb-0.5">{company.email}</a></p>
              )}
              {company.socials.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                  {company.socials.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline pb-0.5 text-ivory/90 hover:text-white">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Find the office</h2>
              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${fullAddress} in Google Maps (opens in a new tab)`}
                className="group relative mt-4 block aspect-[16/10] overflow-hidden rounded-lg border border-gold/40 bg-walnut shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)]"
              >
                <iframe
                  title={`Map showing ${company.name} office`}
                  src={mapSrc}
                  loading="lazy"
                  tabIndex={-1}
                  referrerPolicy="no-referrer-when-downgrade"
                  className="pointer-events-none absolute inset-0 h-full w-full border-0"
                />
                <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/10 to-transparent p-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="text-sm font-medium text-white">Open in Google Maps &rarr;</span>
                </span>
              </a>
              <p className="mt-3 text-sm leading-snug text-ivory/90">{fullAddress}</p>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="border-t border-ivory/15">
        <div className="container-x flex flex-col items-start justify-between gap-3 py-4 text-sm text-ivory/85 sm:flex-row sm:items-center">
          <span>&copy; {new Date().getFullYear()} {company.name} All rights reserved.</span>
          <span>{company.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
