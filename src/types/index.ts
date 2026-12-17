export interface DailyMessage {
  /** Día del mes de diciembre en el que se desbloquea la carta. */
  day: number;
  title: string;
  salutation: string;
  paragraphs: string[];
  closing: string;
    photo?: string;
  photoAlt?: string;
}

export interface Track {
  title: string;
  file: string;
  src: string;
}

export interface LunaDateState {
  isActive: boolean;
  currentDay: number | null;
  currentNight: number | null;
  nightsRemaining: number | null;
  /** Próximo cambio: medianoche durante la temporada o apertura del próximo 17 de diciembre. */
  nextChangeAt: Date;
  
}
export interface Track {
  title: string;
  src: string;
}