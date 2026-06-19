"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import g1 from "@/public/images/gallery-1.jpg";
import g2 from "@/public/images/gallery-2.jpg";
import g3 from "@/public/images/gallery-3.jpg";
import g4 from "@/public/images/gallery-4.jpg";

const IMAGES = [
  { src: g1, alt: "Jugador esquivando detrás de un bunker", span: "row-span-2" },
  { src: g2, alt: "Dos equipos enfrentados en la línea de salida", span: "" },
  { src: g3, alt: "Grupo de cumpleaños posando con el equipo", span: "" },
  { src: g4, alt: "Jugador apuntando desde la esquina de un bunker", span: "row-span-2" },
  { src: g2, alt: "Equipos compitiendo en la mañana", span: "" },
  { src: g3, alt: "Festejo grupal en la cancha", span: "" },
];

export default function Gallery() {
  return (
    <section id="galeria" className="section-pad">
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Galería</span>
          <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl">
            La acción <span className="text-ember">en vivo</span>
          </h2>
          <p className="mt-4 text-white/70">
            Momentos reales de adrenalina, estrategia y festejo en nuestras
            canchas.
          </p>
        </div>

        <div className="mt-14 grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[240px] lg:grid-cols-4">
          {IMAGES.map((img, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className={`group relative overflow-hidden rounded-xl border border-white/10 ${img.span}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                placeholder="blur"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
