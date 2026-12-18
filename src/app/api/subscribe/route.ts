import { NextResponse } from "next/server";
import type { PushSubscription } from "web-push";
import { getRedis, SUBS_KEY } from "@/lib/push";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isValidSubscription(value: unknown): value is PushSubscription {
  const sub = value as PushSubscription | null;
  return Boolean(
    sub &&
      typeof sub.endpoint === "string" &&
      sub.endpoint.startsWith("https://") &&
      sub.keys &&
      typeof sub.keys.p256dh === "string" &&
      typeof sub.keys.auth === "string"
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "JSON inválido" }, { status: 400 });
  }

  if (!isValidSubscription(body)) {
    return NextResponse.json({ ok: false, error: "Suscripción inválida" }, { status: 400 });
  }

  try {
    // Un hash por endpoint evita duplicados si vuelve a pulsar el botón.
    await getRedis().hset(SUBS_KEY, { [body.endpoint]: JSON.stringify(body) });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("subscribe:", error);
    return NextResponse.json({ ok: false, error: "No se pudo guardar" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { endpoint } = (await request.json()) as { endpoint?: string };
    if (!endpoint) return NextResponse.json({ ok: false }, { status: 400 });
    await getRedis().hdel(SUBS_KEY, endpoint);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
