import * as webpush from "web-push";
import { Redis } from "@upstash/redis";

export const SUBS_KEY = "luna:push-subscriptions";

export function getRedis(): Redis {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (!url || !token) {
    console.error("[Redis] Faltan variables de entorno:", {
      hasUrl: Boolean(url),
      hasToken: Boolean(token),
      hasLegacyUrl: Boolean(process.env.KV_REST_API_URL)
    });

    throw new Error(
      "Faltan UPSTASH_REDIS_REST_URL o UPSTASH_REDIS_REST_TOKEN."
    );
  }

  let parsedUrl: URL;

  try {
    parsedUrl = new URL(url);
  } catch {
    throw new Error("UPSTASH_REDIS_REST_URL no contiene una URL válida.");
  }

  if (parsedUrl.protocol !== "https:") {
    throw new Error("La URL de Upstash debe utilizar HTTPS.");
  }

  console.info("[Redis] Host configurado:", parsedUrl.hostname);

  return new Redis({
    url: url.replace(/\/+$/, ""),
    token
  });
}

export function configureWebPush(): void {
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  const subject = process.env.VAPID_SUBJECT ?? "mailto:zharkweek123@gmail.com";

  if (!publicKey || !privateKey) {
    throw new Error("Faltan las claves VAPID.");
  }

  webpush.setVapidDetails(subject, publicKey, privateKey);
}

export { webpush };