import Link from "next/link";
import Image from "next/image";
import { nav, company } from "@/lib/data";
import { Reveal } from "@/components/ui";

export default function Footer() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`;
  return (
    <footer id="contact" className="relative overflow-hidden border-t-2 border-orange/80 bg-cream text-charcoal">
      <Reveal y={20} className="container-x pb-10 pt-12 md:pt-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3.5" aria-label={`${company.short} home`}>
              <span className="relative block h-14 w-14 overflow-hidden rounded-full bg-white ring-2 ring-gold/70">
                <Image src="/logo.png" alt="" fill sizes="56px" className="object-cover" />
              </span>
              <span className="display text-3xl">{company.short}</span>
            </Link>
            <p className="display mt-5 max-w-sm text-[clamp(1.6rem,2.4vw,2.1rem)] leading-[1.15] text-charcoal">
              Every common person deserves a <em>piece of land.</em>
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-deep">Explore</h2>
              <ul className="mt-4 space-y-2">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="link-underline pb-0.5 text-charcoal/80 hover:text-orange-deep">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-deep">Visit us</h2>
              <address className="mt-4 space-y-1 not-italic leading-relaxed text-charcoal/80">
                <span className="block text-charcoal">{company.name}</span>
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
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline pb-0.5 text-charcoal/80 hover:text-orange-deep">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-deep">Find the office</h2>
              <div className="relative mt-4 aspect-[16/10] overflow-hidden bg-sand">
                <iframe
                  title={`Map showing ${company.name} office`}
                  src={mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0 grayscale-[0.8] contrast-[1.05]"
                />
              </div>
              <a href={mapLink} target="_blank" rel="noopener noreferrer" className="link-underline mt-3 inline-block pb-0.5 text-sm text-orange-deep">
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="border-t border-charcoal/10">
        <div className="container-x flex flex-col items-start justify-between gap-3 py-4 text-sm text-charcoal/65 sm:flex-row sm:items-center">
          <span>&copy; {new Date().getFullYear()} {company.name} All rights reserved.</span>
          <span>{company.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
