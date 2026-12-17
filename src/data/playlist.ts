import type { Track } from "@/types";

/**
 * Añade tus archivos MP3 en public/music y conserva aquí el nombre exacto.
 * No se conecta a Spotify ni a ningún servicio externo.
 */
export const playlist: Track[] = [
  { title: "Nocturno en carmesí", file: "nocturno-en-carmesi.mp3" },
  { title: "La catedral dormida", file: "la-catedral-dormida.mp3" },
  { title: "Vals para una sombra", file: "vals-para-una-sombra.mp3" },
  { title: "Rosas bajo la lluvia", file: "rosas-bajo-la-lluvia.mp3" },
  { title: "El último baile", file: "el-ultimo-baile.mp3" },
  { title: "Luz de medianoche", file: "luz-de-medianoche.mp3" }
].map((track) => ({
  ...track,
  // El navegador sirve estos archivos directamente desde /public.
  src: `/music/${track.file}`
}));
