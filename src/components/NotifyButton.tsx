"use client";

import { useCallback, useEffect, useState } from "react";

type Status =
  | "checking"
  | "unsupported" // navegador sin push
  | "needs-install" // iPhone/iPad fuera de la app instalada
  | "idle"
  | "working"
  | "enabled"
  | "denied"
  | "error";

const VAPID_PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? "";
function urlBase64ToUint8Array(base64: string): Uint8Array<ArrayBuffer> {
  const padding = "=".repeat((4 - (base64.length % 4)) % 4);
  const raw = atob((base64 + padding).replace(/-/g, "+").replace(/_/g, "/"));
  const out = new Uint8Array(new ArrayBuffer(raw.length));
  for (let i = 0; i < raw.length; i += 1) out[i] = raw.charCodeAt(i);
  return out;
}

function isIOS(): boolean {
  const ua = navigator.userAgent;
  return /iPad|iPhone|iPod/.test(ua) || (ua.includes("Mac") && "ontouchend" in document);
}

function isStandalone(): boolean {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

async function sendToServer(subscription: PushSubscription): Promise<void> {
  const response = await fetch("/api/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(subscription)
  });

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    console.error("Error en /api/subscribe:", response.status, result);
    throw new Error(
      result?.error ?? `Error del servidor: ${response.status}`
    );
  }

  if (!result?.ok) {
    throw new Error("El servidor no confirmó el registro de la suscripción.");
  }
}

export default function NotifyButton() {
  const [status, setStatus] = useState<Status>("checking");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function check() {
      const supported =
        "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

      if (!supported) {
        if (!cancelled) setStatus(isIOS() && !isStandalone() ? "needs-install" : "unsupported");
        return;
      }
      if (Notification.permission === "denied") {
        if (!cancelled) setStatus("denied");
        return;
      }
      try {
        const registration = await navigator.serviceWorker.register("/sw.js");
        const existing = await registration.pushManager.getSubscription();
        if (existing && Notification.permission === "granted") {
          await sendToServer(existing); // reafirma la suscripción por si el servidor la perdió
          if (!cancelled) setStatus("enabled");
        } else if (!cancelled) {
          setStatus("idle");
        }
      } catch {
        if (!cancelled) setStatus("idle");
      }
    }

    void check();
    return () => {
      cancelled = true;
    };
  }, []);

  const enable = useCallback(async () => {
    if (!VAPID_PUBLIC_KEY) {
      setStatus("error");
      return;
    }
    setStatus("working");
    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setStatus(permission === "denied" ? "denied" : "idle");
        return;
      }
      const registration = await navigator.serviceWorker.register("/sw.js");
      await navigator.serviceWorker.ready;
      const subscription =
        (await registration.pushManager.getSubscription()) ??
        (await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
        }));
      await sendToServer(subscription);
      setStatus("enabled");
   } catch (error) {
  console.error("Error activando notificaciones:", error);

  setErrorMessage(
    error instanceof Error ? error.message : "Error desconocido"
  );

  setStatus("error");
}
  }, []);

  if (status === "checking" || status === "unsupported") return null;

  const textStyle = {
    color: "var(--muted)",
    fontFamily: "var(--font-serif)",
    fontSize: "0.95rem",
    lineHeight: 1.5
  } as const;

  return (
    <section
      aria-live="polite"
      style={{
        margin: "2.5rem auto 0",
        maxWidth: "34rem",
        textAlign: "center",
        padding: "1.25rem 1.5rem",
        border: "1px solid var(--gold-dim)",
        background: "rgba(23, 16, 18, 0.6)"
      }}
    >
      {status === "enabled" ? (
        <p style={{ ...textStyle, color: "var(--paper)" }}>
          🌙 Avisos activados. Sonará a medianoche cuando se abra cada carta.
        </p>
      ) : status === "needs-install" ? (
        <p style={textStyle}>
          Para recibir el aviso de medianoche en iPhone: pulsa <strong>Compartir</strong> →{" "}
          <strong>Añadir a pantalla de inicio</strong>, abre Luna desde ese icono y activa los avisos
          desde allí.
        </p>
      ) : status === "denied" ? (
        <p style={textStyle}>
          Los avisos están bloqueados. Actívalos en los ajustes del navegador para este sitio.
        </p>
      ) : (
        <>
          <p style={textStyle}>Que la noche te avise cuando se abra cada carta, justo a las 00:00.</p>
          <button
            type="button"
            onClick={enable}
            disabled={status === "working"}
            style={{
              marginTop: "0.9rem",
              padding: "0.65rem 1.4rem",
              border: "1px solid var(--gold)",
              background: "var(--wine)",
              color: "var(--paper-light)",
              fontFamily: "var(--font-display)",
              letterSpacing: "0.14em",
              fontSize: "0.8rem",
              cursor: status === "working" ? "wait" : "pointer"
            }}
          >
            {status === "working" ? "ACTIVANDO…" : "ACTIVAR AVISO DE MEDIANOCHE"}
          </button>
          {status === "error" ? (
            <p style={{ ...textStyle, marginTop: "0.75rem", color: "var(--blood)" }}>
              No se pudo activar. Inténtalo de nuevo en un momento.
            </p>
          ) : null}
        </>
      )}
    </section>
  );
}
