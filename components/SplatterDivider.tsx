"use client";

import { motion } from "framer-motion";

/**
 * Signature paint-splatter divider used between sections.
 * A real splatter silhouette (blob + scattered droplets), not decorative noise.
 * Animates into view on scroll.
 */
export default function SplatterDivider({
  color = "#FF5C00",
  flip = false,
  className = "",
}: {
  color?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative flex justify-center overflow-hidden py-2 ${className}`}
      aria-hidden="true"
    >
      <motion.svg
        initial={{ opacity: 0, scale: 0.6, rotate: flip ? 8 : -8 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        width="220"
        height="56"
        viewBox="0 0 220 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ transform: flip ? "scaleY(-1)" : undefined }}
      >
        <g fill={color}>
          {/* main blob */}
          <path d="M88 28c0-9 9-15 20-16 14-1 22 5 30 6 7 1 14-3 18 2 4 6-3 12-11 14 6 3 14 2 15 8 1 6-9 8-18 7-7-1-12-5-19-5-9 0-16 6-26 5-9-1-16-6-18-13-1-5 4-8 9-9-3-1-5-3-5-6z" />
          {/* satellite droplets */}
          <circle cx="52" cy="20" r="7" />
          <circle cx="38" cy="34" r="4" />
          <circle cx="26" cy="24" r="2.5" />
          <circle cx="168" cy="18" r="6" />
          <circle cx="182" cy="32" r="3.5" />
          <circle cx="196" cy="22" r="2.5" />
          <circle cx="74" cy="44" r="3" />
          <circle cx="150" cy="46" r="2.5" />
          <circle cx="110" cy="50" r="2" />
        </g>
      </motion.svg>
    </div>
  );
}
