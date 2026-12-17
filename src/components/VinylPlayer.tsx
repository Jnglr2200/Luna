"use client";

import { useEffect, useRef, useState } from "react";
import { playlist } from "@/data/playlist";
import type { Track } from "@/types";

type VinylPlayerProps = {
  currentDay: number;
};

// Mezcla las canciones aleatoriamente sin repetirlas.
function shuffleTracks(items: Track[]): Track[] {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[i]
    ];
  }

  return shuffled;
}

// El día 17 siempre comienza con Addicted To This Lie.
function createDailyQueue(day: number): Track[] {
  if (day === 17) {
    const firstTrack =
      playlist.find((track) =>
        track.file.includes("Addicted-To-This-Lie")
      ) ?? playlist[0];

    const remainingTracks = playlist.filter(
      (track) => track !== firstTrack
    );

    return firstTrack
      ? [firstTrack, ...shuffleTracks(remainingTracks)]
      : [];
  }

  return shuffleTracks(playlist);
}

export default function VinylPlayer({
  currentDay
}: VinylPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const resumeAfterChange = useRef(false);
  const autoPlayOnQueue = useRef(true);

  const [queueState, setQueueState] = useState<{
    day: number;
    tracks: Track[];
  } | null>(null);

  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [controlsOpen, setControlsOpen] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  const tracks = queueState?.tracks ?? [];
  const queueReady =
    queueState?.day === currentDay && tracks.length > 0;

  const currentTrack = tracks[trackIndex] ?? null;

  // Genera una nueva selección cuando cambia el día.
  useEffect(() => {
    audioRef.current?.pause();

    setIsPlaying(false);
    setAudioError(false);
    setAutoplayBlocked(false);
    setTrackIndex(0);

    resumeAfterChange.current = false;
    autoPlayOnQueue.current = true;

    setQueueState({
      day: currentDay,
      tracks: createDailyQueue(currentDay)
    });
  }, [currentDay]);

  // Carga la canción e intenta reproducirla automáticamente.
  useEffect(() => {
    if (!queueReady || !currentTrack) return;

    const audio = audioRef.current;
    if (!audio) return;

    audio.load();

    const shouldPlay =
      autoPlayOnQueue.current || resumeAfterChange.current;

    autoPlayOnQueue.current = false;
    resumeAfterChange.current = false;

    if (!shouldPlay) return;

    let cancelled = false;

    void audio.play()
      .then(() => {
        if (cancelled) return;

        setIsPlaying(true);
        setAutoplayBlocked(false);
      })
      .catch((error: unknown) => {
        if (cancelled) return;

        setIsPlaying(false);
        setControlsOpen(true);

        if (
          error instanceof DOMException &&
          error.name === "NotAllowedError"
        ) {
          setAutoplayBlocked(true);
        } else {
          setAudioError(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [queueState, queueReady, currentTrack]);

  // Reproducir o pausar.
  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      setAudioError(false);
      setAutoplayBlocked(false);

      await audio.play();
      setIsPlaying(true);
    } catch (error) {
      setIsPlaying(false);
      setControlsOpen(true);

      if (
        error instanceof DOMException &&
        error.name === "NotAllowedError"
      ) {
        setAutoplayBlocked(true);
      } else {
        setAudioError(true);
      }
    }
  };

  // Cambiar de canción.
  const changeTrack = (direction: -1 | 1) => {
    if (!currentTrack || tracks.length === 0) return;

    resumeAfterChange.current = isPlaying;

    setAudioError(false);
    setAutoplayBlocked(false);

    // Al terminar la playlist, genera un nuevo orden aleatorio.
    if (direction === 1 && trackIndex === tracks.length - 1) {
      const nextQueue = shuffleTracks(playlist);

      // Evita repetir inmediatamente la última canción.
      if (
        nextQueue.length > 1 &&
        nextQueue[0].file === currentTrack.file
      ) {
        const randomIndex =
          1 + Math.floor(Math.random() * (nextQueue.length - 1));

        [nextQueue[0], nextQueue[randomIndex]] = [
          nextQueue[randomIndex],
          nextQueue[0]
        ];
      }

      setQueueState({
        day: currentDay,
        tracks: nextQueue
      });

      setTrackIndex(0);
      return;
    }

    setTrackIndex(
      (current) => (current + direction + tracks.length) % tracks.length
    );
  };

  return (
    <aside
      className={`vinyl-player${isPlaying ? " is-playing" : ""}${controlsOpen ? " is-open" : ""}`}
      aria-label="Reproductor de música local"
    >
      <div className="vinyl-popover" aria-live="polite">
        <span className="vinyl-popover-kicker">
          REPRODUCIENDO
        </span>

        <span className="vinyl-track-title">
          {currentTrack?.title ?? "Preparando música..."}
        </span>

        {autoplayBlocked ? (
          <span className="vinyl-error">
            Toca reproducir para activar la música.
          </span>
        ) : null}

        {audioError ? (
          <span className="vinyl-error">
            Comprueba el archivo MP3 en public/music.
          </span>
        ) : null}

        <div className="vinyl-controls">
          <button
            type="button"
            onClick={() => changeTrack(-1)}
            aria-label="Canción anterior"
            title="Anterior"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 5v14M19 6l-10 6 10 6V6Z" />
            </svg>
          </button>

          <button
            type="button"
            className="vinyl-play-button"
            onClick={togglePlayback}
            aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
            title={isPlaying ? "Pausar" : "Reproducir"}
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14M16 5v14" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m8 5 11 7-11 7V5Z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={() => changeTrack(1)}
            aria-label="Canción siguiente"
            title="Siguiente"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 5v14M5 6l10 6-10 6V6Z" />
            </svg>
          </button>
        </div>
      </div>

      <button
        className="vinyl-disc"
        type="button"
        onClick={() => setControlsOpen((open) => !open)}
        aria-label={
          controlsOpen
            ? "Ocultar controles del reproductor"
            : "Mostrar controles del reproductor"
        }
        aria-expanded={controlsOpen}
        title="Mostrar controles"
      >
        <span className="vinyl-record" aria-hidden="true">
          <span className="vinyl-grooves" />
          <span className="vinyl-label">
            <span>L</span>
          </span>
          <span className="vinyl-spindle" />
        </span>
      </button>

      <audio
        ref={audioRef}
        src={currentTrack?.file}
        preload="auto"
        onEnded={() => changeTrack(1)}
        onError={() => {
          setIsPlaying(false);
          setAudioError(true);
        }}
      />
    </aside>
  );
}