export const STORY_DAY = 18;
export const SHOW_PLACEHOLDERS = true; // true mientras faltan fotos. Poner false al publicar

export interface Moment {
  id: string;
  chapter?: string;
  date: string;
  title: string;
  message: string[]; // cada elemento es un párrafo
  photos?: number; // cantidad de fotos (por defecto 0)
}

export type BookMoment = Moment & { files: string[] };

export const COVER = {
  kicker: "18 de diciembre",
  title: "Nuestra historia",
  text: "Hoy no te dejo solo una frase. Te dejo el camino completo, como un libro que fuimos escribiendo sin saberlo: cómo empezamos, cómo nos perdimos, cómo volvimos y todo lo que hemos vivido desde entonces. Pasa las páginas con calma, detente donde quieras y recuerda conmigo.",
};

// Recreación del chat. Cambia los textos por los mensajes reales si los tienes.
export const CHAT = {
  contact: "Oriana",
  chapter: "Donde empezó todo",
  date: "18 de diciembre de 2019",
  title: "Un mensaje y una pregunta",
  messages: [
    { from: "her", text: "Oye, ¿por qué siempre le reaccionas a lo que pongo?" },
    { from: "me", text: "Porque sí." },
  ] as { from: "her" | "me"; text: string }[],
  text: [
    "Todo empezó con un mensaje tuyo. Querías saber por qué yo le reaccionaba a lo que publicabas, y esa pregunta, tan pequeña y tan casual, fue la puerta que abrió todo lo demás. Yo te respondí que porque sí, sin pensarlo mucho, sin imaginar que esa respuesta era la primera línea de una historia que todavía seguimos escribiendo.",
    "A veces la vida no avisa. No hubo música de fondo ni señales, solo una conversación normal en un día cualquiera de diciembre. Pero hoy, cuando lo miro desde aquí, entiendo que ese fue el comienzo de todo lo que somos. Si pudiera volver a ese día, volvería a reaccionar a todo lo que pusieras, solo para que me volvieras a preguntar.",
  ],
};

const moments: Moment[] = [
  {
    id: "02",
    date: "Los años que siguieron",
    title: "Lo que aprendimos a golpes",
    message: [
      "No todo fue fácil. Tuvimos muchas trabas, y la verdad es que muchas de ellas las pusimos nosotros mismos. Cometimos errores, de esos que duelen cuando uno los recuerda. No supimos escucharnos como merecíamos, hablamos cuando debíamos callar y callamos cuando debíamos hablar, y los dos terminamos sufriendo por cosas que quizá se habrían resuelto con un poco más de paciencia.",
      "Nos alejamos. Y aunque ese tiempo separados dolió, también nos hizo crecer. Cada uno tuvo que mirarse por dentro, entender qué había hecho mal y aprender a ser mejor persona. Me arrepentí de muchas cosas, y sé que tú también. Ese arrepentimiento, lejos de destruirnos, nos dejó algo valioso: la certeza de lo que no queríamos volver a repetir.",
      "Hoy no cuento esos años como una herida abierta, sino como el taller donde nos fuimos formando. Sin esos errores no habríamos aprendido a querernos con más calma, con más respeto y con más ganas de escucharnos. Lo que vino después no habría sido posible sin todo esto, y por eso, aunque duelan, también les doy las gracias.",
    ],
  },
  {
    id: "03",
    chapter: "Volver a empezar",
    date: "25 de noviembre de 2023",
    title: "Empezar otra vez, pero distinto",
    photos: 1,
    message: [
      "Volvimos a empezar, como lo hicimos muchas veces antes, pero esta vez se sintió distinto. No sé explicarlo del todo: era como si, después de todo lo vivido, los dos hubiéramos llegado con las manos más abiertas y el corazón más tranquilo. Ya no éramos las mismas personas que se habían herido, y creo que los dos lo notamos desde el primer momento.",
      "Ese 26 de diciembre me diste nuestro primer beso. Fue un momento pequeño en el tiempo y enorme para mí. Recuerdo los nervios, la emoción y esa sensación de que, por fin, algo estaba encajando. Ahí entendí que esta vez sí podía funcionar, no porque fuera perfecto, sino porque los dos queríamos hacerlo bien.",
    ],
  },
   {
    id: "04",
    date: "1 de abril de 2024",
    title: "Un sí que lo cambió todo",
    photos: 1,
    message: [
      "Pasaron muchas cosas entre aquel beso y este día: muchas conversaciones, muchas dudas, muchas ganas. Hasta que llegó el 1 de abril de 2024 y te pedí que fueras mi novia de la peor forma posible: con una página, y con un botón de \"no\" que no hacía nada por mucho que lo tocaras. Lo sé, fue una trampa, y tienes todo el derecho de recordármelo y de reírte de mí.",
      "Mereces una pregunta de verdad, hecha de frente, con la voz y sin trucos de por medio. Aun así, dijiste que sí, y quiero creer que lo dijiste por quien soy y no porque el botón no te dejara otra opción. Ese sí cambió todo, y desde ese día entendí que lo que importa es lo que viene después: el trabajo bonito y diario de construir una relación.",
      "Por eso este libro no tiene trampas ni botones que se escapen. Aquí solo hay lo que siento, y lo que siento es que te elegiría otra vez, esta vez bien hecho.",
    ],
  },
  {
    id: "05",
    chapter: "Conocernos de verdad",
    date: "Nuestros primeros meses",
    title: "Dos versiones nuevas",
    photos:2,
    message: [
      "Cuando empezamos a ser novios, empezamos también a conocernos de verdad. Descubrí una versión tuya que no conocía, con otros gestos, otras manías y otras formas de querer, y tú descubriste una versión mía que tampoco conocías. Convivir con esa versión nueva del otro fue una de las partes más bonitas y más reales del comienzo.",
      "Yo empecé a visitarte, y cada visita era una pequeña alegría que esperaba durante días. Los dos hacíamos cosas para complacer al otro: detalles sencillos, mensajes, sorpresas pequeñas, cosas que a simple vista no parecen mucho. Pero ahí aprendí que el amor casi nunca se nota en lo grande; se nota en las cosas pequeñas que uno hace solo porque quiere ver feliz al otro.",
    ],
  },
  {
    id: "06",
    date: "11 de junio y 14 de julio de 2024",
    title: "Nuestros primeros cumpleaños",
    photos: 2,
    message: [
      "Vivimos nuestros primeros cumpleaños juntos, el 11 de junio y el 14 de julio, y los dos estuvieron llenos de regalos que ninguno esperaba. Cada detalle llegó con una intención: demostrarle al otro cuánto importaba.",
      "Descubrí que celebrar tu vida es uno de los privilegios más lindos de estar contigo. Pensar en qué te haría feliz, buscarlo, esperar tu cara al recibirlo... todo eso me enseñó que querer a alguien también es agradecer que exista, y yo agradezco cada año que te tengo.",
    ],
  },
  {
    id: "07",
    date: "10 y 13 de julio de 2024",
    title: "Mi graduación",
    photos: 2,
    message: [
      "Estuviste conmigo en la misa del 10 de julio y en mi graduación el 13. Un logro que me costó años, esfuerzo y muchas noches difíciles, y tú estabas ahí, acompañándome, como si también fuera tuyo. Y en cierta forma lo fue, porque tu apoyo estuvo presente en el camino.",
      "Cuando miré hacia donde estabas y te vi ahí, entendí lo que significa tener a alguien de verdad. No fuiste solo una invitada a mi celebración; fuiste parte de ella. Nunca voy a olvidar que en uno de los días más importantes de mi vida, tú estabas a mi lado.",
    ],
  },
  {
    id: "08",
    date: "5 de septiembre de 2024",
    title: "Nuestra primera playa",
    photos: 2,
    message: [
      "El 5 de septiembre de 2024 fuimos por primera vez a la playa juntos. Sol, sal, el sonido del mar y tú a mi lado. Era un plan sencillo, pero se sintió como uno de esos días que uno quiere guardar para siempre.",
      "Entre risas, arena y silencios tranquilos me di cuenta de algo: cualquier lugar es mejor cuando vas a mi lado. No necesitaba nada más que ese rato contigo, sin prisa y sin pendientes, viendo el mar y sintiéndome en calma.",
    ],
  },
  {
    id: "09",
    date: "29 de septiembre de 2024",
    title: "La sorpresa que no esperaba",
    photos: 1,
    message: [
      "El 29 de septiembre, en el recibimiento de Emaús, me sorprendiste con algo que nunca me hubiera imaginado. Yo llegué sin esperar nada y tú ya tenías todo pensado: cada detalle, cada palabra, cada gesto.",
      "Más que la sorpresa, lo que recuerdo es lo que sentí al darme cuenta de cuánto te habías esforzado por mí, del cariño que había detrás de todo eso. Me hiciste sentir querido de una forma que me costó explicar con palabras, y aún hoy no sé si lo logro. Gracias por pensar tanto en mí.",
    ],
  },
  {
    id: "10",
    date: "Después de esa sorpresa",
    title: "Altas, bajas y seguir eligiéndonos",
    
    message: [
      "No todo fueron sorpresas y abrazos. Tuvimos nuestras altas y bajas: días en que costaba entendernos y momentos en que las dudas pesaban. Pero incluso en esos días nos seguimos eligiendo, y eso, para mí, dice más que cualquier día perfecto.",
      "Llegamos a nuestra segunda ida a la playa, y mientras caminábamos por la orilla entendí que lo nuestro no es la ausencia de problemas, sino la decisión de quedarnos aun cuando cuesta. Ahí empecé a creer que podíamos con lo que viniera.",
    ],
  },
  {
    id: "11",
    chapter: "Nuestro primer año",
    date: "14 de febrero de 2025",
    title: "Nuestro primer 14 de febrero",
    photos: 1,
    message: [
      "Nuestro primer 14 de febrero como novios. No necesitamos nada extraordinario: bastó estar juntos y saber que, esta vez, nos tocaba celebrarnos de verdad. Después de todo lo que habíamos pasado para llegar hasta ahí, cada detalle del día tenía un valor especial.",
      "Me gustó vernos tranquilos, sin la presión de que todo saliera perfecto. Entendí que el amor bonito no necesita grandes escenarios; necesita compañía, paciencia y ganas de seguir.",
    ],
  },
  {
    id: "12",
    date: "1 de abril de 2025",
    title: "Nuestro primer aniversario",
    photos: 1,
    message: [
      "Un año de novios. Un año de aprender, de equivocarnos, de pedirnos perdón y de intentarlo otra vez. Cuando miré todo lo que habíamos recorrido, sentí orgullo: por ti, por mí y por nosotros, por no habernos soltado cuando era más fácil hacerlo.",
      "Ese año no fue perfecto, pero fue real, y lo real vale más. Cada discusión superada, cada risa compartida y cada día que decidimos quedarnos nos fue construyendo. Gracias por ese primer año; gracias por ser mi compañera en él.",
    ],
  },
  {
    id: "13",
    date: "Semana Santa de 2025",
    title: "Nuestra primera Semana Santa",
    photos: 2,
    message: [
      "Nuestra primera Semana Santa como novios. Un tiempo distinto, más tranquilo y más reflexivo, en el que aprendí a compartir contigo también las cosas que nos mueven por dentro: lo que creemos y lo que sentimos.",
      "Fueron días sencillos y bonitos. Me di cuenta de lo mucho que me gusta que formes parte de estos momentos importantes del año, y de lo especial que es tener a alguien con quien compartir tanto lo alegre como lo profundo.",
    ],
  },
  {
    id: "14",
    date: "2 de mayo de 2025",
    title: "Te fui a ver bailar",
    photos: 2,
    message: [
      "El 2 de mayo de 2025 te fui a ver bailar. Verte hacer algo que te apasiona, moviéndote con esa seguridad y esa alegría, fue de esos momentos en los que uno se siente orgulloso sin poder disimularlo.",
      "Y como somos nosotros, terminamos divirtiéndonos de más, haciéndole bromas a la gente sin querer y riéndonos hasta no poder más. Ahí me quedó clarísimo que contigo hasta lo más tonto se convierte en un recuerdo precioso.",
    ],
  },
  {
    id: "15",
    chapter: "Crecer juntos",
    date: "11/6 -- 14/7 de 2025",
    title: "Segundos cumpleaños",
    photos: 2
    ,
    message: [
      "Llegaron nuestros segundos cumpleaños juntos, y con ellos más celebraciones, más detalles y más gratitud. Ya no eran los primeros nervios, sino algo más tranquilo y más profundo: la tranquilidad de saber que te tengo a mi lado otro año más.",
      "El 6 de agosto fuimos a jugar play juntos. Nada del otro mundo, y justo por eso fue perfecto: tú, yo, risas, un mando en la mano y el tiempo sin prisa. Descubrí que mis planes favoritos son los más simples, siempre que sean contigo.",
    ],
  },
  {
    id: "16",
    date: "17, 18 y 19 de octubre de 2025",
    title: "Tu Emaús",
    photos: 1,
    message: [
      "Hubo un momento en que te peleaste con Diosito, y sé que a veces las cosas pesan y uno necesita respuestas. Aun así, decidiste hacer Emaús, y fue una decisión valiente. Los días 17, 18 y 19 de octubre de 2025 fueron tres días tuyos, de ti con lo más profundo de ti.",
      "Yo solo quería que supieras que, pasara lo que pasara allí dentro, tenías a alguien orgulloso de ti, esperándote. Admiro profundamente lo que hiciste. Me enseñaste que volver a empezar, con Dios, con uno mismo y con los demás, también es un acto de valentía.",
    ],
  },
  {
    id: "17",
    date: "22 de noviembre de 2025",
    title: "Un matrimonio juntos",
    photos: 2,
    message: [
      "El 22 de noviembre de 2025 fuimos juntos a un matrimonio. Verlos prometerse amor frente a todos me hizo pensar en lo que significa construir algo con paciencia, día tras día, con constancia y con fe.",
      "Mientras los miraba, te miré a ti, y pensé que cada paso que damos juntos también es una promesa silenciosa. No hace falta un altar para saber que quiero seguir caminando a tu lado.",
    ],
  },
  {
    id: "18",
    date: "24 de diciembre de 2025",
    title: "Nuestra primera Navidad",
    photos: 2,
    message: [
      "Nuestra primera Navidad juntos. No fue la fecha lo que la hizo especial, sino quién estaba a mi lado. Las luces, la cena y la compañía cobraron otro sentido porque las compartía contigo.",
      "Desde ese 24 de diciembre, diciembre tiene otro significado para mí. Ya no es solo el final del año; es el mes en el que empecé a ver con claridad lo afortunado que soy de tenerte. Y hoy, un año después, sigo sintiendo lo mismo.",
    ],
  },
  {
    id: "19",
    chapter: "Nuestro segundo año",
    date: "14 de febrero de 2026",
    title: "Otro 14 de febrero",
    photos: 2,
    message: [
      "Nuestro segundo 14 de febrero. Ya no éramos los mismos del primero: nos conocíamos más, nos cuidábamos mejor y nos queríamos con más calma.",
      "Descubrí que el amor con el tiempo no pierde brillo, solo cambia de forma. Se vuelve más tranquilo, más profundo y más seguro. Y esa seguridad de saber que estás ahí es uno de los regalos más grandes que me has dado.",
    ],
  },
  {
    id: "20",
    date: "1 de abril de 2026",
    title: "Dos años",
    photos: 1,
    message: [
      "Dos años juntos. Dos años aprendiendo a querernos bien, con todo lo bonito y todo lo difícil que eso trae. A veces me detengo a pensar en lo que éramos al principio y en lo que somos ahora, y me llena de orgullo ver cuánto hemos crecido.",
      "Aún nos falta mucho por aprender, pero aquí seguimos, y eso es lo que más valoro. Gracias por estos dos años; gracias por cada día en que, a pesar de todo, elegiste seguir conmigo.",
    ],
  },
  {
    id: "21",
    date: "Semana Santa de 2026",
    title: "Otra Semana Santa",
    photos: 2,
    message: [
      "Nuestra segunda Semana Santa juntos. Tener ya una costumbre contigo, algo que se repite y que uno espera con ilusión, me hace sentir que estamos construyendo algo que dura.",
      "Las tradiciones pequeñas son las que van tejiendo una vida compartida. Y yo quiero tener contigo muchas más: muchas Semanas Santas, muchas Navidades y muchos días cualquiera que, por estar contigo, dejan de serlo.",
    ],
  },
  {
    id: "22",
    date: "Junio y julio de 2026",
    title: "Nuestro tercer cumpleaños juntos",
    photos: 2,
    message: [
      "Tres cumpleaños ya. Tres años celebrando que existes y celebrando que coincidimos. Cada vez me gusta más celebrarte, porque cada vez te conozco más y sé mejor lo que te hace feliz.",
      "Gracias por dejarme ser parte del tuyo y por ser parte del mío. Ojalá pueda seguir celebrándote muchos años más, con la misma ilusión del primero y con el cariño que solo da el tiempo.",
    ],
  },
  {
    id: "23",
    date: "13 de septiembre de 2026",
    title: "Pollo, solo tú y yo",
    photos: 2,
    message: [
      "El 13 de septiembre de 2026 salimos a comer pollo, por primera vez solos. Una salida tan simple y tan nuestra, sin mucho plan ni gran ocasión: solo tú, yo y una mesa.",
      "Me di cuenta de que no necesito planes grandes para ser feliz. Contigo, una conversación y algo de comer bastan. Esos momentos pequeños y cotidianos son los que más guardo, porque son los que más se parecen a la vida real que quiero tener contigo.",
    ],
  },
   {
    id: "24",
    date: "25 de noviembre de 2026",
    title: "El encendido de luces",
    photos: 2,
    message: [
      "Un 25 de noviembre, en el encendido de luces, estuvimos solo tú y yo. Fue un plan sencillo, de esos que uno hace sin esperar que se vuelvan recuerdo, pero todo estaba iluminado y había algo especial en el ambiente.",
      "Caminamos, miramos cada luz, nos reímos y nos quedamos un rato sin decir nada, solo disfrutando de estar juntos.solo nosotros dos y el inicio de diciembre.",
      "Hay luces por todos lados en esta época, pero esa noche la que más brillaba era tenerte a mi lado. Hay días que parecen normales y terminan siendo de los más bonitos, y ese fue uno de ellos.",
    ],
  },
  {
    id: "25",
    date: "Domingo 13 de diciembre de 2026",
    title: "Las luces de la plaza",
    photos: 2,
    message: [
      "El domingo 13 de diciembre fuimos a ver otras luces, distintas a las del encendido: una plaza decorada, con adornos por todos lados y ese ambiente de diciembre que se siente apenas llegas. Esta vez fuimos con mi familia, y fuimos de twins.",
      "Es el recuerdo más reciente que tengo contigo, y por eso lo dejé de último en este libro. Verte parte de mi gente, entre los míos, me llenó el corazón. Reías, mirabas todo con curiosidad como si siempre hubieras estado ahí.",
      "Me di cuenta de que ya no eres solo mi novia: eres alguien a quien mi familia también quiere cerca. Pensé en todo lo que hemos recorrido desde aquel primer mensaje en 2019 hasta una noche así, y entendí que lo que más valoro son los días tranquilos que se sienten como hogar. Quiero muchos más como este contigo.",
    ],
  },
];

// Numeración de fotos: 1.jpg, 2.jpg, 3.jpg... en orden de aparición
let counter = 0;
export const book: BookMoment[] = moments.map((m) => {
  const files = Array.from({ length: m.photos ?? 0 }, () => `/fotos/historia/${++counter}.jpg`);
  return { ...m, files };
});

export const END = {
  title: "Y así vamos",
  paragraphs: [
    "Con altas y bajas, con muchos problemas, situaciones y heridas, pero todavía eligiéndonos y amándonos.",
    "No somos una historia perfecta, y no quiero serlo. Somos una historia real, hecha de intentos, de perdones, de risas y de decisiones diarias de quedarnos.",
  ],
};

export const LETTER = {
  pages: [
    {
      title: "Lo que quiero decirte",
      paragraphs: [
        "Mi amor, llegar hasta aquí no fue fácil. Hubo discusiones, silencios, errores míos y errores tuyos, y momentos en los que pensamos que ya no se podía. Sería mentirte decir que todo fue bonito; también hubo heridas, y no quiero fingir que no existieron.",
        "Pero cuando miro todo el camino, no veo solo lo que dolió. Veo que cada vez que se puso difícil, los dos volvimos a intentarlo. Veo a dos personas que se equivocaron, aprendieron y regresaron, y eso, para mí, vale más que una historia perfecta.",
        "Si algo me enseñaron los años difíciles, fue a valorarte como mereces: a no dar por sentado tu cariño, tu paciencia ni tu manera de estar.",
      ],
    },
    {
      title: "Quiénes queremos ser",
      paragraphs: [
        "Nuestro pasado no define quiénes somos; define lo que aprendimos. Quiénes somos lo decidimos hoy, y quiénes queremos ser lo vamos construyendo cada día, con cada conversación, con cada gesto y con cada decisión de quedarnos.",
        "Yo quiero ser alguien que te escuche mejor, que se quede cuando sea difícil, que pida perdón a tiempo, que no deje que el orgullo gane y que nunca deje de valorar lo pequeño. Quiero ser el lugar al que quieras volver al final de cada día.",
        "Quiero cuidar tu risa, tus sueños, tu fe y hasta tus días malos. Quiero que cuando todo pese, recuerdes que no estás sola, que aquí hay alguien que te ama y que no se va.",
      ],
    },
    {
      title: "Te elijo",
      paragraphs: [
        "Quiero seguir siendo tu novio. No por costumbre, ni solo por todo lo que ya vivimos, sino porque te sigo eligiendo, con tus días buenos y con los difíciles, igual que tú me has elegido a mí en los míos.",
        "Quiero seguir amándote por muchos años más: en los días tranquilos y en los complicados, en las navidades que vengan, en las cosas cotidianas que nadie ve y en los planes que todavía no hemos hecho. Quiero seguir aprendiendo a quererte mejor cada día.",
        "Gracias por tu paciencia, por no rendirte conmigo y por volver a empezar todas las veces que hizo falta. Gracias por ser mi compañera, mi calma y mi lugar favorito. Te amo, hoy y todos los días que vengan.",
      ],
    },
  ],
  signature: "Con todo mi amor",
};