"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav, company } from "@/lib/data";
import { Arrow } from "@/components/ui";

export default function Header() {
  const pathname = usePathname();
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setCompact(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("lenis-stopped", open);
    return () => document.documentElement.classList.remove("lenis-stopped");
  }, [open]);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`sticky top-0 z-50 border-b-2 border-orange/80 bg-ivory text-charcoal transition-[padding,box-shadow] duration-500 ${
        compact ? "py-2.5 shadow-[0_10px_30px_-18px_rgba(48,44,40,0.3)]" : "py-4"
      }`}
    >
      <div className="container-x flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3.5" aria-label={`${company.short} home`}>
          <span className="relative block h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white ring-2 ring-gold/70">
            <Image src="/logo.png" alt="" fill sizes="48px" className="object-cover" priority />
          </span>
          <span className="leading-none">
            <span className="display block text-[1.7rem] tracking-[-0.01em]">SH Infra</span>
            <span className="mt-1 hidden text-[0.72rem] tracking-[0.14em] text-charcoal/60 sm:block">
              Projects Pvt. Ltd.
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              className="link-underline relative pb-1 text-[0.95rem] text-charcoal/80 transition-colors hover:text-orange-deep aria-[current=page]:text-orange-deep"
            >
              {n.label}
              {isActive(n.href) && (
                <motion.span
                  layoutId="nav-dot"
                  className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-orange"
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/projects"
            className="group hidden items-center gap-2.5 rounded-full bg-orange py-2.5 pl-6 pr-2.5 text-sm font-medium text-white transition-colors duration-500 hover:bg-orange-deep md:inline-flex"
          >
            Explore Projects
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-ivory transition-transform duration-500 group-hover:-rotate-45">
              <Arrow className="h-4 w-4" />
            </span>
          </Link>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-12 w-12 place-items-center lg:hidden"
          >
            <span className="relative block h-3 w-7">
              <span className={`absolute left-0 h-px w-full bg-charcoal transition-all duration-500 ${open ? "top-[6px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-full bg-charcoal transition-all duration-500 ${open ? "top-[6px] -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 top-[72px] flex flex-col justify-between bg-ivory px-6 pb-10 pt-10 lg:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {nav.map((n, i) => (
                <motion.div
                  key={n.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-charcoal/10"
                >
                  <Link
                    href={n.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(n.href) ? "page" : undefined}
                    className="display flex items-baseline justify-between py-4 text-[2.6rem] text-charcoal aria-[current=page]:text-orange"
                  >
                    {n.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div>
              <Link
                href="/projects"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-3 rounded-full bg-orange py-3 pl-7 pr-3 font-medium text-white"
              >
                Explore Projects
                <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-ivory">
                  <Arrow className="h-4 w-4" />
                </span>
              </Link>
              <p className="mt-6 text-sm leading-relaxed text-charcoal/60">{company.address.join(", ")}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
