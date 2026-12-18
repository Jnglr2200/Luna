"use client";

import { useEffect, useMemo, useState } from "react";
import Background from "@/components/Background";
import Countdown from "@/components/Countdown";
import DayIndicator from "@/components/DayIndicator";
import DayNavigation from "@/components/DayNavigation";
import Header from "@/components/Header";
import MessageCard from "@/components/MessageCard";
import NotifyButton from "@/components/NotifyButton";
import VinylPlayer from "@/components/VinylPlayer";
import { messages } from "@/data/messages";
import { getLunaDateState } from "@/lib/date";

export default function HomePage() {
  const [now, setNow] = useState<Date | null>(null);
  const [selection, setSelection] = useState<{ calendarDay: number | null; messageDay: number | null }>({
    calendarDay: null,
    messageDay: null
  });

  // El reloj se inicia en el cliente para evitar diferencias de zona horaria durante SSR.
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    let isMounted = true;

    const tick = () => {
      if (!isMounted) return;
      const currentTime = new Date();
      setNow(currentTime);

      // Alinea cada actualización al siguiente segundo del reloj local.
      const delay = Math.max(25, 1000 - currentTime.getMilliseconds());
      timeoutId = setTimeout(tick, delay);
    };

    tick();

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, []);

  const dateState = useMemo(() => (now ? getLunaDateState(now) : null), [now]);

  // La selección queda asociada al día actual. Cuando cambia la fecha a medianoche,
  // la carta visible pasa inmediatamente a ser la de la nueva noche.
  const currentDay = dateState?.currentDay ?? null;
  const selectedDay = currentDay === null
    ? null
    : selection.calendarDay === currentDay
      ? selection.messageDay ?? currentDay
      : currentDay;

  const selectedMessage = useMemo(() => {
    if (selectedDay === null) return null;
    return messages.find((message) => message.day === selectedDay) ?? null;
  }, [selectedDay]);

  return (
    <div className="site-shell relative min-h-screen overflow-hidden">
      <Background />
      <Header />

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col px-5 pb-36 pt-8 sm:px-8 sm:pt-12 lg:px-10">
        {!now || !dateState ? (
          <section className="loading-state" aria-live="polite">
            <span className="section-kicker">EL ARCHIVO DE LUNA</span>
            <h1>La noche está despertando.</h1>
            <p>Las cartas aguardan su momento.</p>
          </section>
        ) : dateState.isActive && dateState.currentNight !== null && dateState.currentDay !== null ? (
          <>
            <div className="season-intro">
              <span className="section-kicker">17 DICIEMBRE — 31 DICIEMBRE</span>
              <h1>
                Quince noches, <em>un secreto.</em>
              </h1>
              <p>
                Una carta para cada noche. Las páginas del mañana permanecen selladas; las del ayer,
                siempre pueden volver a leerse.
              </p>
            </div>

            <DayIndicator
              currentNight={dateState.currentNight}
              nightsRemaining={dateState.nightsRemaining ?? 0}
            />

            {selectedMessage ? (
              <MessageCard
                message={selectedMessage}
                currentDay={dateState.currentDay}
                year={now.getFullYear()}
              />
            ) : (
              <div className="letter-loading">La carta de esta noche está tomando forma.</div>
            )}

            <DayNavigation
              selectedDay={selectedDay ?? dateState.currentDay}
              unlockedThroughDay={dateState.currentDay}
              onSelect={(day) => setSelection({ calendarDay: dateState.currentDay, messageDay: day })}
            />

            <Countdown
              now={now}
              targetAt={dateState.nextChangeAt}
              label="La próxima noche se revela en"
              detail="A medianoche, una nueva carta encontrará su lugar en este archivo."
            />
          </>
        ) : (
          <section className="closed-season" aria-live="polite">
            <span className="section-kicker">EL UMBRAL ESTÁ CERRADO</span>
            <div className="closed-seal" aria-hidden="true">
              <span>L</span>
            </div>
            <h1>La noche aún no ha llegado.</h1>
            <p>
              El archivo de Luna abre sus páginas cada 17 de diciembre. Hasta entonces, las cartas
              permanecen en silencio.
            </p>
            <Countdown
              now={now}
              targetAt={dateState.nextChangeAt}
              label="El umbral volverá a abrirse en"
              detail="La primera carta se desbloqueará a las 00:00, según la hora local de tu dispositivo."
            />
          </section>
        )}

        <NotifyButton />
      </main>

      {dateState?.isActive && dateState.currentDay !== null ? (
  <VinylPlayer currentDay={dateState.currentDay} />
) : null}

      <footer className="site-footer relative z-10">
        <span>HECHO PARA LAS HORAS EN QUE EL MUNDO DUERME</span>
        <span className="footer-divider" aria-hidden="true" />
        <span>LUNA · ARCHIVO ANUAL</span>
      </footer>
    </div>
  );
}
