"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#quienes-somos", label: "Quiénes somos" },
  { href: "#paquetes", label: "Paquetes" },
  { href: "#galeria", label: "Galería" },
  { href: "#resenas", label: "Reseñas" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-charcoal-950/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="container-tight flex h-16 items-center justify-between sm:h-20">
        <a href="#inicio" className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full bg-ember shadow-[0_0_12px_#FF5C00]" />
          <span className="font-display text-xl tracking-wide text-white sm:text-2xl">
            ESCUADRÓN<span className="text-ember"> PAINTBALL</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium uppercase tracking-wider text-white/70 transition-colors hover:text-ember"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contacto" className="btn-primary !px-5 !py-2.5 !text-base">
              Reservá
            </a>
          </li>
        </ul>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center text-white md:hidden"
          aria-label="Abrir menú"
          aria-expanded={open}
        >
          <div className="space-y-1.5">
            <span
              className={`block h-0.5 w-6 bg-current transition-transform ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-current transition-opacity ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-current transition-transform ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/10 bg-charcoal-950/95 backdrop-blur-md md:hidden">
          <ul className="container-tight flex flex-col py-4">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm font-medium uppercase tracking-wider text-white/80 hover:text-ember"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Reservá tu turno
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
