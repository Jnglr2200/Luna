import * as webpush from "web-push";
import { Redis } from "@upstash/redis";

export const SUBS_KEY = "luna:push-subscriptions";

export function getRedis(): Redis {
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  if (!url || !token) {
    throw new Error("Faltan las variables de Upstash Redis (URL y TOKEN).");
  }
  return new Redis({ url, token });
}

export function configureWebPush(): void {
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  const subject = process.env.VAPID_SUBJECT ?? "mailto:luna@example.com";
  if (!publicKey || !privateKey) {
    throw new Error("Faltan las claves VAPID.");
  }
  webpush.setVapidDetails(subject, publicKey, privateKey);
}

export { webpush };
