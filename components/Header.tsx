"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Diensten", href: "/diensten" },
  { label: "Waarom SMIT", href: "/#waarom-smit" },
  { label: "Projecten", href: "/#portfolio" },
  { label: "Klanten", href: "/#klanten" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    handler();
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      {/* Top bar */}
      <div className="bg-[#0f1f3d] text-white text-xs py-2.5 hidden md:block">
        <div className="max-w-[1360px] mx-auto px-[5%] min-[1360px]:px-[68px] flex justify-between items-center">
          <a href="tel:0629528454" className="flex gap-2 items-center font-semibold hover:text-blue-300 transition-colors">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-blue-300" aria-hidden="true">
              <path d="M4 3h4l2 5-3 2c1 3 4 6 7 7l2-3 5 2v4q0 2-4 1C10 20 3 13 3 6q0-3 1-3Z" />
            </svg>
            Bel ons: 06-29528454
          </a>
          <div className="flex gap-6 text-xs text-slate-200">
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-green-400" aria-hidden="true" />
              Snel ter plaatse in Kortenhoef e.o.
            </span>
            <span className="border-l border-white/25 pl-6">Gecertificeerd Vakmanschap</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <header
        onKeyDown={(event) => {
          if (menuOpen && event.key === "Escape") {
            setMenuOpen(false);
            toggle.current?.focus();
          }
        }}
        className={`sticky top-0 z-50 bg-white motion-safe:transition-shadow duration-300 text-navy [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-blue-600 ${
          scrolled ? "shadow-lg" : "shadow-sm"
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-[5%] min-[1360px]:px-[68px] flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0 mr-auto md:mr-0">
            <Image src="/logo-nieuw.png" alt="SMIT Installatie Techniek" width={180} height={55} className="w-[130px] lg:w-[180px] h-auto" priority />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-9">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-3 text-sm font-semibold hover:text-blue-700 after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:bg-brand-blue after:scale-x-0 motion-safe:after:transition-transform hover:after:scale-x-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="group flex items-center gap-4 bg-navy text-white text-sm font-semibold px-5 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Contact opnemen
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="motion-safe:transition-transform group-hover:translate-x-1" aria-hidden="true">
                <path d="M3 12h17m-7-7 7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            ref={toggle}
            className="md:hidden flex size-11 flex-col gap-1.5 items-center justify-center rounded-full bg-slate-100"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Menu"
          >
            <span className={`w-5 h-0.5 bg-current motion-safe:transition-transform ${menuOpen ? "translate-y-1 rotate-45" : ""}`} />
            <span className={`w-5 h-0.5 bg-current motion-safe:transition-transform ${menuOpen ? "-translate-y-1 -rotate-45" : ""}`} />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden absolute inset-x-0 top-full bg-white border-t border-gray-100 px-[5%] pb-5 shadow-xl max-h-[calc(100dvh-4rem)] overflow-auto">
            <nav className="flex flex-col gap-3 pt-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-gray-700 py-2 border-b border-gray-100"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-2 bg-[#0f1f3d] text-white text-sm font-semibold px-5 py-3 rounded-lg text-center"
                onClick={() => setMenuOpen(false)}
              >
                Contact opnemen
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
