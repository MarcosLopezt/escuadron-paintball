"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import team from "@/public/images/team.jpg";

const STATS = [
  { value: "+10", label: "Años de experiencia" },
  { value: "60", label: "Jugadores por turno" },
  { value: "+2.500", label: "Eventos realizados" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section id="quienes-somos" className="section-pad">
      <div className="container-tight grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10"
        >
          <Image
            src={team}
            alt="Equipo de jugadores festejando en Escuadrón Paintball"
            placeholder="blur"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/40 to-transparent" />
        </motion.div>

        {/* Text */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.12 }}
        >
          <motion.span variants={fadeUp} className="eyebrow">
            Quiénes somos
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl leading-tight text-white sm:text-5xl"
          >
            Más que un juego,
            <span className="text-ember"> una experiencia</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg"
          >
            En Escuadrón Paintball, en el corazón de Benavidez, convertimos cada
            partida en una aventura inolvidable. Nuestras canchas, equipamiento
            de primer nivel y coordinadores dedicados hacen que grupos de amigos,
            familias y empresas vivan la adrenalina del paintball en un entorno
            seguro y divertido.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg"
          >
            Somos especialistas en cumpleaños y eventos grupales: nos ocupamos de
            todo para que vos solo disfrutes. Comida, bebidas y la mejor
            atención de los dueños y coordinadores.
          </motion.p>

          {/* Stats */}
          <motion.div
            variants={fadeUp}
            className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8"
          >
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="font-display text-3xl text-ember sm:text-4xl">
                  {s.value}
                </div>
                <div className="mt-1 text-xs uppercase tracking-wider text-white/60 sm:text-sm">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
