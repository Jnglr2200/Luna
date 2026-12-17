import Image from "next/image";

export default function Header() {
  return (
    <header className="site-header relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-8 lg:px-10">
      <a className="brand-mark flex items-center gap-3" href="/" aria-label="Luna, inicio">
        <span className="brand-symbol">
          <Image src="/images/luna-mark.svg" alt="" width={34} height={34} priority />
        </span>
        <span className="brand-name">LUNA</span>
      </a>

      <div className="header-note">
        <span className="header-note-line" />
        <span>UN ARCHIVO DE MEDIANOCHE</span>
        <span className="header-note-line" />
      </div>

      <span className="header-date">17 — 31 · XII</span>
    </header>
  );
}
