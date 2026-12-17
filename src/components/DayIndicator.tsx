interface DayIndicatorProps {
  currentNight: number;
  nightsRemaining: number;
}

export default function DayIndicator({ currentNight, nightsRemaining }: DayIndicatorProps) {
  return (
    <section className="day-indicator" aria-label="Progreso del calendario">
      <div className="day-indicator-main">
        <span className="indicator-kicker">EL CALENDARIO NOCTURNO</span>
        <p>
          Noche <strong>{currentNight}</strong> <span className="indicator-of">de</span> 15
        </p>
      </div>
      <div className="day-indicator-remaining">
        <span className="remaining-number">{String(nightsRemaining).padStart(2, "0")}</span>
        <span className="remaining-copy">
          {nightsRemaining === 1 ? "NOCHE POR DESCUBRIR" : "NOCHES POR DESCUBRIR"}
        </span>
      </div>
      <div className="indicator-progress" aria-hidden="true">
        <span style={{ width: `${(currentNight / 15) * 100}%` }} />
      </div>
    </section>
  );
}
