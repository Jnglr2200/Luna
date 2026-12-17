import { useMemo } from "react";
import { padTime } from "@/lib/utils";

interface CountdownProps {
  now: Date;
  targetAt: Date;
  label: string;
  detail: string;
}

export default function Countdown({ now, targetAt, label, detail }: CountdownProps) {
  const timeLeft = useMemo(() => {
    const totalSeconds = Math.max(0, Math.ceil((targetAt.getTime() - now.getTime()) / 1000));
    const days = Math.floor(totalSeconds / 86_400);
    const hours = Math.floor((totalSeconds % 86_400) / 3_600);
    const minutes = Math.floor((totalSeconds % 3_600) / 60);
    const seconds = totalSeconds % 60;

    return { days, hours, minutes, seconds };
  }, [now, targetAt]);

  const units = [
    { value: String(timeLeft.days).padStart(2, "0"), label: "DÍAS" },
    { value: padTime(timeLeft.hours), label: "HORAS" },
    { value: padTime(timeLeft.minutes), label: "MINUTOS" },
    { value: padTime(timeLeft.seconds), label: "SEGUNDOS" }
  ];

  return (
    <section className="countdown" aria-label={label}>
      <div className="countdown-heading">
        <span className="countdown-mark" aria-hidden="true" />
        <p>{label}</p>
        <span className="countdown-mark" aria-hidden="true" />
      </div>
      <div className="countdown-units" aria-live="off">
        {units.map((unit) => (
          <div className="countdown-unit" key={unit.label}>
            <span className="countdown-value" suppressHydrationWarning>{unit.value}</span>
            <span className="countdown-label">{unit.label}</span>
          </div>
        ))}
      </div>
      <p className="countdown-detail">{detail}</p>
    </section>
  );
}
