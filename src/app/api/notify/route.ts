import { NextResponse } from "next/server";
import type { PushSubscription } from "web-push";
import { LUNA_END_DAY, LUNA_START_DAY, LUNA_TOTAL_NIGHTS } from "@/lib/date";
import { configureWebPush, getRedis, SUBS_KEY, webpush } from "@/lib/push";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Zona horaria en la que se calcula "qué noche es" (Ecuador continental: UTC-5).
const TZ = process.env.NOTIFY_TZ ?? "America/Guayaquil";

function getLocalDate(now: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "numeric",
    day: "numeric"
  }).formatToParts(now);
  const pick = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return { month: pick("month"), day: pick("day") };
}

function isAuthorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const bearer = request.headers.get("authorization");
  const key = new URL(request.url).searchParams.get("key");
  return bearer === `Bearer ${secret}` || key === secret;
}

async function handle(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ ok: false, error: "No autorizado" }, { status: 401 });
  }

  const url = new URL(request.url);
  const isTest = url.searchParams.get("test") === "1";
  const { month, day } = getLocalDate(new Date());
  const inSeason = month === 12 && day >= LUNA_START_DAY && day <= LUNA_END_DAY;

  // Fuera de temporada solo se envía si es una prueba explícita.
  if (!inSeason && !isTest) {
    return NextResponse.json({ ok: true, sent: 0, reason: "fuera de temporada" });
  }

  const night = inSeason ? day - LUNA_START_DAY + 1 : 0;
  const payload = JSON.stringify(
    isTest
      ? {
          title: "Luna 🌙 (prueba)",
          body: "Si lees esto, los avisos de medianoche funcionan.",
          url: "/"
        }
      : {
          title: "Luna 🌙",
          body:
            night === LUNA_TOTAL_NIGHTS
              ? "Es la última noche. Tu carta te está esperando."
              : `Es medianoche. La carta de la noche ${night} ya está abierta.`,
          url: "/"
        }
  );

  try {
    configureWebPush();
    const redis = getRedis();
    const stored = (await redis.hgetall<Record<string, unknown>>(SUBS_KEY)) ?? {};
    const entries = Object.entries(stored);

    let sent = 0;
    let removed = 0;
    let failed = 0;

    await Promise.all(
      entries.map(async ([endpoint, raw]) => {
        const subscription = (typeof raw === "string" ? JSON.parse(raw) : raw) as PushSubscription;
        try {
          await webpush.sendNotification(subscription, payload, {
            TTL: 60 * 60 * 6, // si el teléfono está apagado, se entrega al encender (hasta 6 h)
            urgency: "high"
          });
          sent += 1;
        } catch (error) {
          const status = (error as { statusCode?: number }).statusCode;
          if (status === 404 || status === 410) {
            await redis.hdel(SUBS_KEY, endpoint); // suscripción caducada
            removed += 1;
          } else {
            failed += 1;
            console.error("push error", status, error);
          }
        }
      })
    );

    return NextResponse.json({ ok: true, night, subscribers: entries.length, sent, removed, failed });
  } catch (error) {
    console.error("notify:", error);
    return NextResponse.json({ ok: false, error: "Error al enviar" }, { status: 500 });
  }
}

export const GET = handle;
export const POST = handle;
