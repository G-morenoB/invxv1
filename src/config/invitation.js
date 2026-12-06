/**
 * ─────────────────────────────────────────────────────────────
 *  TODA LA INFORMACIÓN DE LA INVITACIÓN VIVE AQUÍ
 *  Edita textos, fecha, horarios, música e imágenes en este archivo.
 * ─────────────────────────────────────────────────────────────
 */
export const invitation = {
  // Portada
  title: "Mis XV años",
  name: "Alejandra",

  // Fecha y hora de la ceremonia (la cuenta regresiva y el calendario la usan).
  // month: 1 = enero ... 12 = diciembre. hour en formato 24 h.
  event: { year: 2027, month: 1, day: 16, hour: 17, minute: 0 },

  // Música de fondo: coloca tu archivo en /public/music/ y ajusta el nombre.
  music: { src: "/music/alice.mp3", volume: 0.6 },

  // true  → los espacios vacíos muestran un recuadro punteado con su nombre.
  // false → los espacios sin imagen no se ven (úsalo al terminar).
  showPlaceholders: true,

  intro: {
    buttonLabel: "Dale clic para empezar la magia",
    paragraphs: [
      "Hay historias y personas que se quedan en el corazón para siempre.",
      "Me haría muy feliz que me acompañen en esta noche tan mágica para crear juntos un recuerdo inolvidable."
        ],
  },

  saveTheDate: { title: "Guarda la fecha" },

  countdown: { title: "Solo faltan", finished: "¡Llegó el gran día!" },

  ceremony: {
    title: "Misa",
    place: "Iglesia María Estrella del Mar",
    address: "Fuerza Aérea Mexicana(Pie de la cuesta)",
    time: "5:00 PM",
    buttonLabel: "Ver ubicación",
    mapUrl: "https://maps.app.goo.gl/tEM3RkkBFpTfaeGu7?g_st=ic", // ← pega aquí el enlace de Google Maps
  },

  reception: {
    title: "Recepción",
    place: "Campo de futbol",
    address: "Piedras azules",
    time: "7:30 PM",
    buttonLabel: "Ver ubicación",
    mapUrl: "https://maps.app.goo.gl/nnEaxSDtnvxd6SmV7",
  },

  gallery: {
    title: "Galería",
    // Rutas de tus fotos (guárdalas en /public/gallery/). Agrega o quita las que quieras.
    // Mientras estén vacías se ven recuadros punteados.
    photos: ["/gallery/1.jpg", "/gallery/2.jpe", "/gallery/3.jpe", "/gallery/4.jpe", "/gallery/5.jpe", "/gallery/6.jpe"],
    autoplayMs: 2700, // tiempo entre fotos; 0 = sin avance automático
  },

gift: {
  title: "Opciones de regalo", // ponlo vacío para ocultar el título; ej. "Sugerencia de regalo"
  intro: "Mi mejor regalo es compartir contigo este gran día... Sin embargo, si deseas obsequiarme algo puedo sugerir:",
  options: [
    { icon: "money", title: "Lluvia de sobres", note: "" },
    { icon: "gift", title: "Regalo sorpresa", note: "" },
  ],
  outro: "¡Gracias, me encantará!",
},

  parents: {
    intro: "Acompañada siempre por el amor de mis padres:",
    mother: ["Diocelina", "Leyva López"],
    father: ["Alejandro", "Cruz Manzanarez"],
    intro2: "Y mi madrina:",
    madrina: ["Matilde", "López Mendoza"],
    thanks: "Gracias a quienes hacen este día aún más especial con su amor y compañía.",
  },

  /**
   * ─── FONDOS DE PANTALLA ───
   * Guárdalos en /public/backgrounds/. Para cambiar uno, reemplaza el archivo
   * o cambia la ruta. Si una ruta queda vacía se usa un color liso.
   */
  backgrounds: {
    cover: "/backgrounds/portada1.jpg",
    countdown: "/backgrounds/cuenta-regresiva.jpg",
    gift: "/backgrounds/regalo.jpg",
    gallery: "/backgrounds/galeria.jpg",
    parents: "/backgrounds/padres.jpg",
  },

  /**
   * ─── IMÁGENES ───
   * Cada clave es un espacio. Pon la ruta de tu imagen (PNG con fondo transparente
   * de preferencia) guardada en /public/images/, por ejemplo: "/images/reloj.png".
   * Si la dejas vacía ("") se muestra el recuadro punteado.
   */
  images: {
    // Portada
    coverTopLeft: "/images/reloj.png", // reloj de bolsillo
    coverTopRight: "/images/carta.jpe", // cartas
    coverBottomLeft: "/images/naipe.jpe", // naipe
    coverBottomRight: "/images/hongo.png", // hongo
    // Intro
    introTopLeft: "/images/cartaq.jpg", // naipe
    introMiddleLeft: "/images/sombrero.png", // sombrero de copa
    introRight: "/images/rose.png", // rosa
    introBottomRight: "/images/cartaj.jpg", // naipe
    // Save the date
    saveTopRight: "/images/botella.png", // frasco "Drink me"
    saveLeft: "/images/rosaazul.png", // rosa azul
    // Cuenta regresiva
    countdownRabbit: "/images/conejoreloj.png", // conejo blanco
    // Eventos
    ceremonyImage: "/images/libros.png", // libros, taza, reloj
    receptionImage: "/images/sombreroNaipes.png", // sombrero con naipes
    // Regalo
    giftRabbit: "/images/conejo.png", // conejo con trompeta
    giftBag: "/images/alicia.png", // bolsas de regalo
    // Padres
    parentsTopLeft: "/images/conejocarta.png", // carta
    parentsTopRight: "/images/corona.png", // corona
    parentsLeft: "/images/queen.png", // libro / naipe
    parentsBottomLeft: "", // cartas
    parentsBottomRight: "/images/amarillo.png", // cartas
  },
};
