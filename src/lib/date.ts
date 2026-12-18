import type { LunaDateState } from "@/types";

export const LUNA_START_DAY = 17;
export const LUNA_END_DAY = 31;
export const LUNA_TOTAL_NIGHTS = LUNA_END_DAY - LUNA_START_DAY + 1;

// ============================================================
// MODO TEST
// Pon TEST_MODE en false antes de desplegar.
// ============================================================
export const TEST_MODE = false;
const TEST_MS_PER_NIGHT = 80_000; // 1 minuto por noche
// Referencia: cuándo empieza la Noche 1 (día 17).
// Opción A (ver transiciones rápido): arranca 55s antes del cambio.
// Opción B (empezar limpio en Noche 1): new Date()
// Opción C (reproducible): fecha fija, ej. new Date(2025, 0, 1, 0, 0, 0, 0)
const TEST_REFERENCE = new Date(Date.now() - 55_000);

export function getLunaDateState(now: Date): LunaDateState {
  if (TEST_MODE) {
    return getLunaDateStateTest(now);
  }

  // -------- código original sin cambios --------
  const month = now.getMonth();
  const day = now.getDate();
  const isActive = month === 11 && day >= LUNA_START_DAY && day <= LUNA_END_DAY;

  if (isActive) {
    const currentNight = day - LUNA_START_DAY + 1;
    return {
      isActive: true,
      currentDay: day,
      currentNight,
      nightsRemaining: LUNA_TOTAL_NIGHTS - currentNight,
      nextChangeAt: new Date(
        now.getFullYear(),
        now.getMonth(),
        day + 1,
        0, 0, 0, 0
      )
    };
  }

  const openingThisYear = new Date(now.getFullYear(), 11, LUNA_START_DAY, 0, 0, 0, 0);
  const nextOpening = now.getTime() < openingThisYear.getTime()
    ? openingThisYear
    : new Date(now.getFullYear() + 1, 11, LUNA_START_DAY, 0, 0, 0, 0);

  return {
    isActive: false,
    currentDay: null,
    currentNight: null,
    nightsRemaining: null,
    nextChangeAt: nextOpening
  };
}

function getLunaDateStateTest(now: Date): LunaDateState {
  const elapsed = now.getTime() - TEST_REFERENCE.getTime();
  const nightIndex = Math.floor(elapsed / TEST_MS_PER_NIGHT);

  // Antes de la Noche 1 o después de la Noche 15 → ventana cerrada.
  if (nightIndex < 0 || nightIndex >= LUNA_TOTAL_NIGHTS) {
    const nextOpening = nightIndex < 0
      ? TEST_REFERENCE
      : new Date(TEST_REFERENCE.getTime() + LUNA_TOTAL_NIGHTS * TEST_MS_PER_NIGHT);

    return {
      isActive: false,
      currentDay: null,
      currentNight: null,
      nightsRemaining: null,
      nextChangeAt: nextOpening
    };
  }

  const currentNight = nightIndex + 1;

  return {
    isActive: true,
    // currentDay sigue en 17..31 para que el resto de la app no cambie.
    currentDay: LUNA_START_DAY + nightIndex,
    currentNight,
    nightsRemaining: LUNA_TOTAL_NIGHTS - currentNight,
    nextChangeAt: new Date(
      TEST_REFERENCE.getTime() + (nightIndex + 1) * TEST_MS_PER_NIGHT
    )
  };
}
export function formatDecemberDate(day: number, year?: number): string {
  const date = new Date(year ?? new Date().getFullYear(), 11, day);
  return new Intl.DateTimeFormat("es-EC", {
    day: "numeric",
    month: "long"
  }).format(date);
}

export function getNightNumber(day: number): number {
  return day - LUNA_START_DAY + 1;
}
// formatDecemberDate y getNightNumber quedan igual.