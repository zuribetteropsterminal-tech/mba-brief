export const learningPaths = [
  {
    id: 'path-strategy',
    title: 'Estrategia y ventaja competitiva',
    description: 'Aprende a leer mercados, elegir foco y construir capacidades difíciles de copiar.',
  },
  {
    id: 'path-operations',
    title: 'Operaciones y ejecución',
    description: 'Entrena criterio para simplificar, priorizar y convertir estrategia en sistema.',
  },
  {
    id: 'path-leadership',
    title: 'Liderazgo y cultura',
    description: 'Mejora tu capacidad para dirigir equipos exigentes, alinear talento y sostener rendimiento.',
  },
  {
    id: 'path-finance',
    title: 'Finanzas y decisiones económicas',
    description: 'Entrena lectura de unidad económica, caja, rentabilidad y asignación de recursos.',
  },
  {
    id: 'path-negotiation',
    title: 'Negociación y toma de posición',
    description: 'Aprende a negociar con alternativas, incentivos claros y criterio bajo presión.',
  },
]

export const gameDays = [
  {
    id: 'mercadona-totaler',
    xp: 120,
    streakBonus: 20,
    category: 'Operaciones',
    difficulty: 'MBA',
    readTime: '9 min',
    title: 'Mercadona y la disciplina de escuchar al cliente',
    microLesson:
      'La ventaja competitiva no siempre nace de la genialidad creativa. Muchas veces nace de escuchar mejor, operar con más disciplina y ajustar más rápido que los demás.',
    keyIdea:
      'Mercadona construyó una parte enorme de su ventaja reforzando un modelo obsesionado con “el Jefe” —el cliente— y trasladando ese aprendizaje a surtido, tienda, proveedores y procesos.',
    challenge: {
      type: 'priority',
      prompt:
        'Acabas de asumir la dirección de una cadena de retail alimentario. Los márgenes aprietan, hay quejas de clientes y las tiendas están sobrecargadas de referencias. ¿Qué priorizas primero?',
      options: [
        {
          id: 'a',
          label: 'Lanzar una campaña agresiva de publicidad para recuperar tráfico cuanto antes.',
          rationale:
            'Subir tráfico sin corregir la experiencia ni el surtido puede acelerar el problema en lugar de resolverlo.',
        },
        {
          id: 'b',
          label: 'Reducir complejidad, escuchar al cliente de forma sistemática y rediseñar operaciones alrededor de lo que más valoran.',
          rationale:
            'Esta es la lógica más sólida: menos ruido, más foco y más alineación entre lo que el cliente valora y cómo operas.',
          correct: true,
        },
        {
          id: 'c',
          label: 'Subir precios en categorías clave para defender margen aunque empeore la percepción del cliente.',
          rationale:
            'Puede dar oxígeno temporal, pero castiga la confianza y debilita la propuesta de valor.',
        },
        {
          id: 'd',
          label: 'Premiar a cada tienda por vender más referencias distintas, sin tocar el modelo de surtido.',
          rationale:
            'Más amplitud no equivale a más valor. En retail de alimentación, demasiada complejidad suele destruir eficiencia.',
        },
      ],
      correctId: 'b',
      successTitle: 'Has pensado como operador serio, no como improvisador.',
      failureTitle: 'La intuición comercial sin disciplina operativa suele salir cara.',
    },
    caseResolution: {
      title: 'Cómo se resolvió en el caso real',
      body: [
        'Mercadona reforzó durante años un modelo de escucha continua al cliente y simplificación del surtido. No intentó ganar por ser “la más brillante” en marketing, sino por ejecutar mejor una promesa clara.',
        'La empresa ha sido ampliamente estudiada por su modelo de calidad total, por la alineación con interproveedores y por su capacidad de convertir señales del cliente en decisiones concretas de tienda y producto.',
        'La lección directiva no es copiar literalmente Mercadona. Es entender que, cuando una organización se vuelve compleja, recuperar foco suele generar más valor que añadir más capas, campañas o referencias.',
      ],
      source: 'Casos académicos y documentación pública sobre el modelo de gestión y operaciones de Mercadona.',
    },
    deepDive: {
      title: 'Ampliación: foco, operaciones y ventaja competitiva',
      sections: [
        {
          heading: '1. El error habitual del directivo impaciente',
          paragraphs: [
            'Cuando bajan los resultados, muchos equipos reaccionan con soluciones visibles: campañas, reuniones, iniciativas, nuevas líneas de producto o métricas añadidas. Eso tranquiliza a corto plazo, pero no siempre mejora el sistema.',
            'En operaciones, la pregunta clave no es “qué más podemos hacer”, sino “qué parte del sistema está generando fricción y qué valora realmente el cliente final”.',
          ],
        },
        {
          heading: '2. Por qué este principio es nivel MBA',
          paragraphs: [
            'Un directivo de nivel MBA debe pensar en trade-offs. Reducir complejidad puede implicar renunciar a variedad, a autonomía local o a ingresos aparentes de corto plazo. Pero si el sistema gana velocidad, claridad y coherencia, el rendimiento global mejora.',
            'Aquí se mezclan estrategia, operaciones y ejecución: propuesta de valor clara, procesos alineados y decisiones consistentes en toda la cadena.',
          ],
        },
        {
          heading: '3. Cómo aplicarlo en tu empresa',
          paragraphs: [
            'Haz tres listas. Primero: qué valora de verdad el cliente. Segundo: qué actividades internas consumen tiempo sin reforzar ese valor. Tercero: qué complejidades arrastras por inercia.',
            'Luego toma una decisión incómoda: qué vas a dejar de hacer o simplificar para mejorar el sistema completo.',
          ],
        },
      ],
    },
    scoreboardNote:
      'Reto centrado en calidad total, simplificación operativa y foco cliente.',
    tags: ['Calidad total', 'Retail', 'Operaciones', 'Ventaja competitiva'],
    pathId: 'path-operations',
    level: 1,
  },
  {
    id: 'zara-speed',
    xp: 140,
    streakBonus: 25,
    category: 'Estrategia',
    difficulty: 'MBA',
    readTime: '10 min',
    title: 'Zara: velocidad como estrategia, no como caos',
    microLesson:
      'No todas las empresas compiten por coste ni por marca aspiracional. Algunas compiten por aprender antes, decidir antes y mover inventario antes.',
    keyIdea:
      'Zara convirtió la rapidez de respuesta en una ventaja estructural: diseño, producción, distribución y tiendas conectadas para reducir el tiempo entre señal de demanda y producto en el punto de venta.',
    challenge: {
      type: 'quiz',
      prompt:
        'Si diriges una compañía de moda con ciclos de demanda impredecibles, ¿qué capacidad te da más ventaja sostenible?',
      options: [
        {
          id: 'a',
          label: 'Diseñar colecciones enormes con un año de antelación y protegerlas con marketing.',
          rationale:
            'Puede funcionar en ciertos modelos, pero reduce capacidad de reacción cuando la demanda cambia rápido.',
        },
        {
          id: 'b',
          label: 'Tener un sistema que detecta señales de tienda y convierte esa información en producción y reposición rápidas.',
          rationale:
            'Correcto. Esa es la lógica que hizo de la velocidad una ventaja estratégica en Zara.',
          correct: true,
        },
        {
          id: 'c',
          label: 'Depender al máximo de descuentos al final de temporada para rotar stock.',
          rationale:
            'Eso suele indicar que el sistema llega tarde a la demanda real.',
        },
        {
          id: 'd',
          label: 'Ampliar catálogo sin límites para cubrir todos los nichos posibles.',
          rationale:
            'Más amplitud puede incrementar ruido, stock inmovilizado y errores de predicción.',
        },
      ],
      correctId: 'b',
      successTitle: 'Has elegido una ventaja de sistema, no un parche comercial.',
      failureTitle: 'Sin velocidad de aprendizaje, la moda castiga cualquier exceso de confianza.',
    },
    caseResolution: {
      title: 'Cómo se resolvió en el caso real',
      body: [
        'Inditex y Zara fueron estudiadas durante décadas por su modelo logístico, su proximidad entre diseño y operación y su capacidad para reaccionar rápido a lo que ocurre en tienda.',
        'La ventaja no era solo producir rápido. Era conectar información, decisión y ejecución con menor fricción que muchos competidores.',
        'El caso enseña una idea central de dirección: la estrategia no vive en un PowerPoint. Vive en capacidades organizativas repetibles y difíciles de copiar.',
      ],
      source: 'Documentación pública de Inditex y múltiples casos de estudio sobre logística, omnicanalidad y fast fashion.',
    },
    deepDive: {
      title: 'Ampliación: capacidad dinámica y ventaja organizativa',
      sections: [
        {
          heading: '1. Estrategia no es eslogan',
          paragraphs: [
            'Decir “somos ágiles” no significa nada si los datos tardan semanas, si compras opera aislado, o si la producción responde tarde.',
            'Una ventaja estratégica existe cuando la organización puede repetir una respuesta superior una y otra vez.',
          ],
        },
        {
          heading: '2. La velocidad útil no es correr por correr',
          paragraphs: [
            'La velocidad buena reduce el coste de equivocarse porque acorta el ciclo de aprendizaje. Permite probar, detectar, corregir y reasignar recursos antes que otros.',
            'Para un manager, esto obliga a diseñar flujos de información más cortos, menos burocracia y mejores rituales de decisión.',
          ],
        },
        {
          heading: '3. Aplicación para dirección',
          paragraphs: [
            'Pregúntate cuánto tarda tu empresa en convertir una señal del mercado en una decisión ejecutada. Si tarda demasiado, probablemente tu estrategia pierde fuerza en la cadena de mando.',
          ],
        },
      ],
    },
    scoreboardNote:
      'Reto sobre velocidad estratégica, capacidades dinámicas y coordinación interfuncional.',
    tags: ['Estrategia', 'Moda', 'Supply chain', 'Velocidad'],
    pathId: 'path-strategy',
    level: 2,
  },
  {
    id: 'netflix-talent',
    xp: 160,
    streakBonus: 30,
    category: 'Liderazgo',
    difficulty: 'MBA',
    readTime: '11 min',
    title: 'Netflix: densidad de talento y cultura de responsabilidad',
    microLesson:
      'La cultura no se define por pósters ni por frases bonitas. Se define por a quién contratas, qué toleras y cuánto contexto das antes de exigir autonomía.',
    keyIdea:
      'Netflix popularizó una cultura de alta exigencia basada en talento denso, franqueza, contexto y responsabilidad. No era una cultura “amable” por defecto, sino una cultura diseñada para rendimiento alto.',
    challenge: {
      type: 'quiz',
      prompt:
        'Si diriges un equipo senior en crecimiento, ¿qué principio mejora más la calidad de ejecución en una cultura exigente?',
      options: [
        {
          id: 'a',
          label: 'Multiplicar reglas y aprobaciones para reducir cualquier error.',
          rationale:
            'Reduce autonomía y velocidad, y suele esconder mediocridad estructural.',
        },
        {
          id: 'b',
          label: 'Dar mucho contexto, pedir responsabilidad alta y mantener un listón fuerte de talento.',
          rationale:
            'Correcto. Es la lógica central de las culturas de alto rendimiento bien diseñadas.',
          correct: true,
        },
        {
          id: 'c',
          label: 'Compensar la falta de talento con más reuniones y más reporting.',
          rationale:
            'Eso puede maquillar desalineación, pero raramente la resuelve.',
        },
        {
          id: 'd',
          label: 'Evitar feedback incómodo para proteger el clima del equipo.',
          rationale:
            'Sin franqueza, el rendimiento y el aprendizaje se degradan.',
        },
      ],
      correctId: 'b',
      successTitle: 'Has entendido que la confianza sin exigencia se vuelve blanda.',
      failureTitle: 'La buena cultura no elimina la exigencia; la canaliza mejor.',
    },
    caseResolution: {
      title: 'Cómo se resolvió en el caso real',
      body: [
        'Netflix difundió públicamente su cultura de “people over process”, responsabilidad y densidad de talento, y la fue refinando con el tiempo a través de memos y liderazgo visible.',
        'La tesis era clara: con personas muy buenas, mucho contexto y alta honestidad, hacen falta menos controles y se logra más velocidad de decisión.',
        'La enseñanza importante es que esta cultura no sirve para cualquier organización. Requiere managers maduros, claridad estratégica y disposición a sostener conversaciones difíciles.',
      ],
      source: 'Netflix Culture Memo y comunicaciones públicas de la compañía sobre cultura y liderazgo.',
    },
    deepDive: {
      title: 'Ampliación: cultura como arquitectura de gestión',
      sections: [
        {
          heading: '1. La cultura tiene costes y beneficios',
          paragraphs: [
            'Una cultura de alto rendimiento puede generar más autonomía, mejores decisiones y menos burocracia. Pero también exige madurez emocional, criterio y un estándar de talento más alto.',
            'Eso significa que la cultura no es un adorno. Es una decisión de diseño organizativo.',
          ],
        },
        {
          heading: '2. Contexto frente a control',
          paragraphs: [
            'Los equipos fuertes no siempre necesitan más órdenes. Muchas veces necesitan más contexto: qué se intenta lograr, qué límites hay y por qué importa.',
            'Cuando el contexto es sólido, el manager puede exigir responsabilidad sin microgestionar.',
          ],
        },
        {
          heading: '3. Aplicación para managers',
          paragraphs: [
            'Revisa tu equipo con honestidad: ¿estás usando procesos para compensar falta de claridad o falta de talento? Son problemas distintos y se arreglan de forma distinta.',
          ],
        },
      ],
    },
    scoreboardNote:
      'Reto sobre liderazgo, cultura de alto rendimiento y diseño organizativo.',
    tags: ['Liderazgo', 'Cultura', 'Talento', 'Autonomía'],
    pathId: 'path-leadership',
    level: 3,
  },
  {
    id: 'nokia-failure',
    xp: 150,
    streakBonus: 25,
    category: 'Cambio',
    difficulty: 'MBA',
    readTime: '10 min',
    title: 'Nokia: cuando una gran empresa deja de reaccionar a tiempo',
    microLesson:
      'No fracasan solo las empresas que no saben. También fracasan las que saben mucho, pero se mueven demasiado lento, protegen su modelo y confunden liderazgo pasado con ventaja futura.',
    keyIdea:
      'El fracaso de Nokia en smartphones se suele estudiar como una combinación de lentitud estratégica, problemas internos de ejecución y dificultad para responder a un cambio de paradigma.',
    challenge: {
      type: 'priority',
      prompt:
        'Lideras una empresa dominante en un mercado maduro. Aparece una nueva tecnología que todavía no domina ventas, pero cambia la lógica competitiva. ¿Qué haces primero?',
      options: [
        {
          id: 'a',
          label: 'Defender el negocio actual mientras esperas a que el mercado confirme el cambio sin mover estructura.',
          rationale:
            'Es tentador, pero suele llegar tarde cuando el cambio es de paradigma.',
        },
        {
          id: 'b',
          label: 'Crear una apuesta seria con recursos, liderazgo y urgencia real, aunque canibalice parte del modelo actual.',
          rationale:
            'Correcto. Cuando cambia el juego, proteger lo viejo puede costar más que tensionarlo a tiempo.',
          correct: true,
        },
        {
          id: 'c',
          label: 'Pedir más informes al comité durante varios trimestres antes de tocar nada importante.',
          rationale:
            'Más análisis sin movimiento puede equivaler a rendirse lentamente.',
        },
        {
          id: 'd',
          label: 'Subir objetivos comerciales del negocio tradicional para tapar la presión de corto plazo.',
          rationale:
            'Eso mejora apariencia, no adaptación.',
        },
      ],
      correctId: 'b',
      successTitle: 'Has elegido adaptación real, no defensa cosmética.',
      failureTitle: 'Los mercados cambian más rápido que la comodidad interna.',
    },
    caseResolution: {
      title: 'Cómo se resolvió en el caso real',
      body: [
        'Nokia siguió siendo muy poderosa durante un tiempo, pero la transición hacia el smartphone cambió el campo de batalla: software, ecosistema, experiencia de usuario y velocidad de plataforma importaban más que antes.',
        'El caso suele estudiarse como ejemplo de empresa que no logró alinear urgencia estratégica, ejecución y apuesta organizativa a la nueva lógica competitiva.',
        'La lección es dura pero útil: una empresa dominante no cae solo por errores técnicos; cae cuando su sistema de decisión deja de estar adaptado al nuevo entorno.',
      ],
      source: 'Casos de estrategia y análisis ampliamente difundidos sobre la caída de Nokia en la era smartphone.',
    },
    deepDive: {
      title: 'Ampliación: ambidestreza, inercia y canibalización',
      sections: [
        {
          heading: '1. La trampa del incumbente',
          paragraphs: [
            'Cuanto mejor funciona una organización en un modelo, más incentivos tiene para protegerlo. Esa es precisamente la raíz de muchos fracasos estratégicos.',
          ],
        },
        {
          heading: '2. El dilema de la canibalización',
          paragraphs: [
            'La dirección madura entiende que a veces hay que dañar voluntariamente parte del negocio actual para construir el siguiente. Si no lo haces tú, puede hacerlo otro.',
          ],
        },
        {
          heading: '3. Aplicación para directivos',
          paragraphs: [
            'Piensa qué cambio de paradigma estás viendo hoy en tu sector y qué decisión dura sigues evitando porque perjudica al modelo que te ha traído hasta aquí.',
          ],
        },
      ],
    },
    scoreboardNote:
      'Reto sobre cambio estratégico, innovación disruptiva e inercia organizativa.',
    tags: ['Cambio', 'Innovación', 'Disrupción', 'Gestión del cambio'],
    pathId: 'path-strategy',
    level: 4,
  },
  {
    id: 'costco-economics',
    xp: 145,
    streakBonus: 25,
    category: 'Finanzas',
    difficulty: 'MBA',
    readTime: '9 min',
    title: 'Costco: unit economics, disciplina y renuncia inteligente',
    microLesson:
      'Un gran negocio no siempre gana exprimiendo cada venta. A veces gana diseñando una economía que funciona mejor precisamente porque renuncia a capturar todo el margen en cada punto.',
    keyIdea:
      'Costco ha sido estudiada como ejemplo de propuesta de valor basada en rotación, membresía, surtido limitado y disciplina extrema en costes y márgenes.',
    challenge: {
      type: 'priority',
      prompt:
        'Diriges un negocio de retail con presión para mejorar beneficio trimestral. ¿Qué decisión es más coherente con una lógica de unit economics sólida y repetible?',
      options: [
        {
          id: 'a',
          label: 'Subir margen en todas las categorías aunque empeore la propuesta de valor central.',
          rationale:
            'Puede inflar el corto plazo, pero puede dañar el motor económico si erosiona confianza y volumen.',
        },
        {
          id: 'b',
          label: 'Definir una propuesta muy clara, limitar complejidad y proteger el modelo económico base aunque renuncies a margen aparente en algunas líneas.',
          rationale:
            'Correcto. La fortaleza viene de la coherencia entre propuesta de valor, rotación, costes y recurrencia.',
          correct: true,
        },
        {
          id: 'c',
          label: 'Ampliar catálogo sin parar para capturar más ocasiones de compra, aunque suba la complejidad.',
          rationale:
            'Más catálogo no siempre significa mejor economía unitaria; a menudo mete fricción, stock y costes.',
        },
        {
          id: 'd',
          label: 'Basar la mejora del negocio en promociones puntuales permanentes.',
          rationale:
            'Eso puede acostumbrar al cliente al descuento y deteriorar la estructura económica.',
        },
      ],
      correctId: 'b',
      successTitle: 'Has elegido consistencia económica, no maquillaje financiero.',
      failureTitle: 'El margen aislado engaña cuando no entiendes el sistema económico completo.',
    },
    caseResolution: {
      title: 'Cómo se resolvió en el caso real',
      body: [
        'Costco construyó una máquina económica combinando membresía, bajos márgenes en producto, rotación, eficiencia operativa y una propuesta de valor muy clara.',
        'La clave directiva no es copiar el formato exacto, sino entender cómo una empresa puede diseñar una economía coherente donde cada pieza refuerza la otra.',
        'La lección para managers es sencilla: si no entiendes el motor económico real de tu propuesta, puedes destruir valor intentando optimizar la variable equivocada.',
      ],
      source: 'Casos de negocio y documentación pública sobre Costco, retail economics y modelos de membresía.',
    },
    deepDive: {
      title: 'Ampliación: economía unitaria, foco y disciplina del modelo',
      sections: [
        {
          heading: '1. La economía de un negocio no vive en una línea',
          paragraphs: [
            'Muchos equipos miran solo precio, margen o volumen. Pero la economía real suele depender de la combinación entre recurrencia, costes, rotación, fidelidad y estructura operativa.',
          ],
        },
        {
          heading: '2. Renunciar también es estrategia',
          paragraphs: [
            'Un gran negocio sabe decir que no. Menos surtido, menos arbitrariedad y menos complejidad pueden reforzar mucho más el sistema que una expansión confusa.',
          ],
        },
        {
          heading: '3. Aplicación para directivos',
          paragraphs: [
            'Pregunta qué variable parece buena en tu negocio pero en realidad está tapando una economía unitaria mediocre.',
          ],
        },
      ],
    },
    scoreboardNote:
      'Reto sobre unit economics, membresía, foco económico y disciplina de modelo.',
    tags: ['Finanzas', 'Retail', 'Unit economics', 'Modelo de negocio'],
    pathId: 'path-finance',
    level: 2,
  },
  {
    id: 'amazon-cash-cycle',
    xp: 155,
    streakBonus: 30,
    category: 'Finanzas',
    difficulty: 'MBA',
    readTime: '10 min',
    title: 'Amazon y el poder del ciclo de caja',
    microLesson:
      'A veces la ventaja competitiva no está solo en vender más, sino en cómo fluye el dinero dentro del sistema antes que en la cuenta de resultados.',
    keyIdea:
      'Amazon fue estudiada durante años por su capacidad para combinar escala, reinversión y una dinámica de caja especialmente poderosa en partes clave del negocio.',
    challenge: {
      type: 'quiz',
      prompt:
        'Si diriges una empresa en crecimiento, ¿qué lectura financiera te da mejor criterio de dirección?',
      options: [
        {
          id: 'a',
          label: 'Mirar sobre todo facturación y confiar en que la caja acabará acompañando.',
          rationale:
            'Ingresos sin buena dinámica de caja pueden esconder fragilidad operativa o financiera.',
        },
        {
          id: 'b',
          label: 'Entender cómo cobras, cómo pagas, cuánto capital inmovilizas y qué capacidad real tienes para reinvertir.',
          rationale:
            'Correcto. Esa lectura conecta operación, caja y crecimiento sostenible.',
          correct: true,
        },
        {
          id: 'c',
          label: 'Priorizar beneficio contable trimestral aunque se deteriore flexibilidad financiera.',
          rationale:
            'Eso puede mejorar la foto y empeorar la capacidad estratégica.',
        },
        {
          id: 'd',
          label: 'Aplazar cualquier análisis de caja hasta fases más maduras del negocio.',
          rationale:
            'La caja importa antes, no después.',
        },
      ],
      correctId: 'b',
      successTitle: 'Has leído la empresa como operador financiero serio.',
      failureTitle: 'Muchos negocios mueren con buenas ventas y mala caja.',
    },
    caseResolution: {
      title: 'Cómo se resolvió en el caso real',
      body: [
        'Una de las grandes fortalezas históricas de Amazon fue entender que la caja y la rotación podían convertirse en ventaja, no solo en consecuencia contable.',
        'La empresa combinó escala, logística, disciplina y reinversión en una lógica donde el flujo financiero apoyaba la expansión estratégica.',
        'La enseñanza para dirección es directa: crecer sin controlar el ciclo financiero puede convertir el crecimiento en una trampa.',
      ],
      source: 'Análisis públicos, cartas a accionistas y estudio ampliamente difundido sobre la lógica financiera de Amazon.',
    },
    deepDive: {
      title: 'Ampliación: caja, reinversión y libertad estratégica',
      sections: [
        {
          heading: '1. Beneficio no es lo mismo que oxígeno',
          paragraphs: [
            'La contabilidad explica una parte de la historia. La caja decide cuánto margen real tienes para soportar errores, invertir o resistir presión.',
          ],
        },
        {
          heading: '2. La caja también es estrategia',
          paragraphs: [
            'Una empresa con mejor dinámica de caja puede moverse antes, invertir más y aguantar más que un competidor con peores fundamentos operativos.',
          ],
        },
        {
          heading: '3. Aplicación para managers',
          paragraphs: [
            'Pide un mapa simple de tu ciclo de caja. Muchas decisiones malas se toman porque nadie lo ve entero.',
          ],
        },
      ],
    },
    scoreboardNote:
      'Reto sobre caja, reinversión, crecimiento y lectura financiera de dirección.',
    tags: ['Caja', 'Finanzas', 'Reinversión', 'Escala'],
    pathId: 'path-finance',
    level: 3,
  },
  {
    id: 'ikea-tradeoffs',
    xp: 135,
    streakBonus: 20,
    category: 'Estrategia',
    difficulty: 'MBA',
    readTime: '9 min',
    title: 'IKEA: trade-offs claros para una propuesta ganadora',
    microLesson:
      'La estrategia buena no suma opciones sin parar. Elige una lógica, acepta renuncias y construye un sistema coherente alrededor de ellas.',
    keyIdea:
      'IKEA ha sido estudiada como una empresa que convirtió trade-offs deliberados en ventaja competitiva: diseño funcional, autoservicio, costes bajos y experiencia pensada como sistema.',
    challenge: {
      type: 'quiz',
      prompt:
        'Si una empresa quiere defender una propuesta muy fuerte en precio y diseño accesible, ¿qué decisión estratégica suele ser más inteligente?',
      options: [
        {
          id: 'a',
          label: 'Intentar ofrecer servicio premium total, máxima personalización y costes mínimos a la vez.',
          rationale:
            'Eso suena atractivo, pero suele romper coherencia económica y operativa.',
        },
        {
          id: 'b',
          label: 'Aceptar trade-offs claros y diseñar toda la experiencia para reforzar la propuesta elegida.',
          rationale:
            'Correcto. La ventaja aparece cuando las piezas del sistema se alinean con la promesa central.',
          correct: true,
        },
        {
          id: 'c',
          label: 'Cambiar de propuesta cada trimestre según la presión competitiva.',
          rationale:
            'Eso genera ruido, no estrategia.',
        },
        {
          id: 'd',
          label: 'Añadir capas de complejidad para servir a todos los segmentos posibles.',
          rationale:
            'Servir a todos suele diluir la propuesta y complicar la operación.',
        },
      ],
      correctId: 'b',
      successTitle: 'Has elegido estrategia real: foco con renuncia.',
      failureTitle: 'Sin trade-offs, la estrategia suele convertirse en una lista de deseos.',
    },
    caseResolution: {
      title: 'Cómo se resolvió en el caso real',
      body: [
        'IKEA reforzó una lógica clara en producto, experiencia, cadena de suministro y costes. No intentó ser todo para todos.',
        'La potencia del caso no está en el mueble, sino en la coherencia entre propuesta, operación y comportamiento esperado del cliente.',
        'La lección directiva es potente: la estrategia gana fuerza cuando el sistema entero protege la misma idea.',
      ],
      source: 'Casos clásicos de estrategia sobre IKEA y documentación pública sobre su modelo de negocio.',
    },
    deepDive: {
      title: 'Ampliación: propuesta de valor, sistema y renuncia',
      sections: [
        {
          heading: '1. Elegir implica renunciar',
          paragraphs: [
            'Muchos equipos llaman estrategia a tener muchas opciones abiertas. En realidad, la ventaja suele venir de elegir con claridad qué no vas a ofrecer.',
          ],
        },
        {
          heading: '2. Coherencia vence a brillantez aislada',
          paragraphs: [
            'Una propuesta normal bien ejecutada por todo el sistema puede ser más poderosa que varias ideas brillantes mal conectadas.',
          ],
        },
        {
          heading: '3. Aplicación para managers',
          paragraphs: [
            'Escribe qué trade-offs reales protege hoy tu negocio. Si no puedes nombrarlos, quizá tu estrategia es más difusa de lo que parece.',
          ],
        },
      ],
    },
    scoreboardNote:
      'Reto sobre trade-offs, propuesta de valor y coherencia estratégica.',
    tags: ['Estrategia', 'Trade-offs', 'Modelo', 'Propuesta de valor'],
    pathId: 'path-strategy',
    level: 1,
  },
  {
    id: 'toyota-kaizen',
    xp: 145,
    streakBonus: 25,
    category: 'Operaciones',
    difficulty: 'MBA',
    readTime: '10 min',
    title: 'Toyota: mejorar sistemas, no solo resultados',
    microLesson:
      'Cuando una organización aprende a mejorar procesos de forma continua, deja de depender tanto del heroísmo individual.',
    keyIdea:
      'Toyota se estudia como referencia por convertir mejora continua, eliminación de desperdicio y disciplina operativa en ventaja repetible.',
    challenge: {
      type: 'priority',
      prompt:
        'Tu operación tiene errores recurrentes y presión por entregar más rápido. ¿Qué enfoque genera una mejora más sostenible?',
      options: [
        {
          id: 'a',
          label: 'Exigir más esfuerzo al equipo sin tocar el sistema.',
          rationale:
            'Eso exprime a la gente, pero rara vez arregla la fuente del problema.',
        },
        {
          id: 'b',
          label: 'Revisar el proceso, eliminar desperdicios y crear mecanismos de mejora continua.',
          rationale:
            'Correcto. La mejora sostenible aparece cuando mejoras el sistema, no solo la presión.',
          correct: true,
        },
        {
          id: 'c',
          label: 'Añadir reporting diario aunque no cambie la operación real.',
          rationale:
            'Más reporting no equivale a mejor ejecución.',
        },
        {
          id: 'd',
          label: 'Premiar solo velocidad aunque suban defectos y retrabajo.',
          rationale:
            'Eso suele empeorar el sistema a medio plazo.',
        },
      ],
      correctId: 'b',
      successTitle: 'Has pensado en flujo y sistema, no en parche.',
      failureTitle: 'Apretar más un sistema defectuoso suele producir más defecto.',
    },
    caseResolution: {
      title: 'Cómo se resolvió en el caso real',
      body: [
        'Toyota desarrolló una cultura operativa donde detectar problemas, reducir desperdicio y mejorar procesos forma parte del trabajo normal.',
        'La compañía se convirtió en referencia precisamente porque su ventaja no dependía solo de una buena idea, sino de una rutina de aprendizaje operacional.',
        'La lección para dirección es muy clara: la excelencia no se decreta, se diseña y se practica.',
      ],
      source: 'Toyota Production System y numerosos casos académicos sobre lean, operaciones y mejora continua.',
    },
    deepDive: {
      title: 'Ampliación: flujo, desperdicio y aprendizaje operacional',
      sections: [
        {
          heading: '1. El problema del heroísmo',
          paragraphs: [
            'Muchos equipos sobreviven gracias a personas que compensan fallos del sistema. Eso impresiona un tiempo, pero no escala ni enseña.',
          ],
        },
        {
          heading: '2. La mejora continua es disciplina, no slogan',
          paragraphs: [
            'Mejorar continuamente exige medir bien, observar el trabajo real y aceptar pequeñas correcciones sostenidas.',
          ],
        },
        {
          heading: '3. Aplicación para managers',
          paragraphs: [
            'Identifica un desperdicio recurrente en tu operación y ataca la causa, no solo el síntoma visible.',
          ],
        },
      ],
    },
    scoreboardNote:
      'Reto sobre lean, mejora continua y diseño de procesos.',
    tags: ['Operaciones', 'Lean', 'Kaizen', 'Mejora continua'],
    pathId: 'path-operations',
    level: 2,
  },
  {
    id: 'intel-inflection',
    xp: 150,
    streakBonus: 25,
    category: 'Cambio',
    difficulty: 'MBA',
    readTime: '10 min',
    title: 'Intel y el strategic inflection point',
    microLesson:
      'Los grandes cambios no siempre llegan de golpe. A veces empiezan como señales incómodas que la organización preferiría minimizar.',
    keyIdea:
      'El caso Intel popularizó la idea de strategic inflection point: momentos donde una empresa necesita releer su entorno y aceptar decisiones duras antes de que sea demasiado tarde.',
    challenge: {
      type: 'priority',
      prompt:
        'Empiezan a aparecer señales de cambio en tu sector, pero el negocio actual todavía funciona. ¿Qué respuesta directiva suele ser más sana?',
      options: [
        {
          id: 'a',
          label: 'Ignorar las señales hasta que el impacto sea ya evidente en resultados.',
          rationale:
            'Esperar demasiada confirmación puede costar tiempo crítico.',
        },
        {
          id: 'b',
          label: 'Abrir una discusión estratégica seria, revisar hipótesis y preparar decisiones antes de la crisis plena.',
          rationale:
            'Correcto. La anticipación seria da margen de maniobra real.',
          correct: true,
        },
        {
          id: 'c',
          label: 'Delegar completamente la lectura del cambio a analistas externos sin implicación directiva.',
          rationale:
            'El juicio estratégico no se puede subcontratar por completo.',
        },
        {
          id: 'd',
          label: 'Proteger el presupuesto histórico y evitar cualquier tensión interna.',
          rationale:
            'Eso preserva comodidad, no adaptación.',
        },
      ],
      correctId: 'b',
      successTitle: 'Has elegido anticipación, que es donde suele empezar la ventaja.',
      failureTitle: 'Muchas crisis estratégicas fueron antes señales que nadie quiso leer a tiempo.',
    },
    caseResolution: {
      title: 'Cómo se resolvió en el caso real',
      body: [
        'Intel se estudió como ejemplo de empresa obligada a reinterpretar el entorno competitivo y tomar decisiones duras para reposicionarse.',
        'La idea del inflection point se volvió central porque ayuda a managers a pensar cuándo un cambio deja de ser ruido y empieza a alterar la lógica del negocio.',
        'La lección práctica es simple: la calidad de la reacción depende mucho de la calidad con la que lees el cambio antes de que te golpee completo.',
      ],
      source: 'Andy Grove, literatura directiva y casos de estrategia sobre strategic inflection points.',
    },
    deepDive: {
      title: 'Ampliación: señales débiles, incomodidad y decisión',
      sections: [
        {
          heading: '1. Las señales débiles casi nunca entusiasman',
          paragraphs: [
            'Suelen ser ambiguas, discutibles y molestas porque obligan a cuestionar un modelo que todavía parece funcionar.',
          ],
        },
        {
          heading: '2. La dirección madura tolera incomodidad estratégica',
          paragraphs: [
            'Los mejores equipos no esperan tranquilidad total para pensar. Se adelantan aunque todavía haya incertidumbre.',
          ],
        },
        {
          heading: '3. Aplicación para managers',
          paragraphs: [
            'Haz una lista de señales pequeñas que tu sector está mandando y que tu organización prefiere llamar excepciones.',
          ],
        },
      ],
    },
    scoreboardNote:
      'Reto sobre cambio, señales estratégicas y anticipación directiva.',
    tags: ['Cambio', 'Estrategia', 'Inflection point', 'Adaptación'],
    pathId: 'path-strategy',
    level: 5,
  },
  {
    id: 'disney-incentives',
    xp: 140,
    streakBonus: 20,
    category: 'Liderazgo',
    difficulty: 'MBA',
    readTime: '9 min',
    title: 'Disney Parks: cultura operativa e incentivos invisibles',
    microLesson:
      'La cultura real de una organización se nota en los pequeños comportamientos diarios que el sistema premia, tolera o castiga.',
    keyIdea:
      'Los parques de Disney se suelen estudiar por su capacidad para alinear experiencia, procesos y comportamiento del personal a través de diseño cultural y operativo.',
    challenge: {
      type: 'quiz',
      prompt:
        'Si quieres una experiencia de cliente muy consistente, ¿qué palanca directiva suele tener más impacto?',
      options: [
        {
          id: 'a',
          label: 'Confiar solo en la motivación individual sin diseñar el contexto.',
          rationale:
            'La voluntad ayuda, pero sin sistema la consistencia sufre.',
        },
        {
          id: 'b',
          label: 'Diseñar comportamientos, rituales e incentivos coherentes con la experiencia que prometes.',
          rationale:
            'Correcto. La consistencia aparece cuando el sistema hace natural el comportamiento deseado.',
          correct: true,
        },
        {
          id: 'c',
          label: 'Cambiar de estándar según cada responsable local.',
          rationale:
            'Eso reduce consistencia y claridad.',
        },
        {
          id: 'd',
          label: 'Medir solo productividad dura, aunque se dañe la experiencia.',
          rationale:
            'Eso crea incentivos perversos.',
        },
      ],
      correctId: 'b',
      successTitle: 'Has elegido diseño cultural, no fe ciega en la actitud.',
      failureTitle: 'La experiencia no sale sola; sale de sistemas que moldean conducta.',
    },
    caseResolution: {
      title: 'Cómo se resolvió en el caso real',
      body: [
        'Disney Parks desarrolló estándares, formación, lenguaje, rituales y diseño de experiencia muy alineados con su promesa de marca.',
        'La consistencia se volvió posible porque la cultura no estaba solo en discursos, sino en expectativas operativas muy concretas.',
        'La lección para dirección es útil: cuando quieres una experiencia concreta, debes diseñar también la conducta que la produce.',
      ],
      source: 'Casos docentes y análisis públicos sobre Disney Institute, operaciones de servicio y cultura organizativa.',
    },
    deepDive: {
      title: 'Ampliación: cultura como sistema conductual',
      sections: [
        {
          heading: '1. La cultura visible y la invisible',
          paragraphs: [
            'Los valores escritos importan menos que las microseñales del día a día: qué se reconoce, qué se reprende y qué se permite repetir.',
          ],
        },
        {
          heading: '2. La experiencia depende del backstage',
          paragraphs: [
            'Una gran experiencia de cliente suele nacer de rutinas internas muy bien diseñadas.',
          ],
        },
        {
          heading: '3. Aplicación para managers',
          paragraphs: [
            'Piensa qué comportamiento dices valorar pero tu sistema no está premiando de verdad.',
          ],
        },
      ],
    },
    scoreboardNote:
      'Reto sobre cultura, incentivos y diseño de comportamiento organizativo.',
    tags: ['Liderazgo', 'Cultura', 'Servicio', 'Incentivos'],
    pathId: 'path-leadership',
    level: 2,
  },
  {
    id: 'negotiation-batna',
    xp: 130,
    streakBonus: 20,
    category: 'Negociación',
    difficulty: 'MBA',
    readTime: '9 min',
    title: 'BATNA: la fuerza real en una negociación',
    microLesson:
      'En negociación, la calma no viene del discurso. Viene de saber qué harás si no hay acuerdo.',
    keyIdea:
      'La calidad de una negociación mejora mucho cuando tu alternativa real está definida, valorada y asumida antes de sentarte en la mesa.',
    challenge: {
      type: 'priority',
      prompt:
        'Entras en una negociación importante con presión de tiempo y la otra parte percibe urgencia. ¿Qué te protege más?',
      options: [
        {
          id: 'a',
          label: 'Confiar en improvisar bien sobre la marcha.',
          rationale:
            'Improvisar puede ayudar, pero no sustituye una alternativa real.',
        },
        {
          id: 'b',
          label: 'Tener clara tu mejor alternativa y el punto en que prefieres no cerrar.',
          rationale:
            'Correcto. Eso reduce ansiedad, mejora criterio y evita acuerdos malos por presión.',
          correct: true,
        },
        {
          id: 'c',
          label: 'Ceder rápido para no poner en riesgo la relación.',
          rationale:
            'Ceder sin criterio puede empeorar resultado y posición futura.',
        },
        {
          id: 'd',
          label: 'Ocultar totalmente tus límites incluso a tu propio equipo.',
          rationale:
            'Sin claridad interna, es más fácil cometer errores en mesa.',
        },
      ],
      correctId: 'b',
      successTitle: 'Has elegido poder negociador real, no solo táctica verbal.',
      failureTitle: 'Sin alternativa clara, la presión suele negociar por ti.',
    },
    caseResolution: {
      title: 'Cómo se resuelve este principio en la práctica',
      body: [
        'La teoría de negociación ha insistido durante décadas en que BATNA no es una curiosidad académica, sino una fuente real de fuerza.',
        'Definir la alternativa obliga a valorar mejor el acuerdo posible y reduce el riesgo de aceptar algo malo por inercia, ego o ansiedad.',
        'La lección directiva es concreta: antes de negociar condiciones, negocia contigo mismo el umbral por debajo del cual no te conviene cerrar.',
      ],
      source: 'Principios clásicos de negociación ampliamente difundidos en literatura de management y negociación.',
    },
    deepDive: {
      title: 'Ampliación: alternativa, umbral y serenidad',
      sections: [
        {
          heading: '1. La ansiedad vende caro tus concesiones',
          paragraphs: [
            'Cuando no tienes alternativa definida, cada silencio pesa más y cada presión parece más grande de lo que es.',
          ],
        },
        {
          heading: '2. BATNA no es postureo',
          paragraphs: [
            'No consiste en aparentar fortaleza, sino en construir una opción real fuera de la mesa.',
          ],
        },
        {
          heading: '3. Aplicación para managers',
          paragraphs: [
            'Antes de tu próxima negociación, escribe tu alternativa, su valor y tu punto de salida.',
          ],
        },
      ],
    },
    scoreboardNote:
      'Reto sobre BATNA, umbral de acuerdo y poder negociador.',
    tags: ['Negociación', 'BATNA', 'Decisión', 'Poder negociador'],
    pathId: 'path-negotiation',
    level: 1,
  },
]
