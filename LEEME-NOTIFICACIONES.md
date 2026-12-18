# Aviso de medianoche para Luna

Cada noche del 17 al 31 de diciembre, a las 00:00 (hora de Ecuador), llega una
notificación al teléfono de ella aunque tenga el navegador cerrado.

## Cómo funciona
1. En la web aparece el botón "Activar aviso de medianoche". Ella lo pulsa **una vez** y acepta el permiso.
2. Su dispositivo queda guardado en Upstash Redis.
3. Un cron externo llama a `/api/notify` a las 00:00 y el servidor envía el push.

## Pasos

1. Copia estos archivos encima de tu proyecto `luna` y ejecuta `npm install`.
2. Genera las claves: `npx web-push generate-vapid-keys`
3. Crea una base Redis gratis en https://upstash.com (o desde Vercel → Storage → Upstash Redis).
4. En Vercel → Settings → Environment Variables agrega (ver `.env.example`):
   `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`,
   `CRON_SECRET`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`.
   Después vuelve a desplegar (redeploy).
5. Pídele que abra el sitio desde su teléfono y pulse el botón.
   - **iPhone (iOS 16.4+)**: primero "Compartir → Añadir a pantalla de inicio", abrir Luna desde ese icono y ahí pulsar el botón. En Safari normal no funciona.
   - **Android**: Chrome funciona directamente.
6. Prueba al instante, sin esperar la medianoche:
   `https://TU-SITIO.vercel.app/api/notify?key=TU_CRON_SECRET&test=1`
7. Programa el envío en https://cron-job.org (gratis):
   - URL: `https://TU-SITIO.vercel.app/api/notify?key=TU_CRON_SECRET`
   - Zona horaria: `America/Guayaquil`
   - Horario personalizado (crontab): `0 0 17-31 12 *`
   (El cron de Vercel en plan Hobby puede retrasarse hasta una hora, por eso no se usa.)

## Límites a tener presentes
- El push suele llegar en segundos, pero ni Google ni Apple garantizan el segundo exacto.
- Solo avisa en los dispositivos donde ella pulsó el botón.
- Si ella bloquea las notificaciones del navegador, no llegará nada.
