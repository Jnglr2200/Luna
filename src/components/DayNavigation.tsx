import { LUNA_END_DAY, LUNA_START_DAY } from "@/lib/date";

interface DayNavigationProps {
  selectedDay: number;
  unlockedThroughDay: number;
  onSelect: (day: number) => void;
}

export default function DayNavigation({
  selectedDay,
  unlockedThroughDay,
  onSelect
}: DayNavigationProps) {
  const days = Array.from(
    { length: LUNA_END_DAY - LUNA_START_DAY + 1 },
    (_, index) => LUNA_START_DAY + index
  );

  return (
    <nav className="day-navigation" aria-label="Elegir una carta desbloqueada">
      <div className="navigation-heading">
        <span className="section-kicker">EL ARCHIVO</span>
        <span className="navigation-hint">Las noches futuras permanecen selladas</span>
      </div>

      <div className="day-list">
        {days.map((day) => {
          const isLocked = day > unlockedThroughDay;
          const isSelected = day === selectedDay;

          return (
            <button
              key={day}
              type="button"
              className={`day-button${isSelected ? " is-selected" : ""}${isLocked ? " is-locked" : ""}`}
              onClick={() => onSelect(day)}
              disabled={isLocked}
              aria-pressed={isSelected}
              aria-label={isLocked ? `Noche ${day - 16}, aún bloqueada` : `Leer carta del ${day} de diciembre`}
              title={isLocked ? "Esta carta todavía no se ha desbloqueado" : `17–31 de diciembre · ${day}`}
            >
              <span className="day-button-date">{String(day).padStart(2, "0")}</span>
              <span className="day-button-caption">{isLocked ? "SELLADA" : `NOCHE ${day - 16}`}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
