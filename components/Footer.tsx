const SOCIALS = [
  { label: "Instagram", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "TikTok", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-charcoal-950">
      <div className="container-tight py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-full bg-ember shadow-[0_0_12px_#FF5C00]" />
              <span className="font-display text-xl tracking-wide text-white">
                ESCUADRÓN<span className="text-ember"> PAINTBALL</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-white/60">
              Adrenalina, equipo y los mejores festejos en Benavidez. La batalla
              te espera.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm uppercase tracking-wider text-ember">
              Contacto
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>Sta. Marta 3237, B1621</li>
              <li>Benavidez, Buenos Aires</li>
              <li>
                <a href="https://wa.me/5491131574151" className="hover:text-ember">
                  011 3157-4151
                </a>
              </li>
              <li>Todos los días desde las 10:00</li>
            </ul>
          </div>

          {/* Links + socials */}
          <div>
            <h3 className="font-display text-sm uppercase tracking-wider text-ember">
              Seguinos
            </h3>
            <ul className="mt-4 flex gap-3">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-xs text-white/70 transition-colors hover:border-ember hover:text-ember"
                  >
                    {s.label[0]}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contacto" className="btn-primary mt-6 !py-2.5 !text-base">
              Reservá tu turno
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <span>
            © {new Date().getFullYear()} Escuadrón Paintball. Todos los derechos
            reservados.
          </span>
          <span>Benavidez · Buenos Aires · Argentina</span>
        </div>
      </div>
    </footer>
  );
}
