import type { CSSProperties } from "react";

// Valores fijos (sin Math.random) para evitar diferencias entre servidor y cliente.
const petals = [
  { x: "4%", s: "11px", d: "30s", delay: "-6s", w: "38px" },
  { x: "11%", s: "9px", d: "36s", delay: "-21s", w: "-30px" },
  { x: "19%", s: "13px", d: "33s", delay: "-12s", w: "44px" },
  { x: "27%", s: "9px", d: "40s", delay: "-30s", w: "-34px" },
  { x: "73%", s: "12px", d: "34s", delay: "-3s", w: "36px" },
  { x: "81%", s: "10px", d: "38s", delay: "-17s", w: "-42px" },
  { x: "89%", s: "13px", d: "31s", delay: "-26s", w: "32px" },
  { x: "96%", s: "9px", d: "37s", delay: "-9s", w: "-28px" }
];

export default function Background() {
  return (
    <div className="background-art" aria-hidden="true">
      <div className="bg-layer bg-sky" />
      <div className="bg-layer bg-stars" />
      <div className="bg-moon">
        <span className="bg-moon-halo" />
        <span className="bg-moon-disc" />
      </div>
      <div className="bg-fog bg-fog-back" />
      <div className="bg-castle" />
      <div className="bg-fog bg-fog-front" />
      <div className="bg-tree bg-tree-left" />
      <div className="bg-tree bg-tree-right" />
      <div className="bg-roses bg-roses-left" />
      <div className="bg-roses bg-roses-right" />
      <div className="bg-roses bg-roses-top" />
      <div className="bg-petals">
        {petals.map((p) => (
          <span
            key={p.x}
            className="bg-petal"
            style={{ "--x": p.x, "--s": p.s, "--d": p.d, "--delay": p.delay, "--w": p.w } as CSSProperties}
          />
        ))}
      </div>
      <div className="bg-layer bg-veil" />
      <div className="background-vignette" />
      <div className="background-grain" />
    </div>
  );
}
