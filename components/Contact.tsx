"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const WHATSAPP = "5491131574151"; // 011 3157-4151
const PACKAGES = ["Cumpleaños", "Grupos & Empresas", "Juego Libre", "Otro"];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    date: "",
    size: "",
    pkg: PACKAGES[0],
    phone: "",
  });

  const update = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      "¡Hola Escuadrón Paintball! Quiero reservar un turno.",
      `Nombre: ${form.name}`,
      `Fecha: ${form.date}`,
      `Cantidad de personas: ${form.size}`,
      `Paquete: ${form.pkg}`,
      `Teléfono: ${form.phone}`,
    ].join("\n");
    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  };

  const field =
    "w-full rounded-lg border border-white/15 bg-charcoal-950 px-4 py-3 text-white placeholder-white/40 outline-none transition-colors focus:border-ember";

  return (
    <section id="contacto" className="section-pad">
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Reservas</span>
          <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl">
            Asegurá tu <span className="text-ember">batalla</span>
          </h2>
          <p className="mt-4 text-white/70">
            Completá el formulario y coordinamos por WhatsApp, o escribinos
            directamente. Abrimos todos los días desde las 10:00.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-white/10 bg-charcoal-900 p-6 sm:p-8"
          >
            <div className="grid gap-4">
              <div>
                <label className="mb-1.5 block text-sm text-white/70">
                  Nombre
                </label>
                <input
                  required
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Tu nombre"
                  className={field}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm text-white/70">
                    Fecha
                  </label>
                  <input
                    required
                    type="date"
                    value={form.date}
                    onChange={update("date")}
                    className={`${field} [color-scheme:dark]`}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm text-white/70">
                    Cantidad de personas
                  </label>
                  <input
                    required
                    type="number"
                    min={1}
                    value={form.size}
                    onChange={update("size")}
                    placeholder="Ej: 12"
                    className={field}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm text-white/70">
                  Paquete
                </label>
                <select
                  value={form.pkg}
                  onChange={update("pkg")}
                  className={field}
                >
                  {PACKAGES.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm text-white/70">
                  Teléfono
                </label>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="11 1234-5678"
                  className={field}
                />
              </div>

              <button type="submit" className="btn-primary mt-2 w-full">
                Enviar por WhatsApp
              </button>
            </div>
          </motion.form>

          {/* Info + Map */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-ember/40 bg-ember/10 p-5 transition-colors hover:bg-ember/15"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ember text-2xl text-charcoal-950">
                ✆
              </span>
              <div>
                <div className="font-display text-lg text-white">
                  WhatsApp directo
                </div>
                <div className="text-white/70">011 3157-4151</div>
              </div>
            </a>

            <div className="grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-charcoal-900 p-5 text-sm">
              <div className="flex items-start gap-3">
                <span className="text-ember">📍</span>
                <span className="text-white/80">
                  Sta. Marta 3237, B1621 Benavidez, Provincia de Buenos Aires
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-ember">🕘</span>
                <span className="text-white/80">
                  Abierto todos los días desde las 10:00 hs
                </span>
              </div>
            </div>

            <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title="Ubicación de Escuadrón Paintball en Benavidez"
                src="https://www.google.com/maps?q=Sta.%20Marta%203237%2C%20B1621%20Benavidez%2C%20Buenos%20Aires&output=embed"
                className="absolute inset-0 h-full w-full grayscale-[0.3]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
