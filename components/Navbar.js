"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav, company } from "@/lib/data";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("lenis-stopped", open);
    return () => document.documentElement.classList.remove("lenis-stopped");
  }, [open]);

  const light = !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/95 py-3 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl" : "py-5"
      }`}
    >
      <div className="container-x flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label={`${company.short} home`}>
          <span className="relative block h-12 w-12 overflow-hidden rounded-full bg-white ring-1 ring-black/5">
            <Image src="/logo.png" alt="" fill sizes="48px" className="object-cover" priority />
          </span>
          <span className={`display hidden text-xl transition-colors sm:block ${light || open ? "text-white" : "text-ink"}`}>
            {company.short}
          </span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Main">
          {nav.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`link-underline pb-1 text-[0.95rem] font-medium transition-colors ${
                  light ? "text-white" : "text-ink"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="#contact"
            className={`hidden rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-500 md:inline-block ${
              light ? "bg-white text-ink hover:bg-saffron hover:text-white" : "bg-ink text-white hover:bg-saffron"
            }`}
          >
            Visit our office
          </Link>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-12 w-12 place-items-center md:hidden"
          >
            <span className="relative block h-3 w-7">
              <span className={`absolute left-0 h-[2px] w-full transition-all duration-500 ${light ? "bg-white" : open ? "bg-white" : "bg-ink"} ${open ? "top-[5px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[2px] w-full transition-all duration-500 ${light ? "bg-white" : open ? "bg-white" : "bg-ink"} ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 90% 4%)" }}
            animate={{ clipPath: "circle(150% at 90% 4%)" }}
            exit={{ clipPath: "circle(0% at 90% 4%)" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 -z-10 flex flex-col justify-center bg-moss px-8 text-white md:hidden"
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile">
              {nav.map((n, i) => (
                <motion.div
                  key={n.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link href={n.href} onClick={() => setOpen(false)} className="display block py-2 text-5xl">
                    {n.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <p className="mt-12 text-sm leading-relaxed text-white/60">
              {company.address.join(", ")}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
