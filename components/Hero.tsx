"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import hero from "@/public/images/hero.jpg";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <Image
        src={hero}
        alt="Batalla de paintball al atardecer en Escuadrón Paintball"
        placeholder="blur"
        priority
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Tactical gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/40 to-charcoal-950/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/80 via-transparent to-transparent" />

      <div className="container-tight relative z-10 flex flex-col items-center pt-16 text-center">
        {/* Google badge */}
        <motion.a
          href="#resenas"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-charcoal-950/60 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-md transition-colors hover:border-ember/60"
        >
          <span className="text-ember">★</span>
          <span className="font-display tracking-wide">4.4</span>
          <span className="text-white/60">· 252 reseñas en Google</span>
        </motion.a>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-display text-5xl leading-[0.95] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)] sm:text-7xl md:text-8xl"
        >
          LA BATALLA
          <br />
          <span className="text-ember drop-shadow-[0_0_30px_rgba(255,92,0,0.5)]">
            TE ESPERA
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 max-w-xl text-base text-white/80 sm:text-lg"
        >
          Paintball en Benavidez, Buenos Aires. Especialistas en cumpleaños y
          eventos grupales. Adrenalina, equipo y diversión asegurada.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <a href="#contacto" className="btn-primary">
            Reservá tu turno
          </a>
          <a href="#paquetes" className="btn-ghost">
            Ver paquetes
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border-2 border-white/40 p-1">
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="block h-1.5 w-1 rounded-full bg-ember"
          />
        </div>
      </motion.div>
    </section>
  );
}
