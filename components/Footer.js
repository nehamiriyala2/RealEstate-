import Link from "next/link";
import Image from "next/image";
import { nav, company } from "@/lib/data";

export default function Footer() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`;
  return (
    <footer id="contact" className="scroll-mt-0 bg-ink text-white">
      <div className="container-x grid gap-14 py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div className="flex flex-col justify-between gap-14">
          <div>
            <p className="display max-w-lg text-[clamp(2rem,4.2vw,3.4rem)]">
              Every common person deserves a piece of land.
            </p>
            <address className="mt-8 not-italic leading-relaxed text-white/70">
              <span className="block text-white">{company.name}</span>
              {company.address.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline mt-5 inline-block pb-1 text-saffron"
            >
              Open in Google Maps
            </a>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="link-underline pb-1 text-white/80 hover:text-white">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="relative min-h-[320px] overflow-hidden rounded-3xl bg-moss-soft">
          <iframe
            title={`Map showing ${company.name} office`}
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 grayscale-[0.7] contrast-[1.05]"
          />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-start justify-between gap-4 py-7 text-sm text-white/50 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="relative block h-9 w-9 overflow-hidden rounded-full bg-white">
              <Image src="/logo.png" alt="" fill sizes="36px" className="object-cover" />
            </span>
            <span>&copy; {new Date().getFullYear()} {company.name}</span>
          </div>
          <span>{company.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
