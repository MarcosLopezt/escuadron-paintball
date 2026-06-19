"use client";

import { motion } from "framer-motion";

const REVIEWS = [
  {
    text: "Excelente lugar, muy bien atendido por los dueños y coordinadores.",
    name: "Martín G.",
    initial: "M",
  },
  {
    text: "Muy buen lugar, ideal para festejar los cumpleaños de los chicos.",
    name: "Carolina R.",
    initial: "C",
  },
  {
    text: "Buena atención y buenas pizzas. Volvemos seguro.",
    name: "Diego L.",
    initial: "D",
  },
  {
    text: "Excelente absolutamente todo: coordinación, comida, variedad de bebidas, amabilidad.",
    name: "Sofía P.",
    initial: "S",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-ember" aria-label="5 de 5 estrellas">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i}>★</span>
      ))}
    </div>
  );
}

function GoogleLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8a12 12 0 1 1 0-24c3 0 5.8 1.1 7.9 3l5.7-5.7A20 20 0 1 0 24 44c11 0 20-8 20-20 0-1.3-.1-2.3-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8A12 12 0 0 1 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7A20 20 0 0 0 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A12 12 0 0 1 12.7 28l-6.5 5A20 20 0 0 0 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C39.8 36 44 30.5 44 24c0-1.3-.1-2.3-.4-3.5z"
      />
    </svg>
  );
}

export default function Reviews() {
  return (
    <section id="resenas" className="section-pad">
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Reseñas</span>
          <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl">
            Lo que dicen <span className="text-ember">nuestros jugadores</span>
          </h2>
          <div className="mt-5 inline-flex items-center gap-3 rounded-full border border-white/10 bg-charcoal-900 px-5 py-2.5">
            <GoogleLogo />
            <span className="font-display text-xl text-white">4.4</span>
            <Stars />
            <span className="text-sm text-white/60">· 252 reseñas</span>
          </div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.12 }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {REVIEWS.map((r) => (
            <motion.blockquote
              key={r.name}
              variants={{
                hidden: { opacity: 0, y: 28 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5 }}
              className="flex flex-col rounded-2xl border border-white/10 bg-charcoal-900 p-6"
            >
              <div className="flex items-center justify-between">
                <Stars />
                <GoogleLogo />
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-white/85">
                “{r.text}”
              </p>
              <footer className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ember/15 font-display text-ember">
                  {r.initial}
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {r.name}
                  </div>
                  <div className="text-xs text-white/50">Reseña de Google</div>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
