import type { DailyMessage } from "@/types";

/**
 * Cartas de ejemplo. Puedes reemplazar los títulos y textos sin tocar la lógica
 * del calendario. Cada carta se desbloquea a las 00:00 del día indicado.
 */
export const messages: DailyMessage[] = [
  {
    day: 17,
    title: "Donde comienza la noche",
    salutation: "A quien encontró esta primera carta:",
    paragraphs: [
      "Hay noches que parecen guardar una puerta secreta. Esta es una de ellas. Detrás de estas palabras comienza un pequeño viaje hecho de recuerdos, promesas y silencios que solo la noche sabe comprender.",
      "No busques prisa en estas páginas. Cada carta tiene su hora, como las campanas de una abadía antigua. Hoy solo quiero dejarte una certeza: incluso en la oscuridad más profunda, hay presencias capaces de volverla hermosa."
    ],
closing: "Que la primera estrella te encuentre en calma.",

  // Puedes colocar una foto diferente en cada noche o repetir la misma.
  photo: "/images/photos/noche-1.jpg",
  photoAlt: "Nuestra foto"  },
  {
    day: 18,
    title: "La rosa y la espina",
    salutation: "Mi dulce misterio:",
    paragraphs: [
      "Una rosa no pierde su belleza por tener espinas. Quizá por eso algunas formas de amar se parecen tanto a los jardines antiguos: requieren paciencia, cuidado y el valor de acercarse sin romper nada.",
      "Hoy deseo que recuerdes que lo delicado también puede ser fuerte. Que no tienes que esconder tus espinas para merecer que alguien admire tu flor."
    ],
closing: "Hay silencios que también dicen te quiero.",
photo: "/images/photos/noche-3.jpeg",
photoAlt: "Nuestra foto"  },
  {
    day: 19,
    title: "El idioma de los silencios",
    salutation: "A ti, que sabes escuchar la noche:",
    paragraphs: [
      "No todas las cosas importantes necesitan ser pronunciadas. Algunas viven en una mirada que se demora, en una presencia que acompaña o en ese silencio cómodo que no exige explicaciones.",
      "Ojalá nunca falten esos instantes en los que el mundo deja de hacer ruido y basta con saber que alguien está cerca."
    ],
closing: "Hay silencios que también dicen te quiero.",
photo: "/images/photos/noche-2.jpeg",
photoAlt: "Nuestra foto"  },
  {
    day: 20,
    title: "Un refugio entre ruinas",
    salutation: "Mi compañía favorita:",
    paragraphs: [
      "Hasta los castillos más imponentes conocen el paso del tiempo. Sus muros guardan grietas, historias y habitaciones que ya nadie visita. Y, aun así, una sola ventana iluminada puede hacer que todo parezca un hogar.",
      "Que nunca confundas estar en construcción con estar incompleta. También hay belleza en reconstruirse, piedra a piedra, sin dejar de ser una misma."
    ],
closing: "Que siempre encuentres un lugar donde descansar.",
photo: "/images/photos/noche-4.jpeg",
photoAlt: "Nuestra foto"  },
  {
    day: 21,
    title: "La promesa de las estrellas",
    salutation: "A mi estrella de invierno:",
    paragraphs: [
      "Las estrellas no compiten por iluminar el cielo. Cada una ocupa su lugar y, juntas, dibujan caminos para quien se atreve a mirar hacia arriba.",
      "No tienes que brillar de la misma manera todos los días. Incluso cuando te escondes detrás de las nubes, sigues siendo parte del cielo."
    ],
closing: "Que la noche te recuerde todo lo que vales.",
photo: "/images/photos/noche-5.jpeg",
photoAlt: "Nuestra foto"  },
  {
    day: 22,
    title: "El jardín que no duerme",
    salutation: "Querida alma nocturna:",
    paragraphs: [
      "En los jardines secretos hay flores que solo abren sus pétalos cuando el resto del mundo duerme. No son menos hermosas por elegir otro horario; simplemente obedecen a su propia naturaleza.",
      "Permítete florecer a tu ritmo. No hay calendario ajeno que pueda decidir cuándo es tu estación."
    ],
closing: "Que siempre tengas espacio para crecer.",
photo: "/images/photos/noche-6.jpeg",
photoAlt: "Nuestra foto"  },
  {
    day: 23,
    title: "Una vela encendida",
    salutation: "A quien ilumina mis pensamientos:",
    paragraphs: [
      "Una vela parece pequeña frente a una catedral oscura, pero basta su llama para revelar detalles que antes permanecían ocultos. A veces la esperanza funciona de la misma forma: no borra la noche, solo nos ayuda a atravesarla.",
      "Hoy quiero desearte una luz serena. Una que no te obligue a correr, que no te pida ser invencible y que permanezca encendida incluso en los días difíciles."
    ],
closing: "Con afecto, desde el otro lado de la noche.",
photo: "/images/photos/noche-7.jpeg",
photoAlt: "Nuestra foto"  },
  {
    day: 24,
    title: "La víspera de los deseos",
    salutation: "Mi deseo más bonito:",
    paragraphs: [
      "Esta noche el tiempo parece caminar más despacio. Las casas guardan recuerdos, las ventanas se llenan de luz y hasta el frío parece tener algo que contar.",
      "Entre todos los deseos que podrían escribirse en un pergamino, elijo uno sencillo: que la vida te devuelva en calma todo el cariño que entregas, y que nunca te falten motivos para sonreír."
    ],
closing: "Que esta víspera te abrace con suavidad.",
photo: "/images/photos/noche-8.jpeg",
photoAlt: "Nuestra foto"  },
  {
    day: 25,
    title: "Después de la medianoche",
    salutation: "A ti, incluso cuando el mundo calla:",
    paragraphs: [
      "Después de las celebraciones llega una quietud distinta. Quedan las luces, el eco de las voces y esa sensación extraña de que el tiempo nos ha regalado una pausa.",
      "Guarda lo que te hizo bien. Deja ir lo que pesó demasiado. No todo recuerdo necesita convertirse en equipaje; algunos pueden quedarse simplemente como una luz al fondo del camino."
    ],
closing: "Que lo bueno permanezca y lo difícil encuentre descanso.",
photo: "/images/photos/noche-9.jpeg",
photoAlt: "Nuestra foto"  },
  {
    day: 26,
    title: "El arte de permanecer",
    salutation: "Mi presencia elegida:",
    paragraphs: [
      "Permanecer no siempre significa quedarse inmóvil. A veces es aprender, cambiar de forma y volver a encontrarse sin perder la voluntad de cuidar aquello que importa.",
      "Admiro la belleza de quienes siguen intentando, incluso después de una noche larga. Ojalá te mires con la misma paciencia con la que mirarías una obra antigua: sin exigirle perfección para reconocer su valor."
    ],
closing: "Con respeto por cada una de tus versiones.",
photo: "/images/photos/noche-10.jpeg",
photoAlt: "Nuestra foto"  },
  {
    day: 27,
    title: "La música de los recuerdos",
    salutation: "A quien habita mis canciones:",
    paragraphs: [
      "Hay melodías que parecen abrir habitaciones dentro de la memoria. Una nota basta para volver a una tarde, una conversación o un instante que creíamos perdido.",
      "Ojalá la banda sonora de tus días tenga más momentos amables que despedidas. Y cuando una canción triste llegue, que puedas escucharla sin olvidar que todavía quedan muchas por descubrir."
    ],
closing: "Que nunca se apaguen tus canciones favoritas.",
photo: "/images/photos/noche-11.jpeg",
photoAlt: "Nuestra foto"  },
  {
    day: 28,
    title: "El hilo carmesí",
    salutation: "Mi encuentro improbable:",
    paragraphs: [
      "Las leyendas hablan de hilos invisibles que unen caminos que parecían destinados a no cruzarse. Tal vez no podamos verlos, pero hay encuentros que dejan una marca tan delicada como profunda.",
      "Gracias por los instantes compartidos, por las palabras que llegaron a tiempo y por hacer que algunos días ordinarios tengan el encanto de una historia extraordinaria."
    ],
    closing: "Que los caminos importantes sepan volver a encontrarse.",
    photo: "/images/photos/noche-12.jpeg",
    photoAlt: "Nuestra foto"

  },
  {
    day: 29,
    title: "La belleza de lo imperfecto",
    salutation: "A mi obra favorita sin terminar:",
    paragraphs: [
      "Los manuscritos antiguos conservan tachaduras, manchas y bordes gastados. Lejos de arruinar su historia, esas señales demuestran que alguien estuvo allí, sintió algo y dejó una huella.",
      "No necesitas tener todas las respuestas ni convertir cada tropiezo en una lección. Puedes ser una historia hermosa mientras todavía estás escribiendo sus páginas."
    ],
    closing: "Que nunca te falte compasión para contigo."
  },
  {
    day: 30,
    title: "Antes del último campanario",
    salutation: "A ti, al borde de otro comienzo:",
    paragraphs: [
      "El año se acerca a su última página. Quizá hubo días luminosos y otros que parecieron interminables, pero cada uno dejó algo en el camino: una respuesta, una pregunta o una fuerza que no sabías que tenías.",
      "Mira hacia atrás sin vivir allí. Agradece lo que merece gratitud y permite que lo demás descanse. Todavía hay puertas que no has abierto y noches que aún no conoces."
    ],
    closing: "El futuro también sabe escribir historias bonitas."
  },
  {
    day: 31,
    title: "La última carta, no el final",
    salutation: "A quien llegó hasta la última noche:",
    paragraphs: [
      "Quince noches han pasado desde la primera carta. Si estas palabras llegaron hasta ti, deseo que cada una haya sido una pequeña pausa, una rosa sobre el escritorio o una luz encendida en medio del invierno.",
      "Esta es la última página de este calendario, pero no tiene por qué ser el final de la historia. Los recuerdos no obedecen a las fechas y el cariño no se cierra cuando el reloj marca la medianoche.",
      "Gracias por abrir cada carta. Que el nuevo ciclo te encuentre rodeada de belleza, valentía y motivos para seguir soñando."
    ],
    closing: "Hasta que vuelva a abrirse el umbral."
  }
];
