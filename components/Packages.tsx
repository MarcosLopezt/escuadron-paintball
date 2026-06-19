"use client";

import { motion } from "framer-motion";

type Pkg = {
  name: string;
  tagline: string;
  price: string;
  priceNote: string;
  duration: string;
  features: string[];
  popular?: boolean;
};

const PACKAGES: Pkg[] = [
  {
    name: "Cumpleaños",
    tagline: "El plan más elegido",
    price: "$ —",
    priceNote: "por persona",
    duration: "3 horas aprox.",
    popular: true,
    features: [
      "Equipo completo: marcadora, máscara y mono",
      "100 bolas por jugador (recargables)",
      "Coordinador exclusivo para tu grupo",
      "Cancha privada y varios escenarios",
      "Mesa para el festejo y la torta",
      "Pizzas y bebidas (opcional)",
    ],
  },
  {
    name: "Grupos & Empresas",
    tagline: "Team building y eventos",
    price: "$ —",
    priceNote: "por persona",
    duration: "3 a 4 horas",
    features: [
      "Equipo completo para cada participante",
      "150 bolas por jugador",
      "Modos de juego por equipos y misiones",
      "Coordinación profesional del evento",
      "Catering y parrilla a coordinar",
      "Estacionamiento en el predio",
    ],
  },
  {
    name: "Juego Libre",
    tagline: "Fines de semana",
    price: "$ —",
    priceNote: "por persona",
    duration: "2 horas",
    features: [
      "Equipo completo incluido",
      "80 bolas por jugador (recargables)",
      "Partidas abiertas con otros jugadores",
      "Ideal para venir con amigos",
      "Sin reserva mínima de grupo",
      "Kiosco con bebidas y snacks",
    ],
  },
];

const card = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0 },
};

export default function Packages() {
  return (
    <section id="paquetes" className="section-pad">
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Paquetes</span>
          <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl">
            Elegí tu <span className="text-ember">misión</span>
          </h2>
          <p className="mt-4 text-white/70">
            Armamos el plan a tu medida. Consultá precios y disponibilidad por
            WhatsApp — coordinamos todo en minutos.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.15 }}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {PACKAGES.map((p) => (
            <motion.div
              key={p.name}
              variants={card}
              transition={{ duration: 0.5 }}
              className={`relative flex flex-col rounded-2xl border p-7 transition-transform duration-300 hover:-translate-y-1.5 ${
                p.popular
                  ? "border-ember bg-gradient-to-b from-ember/10 to-charcoal-900 shadow-[0_0_40px_-12px_#FF5C00]"
                  : "border-white/10 bg-charcoal-900"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-ember px-4 py-1 font-display text-xs uppercase tracking-wider text-charcoal-950">
                  Más popular
                </span>
              )}

              <div className="mb-1 text-sm uppercase tracking-wider text-ember">
                {p.tagline}
              </div>
              <h3 className="font-display text-2xl text-white">{p.name}</h3>

              <div className="mt-5 flex items-end gap-2">
                <span className="font-display text-4xl text-white">
                  {p.price}
                </span>
                <span className="mb-1 text-sm text-white/50">{p.priceNote}</span>
              </div>
              <div className="mt-1 text-sm text-white/50">⏱ {p.duration}</div>

              <ul className="mt-6 flex-1 space-y-3 border-t border-white/10 pt-6">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-white/80">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ember/15 text-ember">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contacto"
                className={`mt-7 ${p.popular ? "btn-primary" : "btn-ghost"} w-full`}
              >
                Reservar
              </a>
            </motion.div>
          ))}
        </motion.div>

        <p className="mt-8 text-center text-sm text-white/50">
          * Los precios se actualizan según temporada. Escribinos para el valor
          vigente y promociones para grupos grandes.
        </p>
      </div>
    </section>
  );
}
