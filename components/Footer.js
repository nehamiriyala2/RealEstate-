import Link from "next/link";
import Image from "next/image";
import { nav, company } from "@/lib/data";

export default function Footer() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`;
  return (
    <footer id="contact" className="relative overflow-hidden bg-forest-deep text-ivory">
      <div className="container-x pt-20 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3.5" aria-label={`${company.short} home`}>
              <span className="relative block h-14 w-14 overflow-hidden rounded-full bg-white ring-2 ring-gold/70">
                <Image src="/logo.png" alt="" fill sizes="56px" className="object-cover" />
              </span>
              <span className="display text-3xl">{company.short}</span>
            </Link>
            <p className="display mt-8 max-w-md text-[clamp(1.9rem,3vw,2.7rem)] leading-[1.1] text-ivory">
              Every common person deserves a <em>piece of land.</em>
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="text-sm font-medium text-gold">Explore</h2>
              <ul className="mt-5 space-y-3">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="link-underline pb-0.5 text-ivory/80 hover:text-ivory">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-medium text-gold">Visit us</h2>
              <address className="mt-5 space-y-1 not-italic leading-relaxed text-ivory/80">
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
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline pb-0.5 text-ivory/80 hover:text-ivory">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <h2 className="text-sm font-medium text-gold">Find the office</h2>
              <div className="relative mt-5 aspect-[4/3] overflow-hidden bg-forest">
                <iframe
                  title={`Map showing ${company.name} office`}
                  src={mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0 grayscale-[0.8] contrast-[1.05]"
                />
              </div>
              <a href={mapLink} target="_blank" rel="noopener noreferrer" className="link-underline mt-3 inline-block pb-0.5 text-sm text-gold">
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* Oversized wordmark, a nod to editorial real estate sites */}
        <p
          aria-hidden="true"
          className="display mt-20 select-none whitespace-nowrap text-center text-[clamp(4rem,18.5vw,19rem)] leading-[0.8] text-ivory/[0.07]"
        >
          SH INFRA
        </p>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-x flex flex-col items-start justify-between gap-3 py-6 text-sm text-ivory/60 sm:flex-row sm:items-center">
          <span>&copy; {new Date().getFullYear()} {company.name} All rights reserved.</span>
          <span>{company.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
