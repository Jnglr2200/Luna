# Luna

Luna es una experiencia web de cartas diarias con estética gótica, medieval y romántica. Cada carta se desbloquea a las 00:00 entre el 17 y el 31 de diciembre. Las cartas anteriores se pueden volver a leer, pero las futuras permanecen bloqueadas.

## Requisitos

- Node.js 20.9 o superior.
- npm (incluido con Node.js).

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Para comprobar tipos y generar la versión de producción:

```bash
npm run typecheck
npm run build
npm start
```

## Personalizar las cartas

Edita `src/data/messages.ts`. El archivo contiene 15 objetos, uno por cada día del 17 al 31 de diciembre. Cada objeto tiene:

- `day`: día de diciembre en el que se desbloquea.
- `title`: título de la carta.
- `salutation`: saludo inicial.
- `paragraphs`: párrafos del mensaje.
- `closing`: frase de cierre.

No hace falta modificar los componentes ni la lógica del calendario para cambiar los textos.

## Añadir música local

Copia tus archivos MP3 a `public/music/` y actualiza `src/data/playlist.ts` con el título y nombre exacto de cada archivo. El reproductor usa el elemento de audio nativo del navegador; no consulta Spotify ni servicios externos. Los MP3 de ejemplo no están incluidos.

El vinilo gira únicamente mientras el audio se reproduce. Pasa el cursor sobre él en escritorio o tócalo en móvil para mostrar los controles.

## Calendario y zona horaria

La fecha se calcula en el navegador usando la zona horaria local del dispositivo visitante:

- Del 17 al 31 de diciembre: el archivo está abierto.
- A las 00:00 locales de cada día: se desbloquea la carta correspondiente.
- Antes del 17 de diciembre: se muestra la cuenta atrás para la apertura de ese mismo año.
- Desde el 1 de enero hasta el 16 de diciembre: se muestra la cuenta atrás para el 17 de diciembre siguiente.

La temporada se repite automáticamente cada año. No hay que actualizar manualmente el año.

## Estructura

```text
luna/
├── public/
│   ├── images/
│   │   ├── luna-mark.svg
│   │   └── rose-ornament.svg
│   └── music/
│       └── README.md
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── Background.tsx
│   │   ├── Countdown.tsx
│   │   ├── DayIndicator.tsx
│   │   ├── DayNavigation.tsx
│   │   ├── Header.tsx
│   │   ├── MessageCard.tsx
│   │   └── VinylPlayer.tsx
│   ├── data/
│   │   ├── messages.ts
│   │   └── playlist.ts
│   ├── lib/
│   │   ├── date.ts
│   │   └── utils.ts
│   └── types/
│       └── index.ts
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## Despliegue en Vercel

1. Sube el proyecto a un repositorio de GitHub.
2. En Vercel, importa el repositorio.
3. Mantén los valores de detección automática de Next.js y ejecuta el despliegue.
4. No se necesitan variables de entorno.

Asegúrate de subir también los MP3 a `public/music/` si quieres que la música esté disponible en producción. Los archivos locales se sirven como recursos estáticos desde el mismo dominio.
