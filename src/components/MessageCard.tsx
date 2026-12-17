import Image from "next/image";
import type { DailyMessage } from "@/types";
import { formatDecemberDate } from "@/lib/date";

interface MessageCardProps {
  message: DailyMessage;
  currentDay: number;
  year: number;
}

export default function MessageCard({ message, currentDay, year }: MessageCardProps) {
  const isPastMessage = message.day < currentDay;

  return (
    <article className="message-card" aria-labelledby="letter-title" key={message.day}>
      <div className="paper-noise" aria-hidden="true" />
      <div className="paper-inner">
        <div className="letter-meta">
          <span>{isPastMessage ? "CARTA DEL ARCHIVO" : "CORRESPONDENCIA NOCTURNA"}</span>
          <span>{formatDecemberDate(message.day, year)}</span>
        </div>

        <div className="letter-ornament" aria-hidden="true">
          <span />
          <span className="ornament-diamond" />
          <span />
        </div>

        <p className="letter-salutation">{message.salutation}</p>
        <h2 id="letter-title">{message.title}</h2>

        <div className="letter-body">
          {message.paragraphs.map((paragraph, index) => (
            <p key={`${message.day}-${index}`}>{paragraph}</p>
          ))}
        </div>

        <div className="letter-signoff">
          <p>{message.closing}</p>
          <span className="signature">Luna</span>
        </div>
        {message.photo ? (
          <figure className="letter-photo">
            <Image
              src={message.photo}
              alt={message.photoAlt ?? "Foto nuestra"}
              width={300}
              height={375}
sizes="(max-width: 700px) 32vw, 208px"            />
          </figure>
        ) : null}
        <div className="letter-bottom" aria-hidden="true">
          <span className="letter-bottom-rule" />
          <Image
            src="/images/rose-ornament.svg"
            alt=""
            width={76}
            height={76}
            className="letter-rose"
          />
          <span className="letter-bottom-rule" />
        </div>
      </div>
    </article>
  );
}
