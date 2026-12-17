"use client";

import { useEffect, useRef, useState } from "react";
import { playlist } from "@/data/playlist";

export default function VinylPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const resumeAfterChange = useRef(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [controlsOpen, setControlsOpen] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const currentTrack = playlist[trackIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.load();
    if (resumeAfterChange.current) {
      void audio.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
    resumeAfterChange.current = false;
  }, [trackIndex]);

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      setAudioError(false);
      await audio.play();
      setIsPlaying(true);
    } catch {
      // El navegador muestra el estado en pausa cuando el MP3 aún no se ha añadido.
      setIsPlaying(false);
      setAudioError(true);
      setControlsOpen(true);
    }
  };

  const changeTrack = (direction: -1 | 1) => {
    resumeAfterChange.current = isPlaying;
    setAudioError(false);
    setTrackIndex((current: number) => (current + direction + playlist.length) % playlist.length);
  };

  return (
    <aside
      className={`vinyl-player${isPlaying ? " is-playing" : ""}${controlsOpen ? " is-open" : ""}`}
      aria-label="Reproductor de música local"
    >
      <div className="vinyl-popover" aria-live="polite">
        <span className="vinyl-popover-kicker">REPRODUCIENDO</span>
        <span className="vinyl-track-title">{currentTrack.title}</span>
        {audioError ? <span className="vinyl-error">Añade el MP3 en public/music</span> : null}
        <div className="vinyl-controls">
          <button type="button" onClick={() => changeTrack(-1)} aria-label="Canción anterior" title="Anterior">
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
          <button type="button" onClick={() => changeTrack(1)} aria-label="Canción siguiente" title="Siguiente">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 5v14M5 6l10 6-10 6V6Z" />
            </svg>
          </button>
        </div>
      </div>

      <button
        className="vinyl-disc"
        type="button"
        onClick={() => setControlsOpen((open: boolean) => !open)}
        aria-label={controlsOpen ? "Ocultar controles del reproductor" : "Mostrar controles del reproductor"}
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
        src={currentTrack.src}
        preload="none"
        onEnded={() => changeTrack(1)}
        onError={() => { setIsPlaying(false); setAudioError(true); }}
      />
    </aside>
  );
}
