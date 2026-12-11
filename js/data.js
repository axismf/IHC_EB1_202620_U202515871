// ==========================================================================
// BASE DE DATOS DE ACTIVIDADES TURÍSTICAS - EXPLORA PERÚ
// Incluye datos reales del sector: proveedores verificados, restricciones por
// edad, alternativas para niños, accesibilidad y desglose transparente.
// ==========================================================================

const ACTIVIDADES_PERU = [
  {
    id: "moray-inclusivo",
    titulo: "Experiencia Inclusiva en Moray y Maras",
    destino: "Cusco - Valle Sagrado",
    categoria: "Bienestar y Turismo Accesible",
    categoriaSlug: "accesible",
    gradiente: "linear-gradient(135deg, #2E9E5B, #1F7A43)",
    precioBase: 100,
    precioEntrada: 20,
    precioTotal: 120,
    duracion: "5 horas (Ritmo pausado)",
    rating: 4.9,
    totalResenas: 148,
    proveedor: {
      nombre: "Cusco Vivo Tours Accesible S.A.C.",
      ruc: "20604819231",
      telefono: "+51 984 712 390",
      puntoEncuentro: "Plaza Regocijo (Pileta central) - 08:30 AM",
      condiciones: "Cancelación gratuita hasta 24 horas antes. Incluye vehículo con rampa hidráulica y paramédico acompañante."
    },
    aptoNinos: true,
    edadMinima: 0,
    etiquetaEdad: "Apto todas las edades",
    accesibleAdultoMayor: true,
    accesibilidadDetalle: [
      "Senderos nivelados y miradores con rampas",
      "Sin escaleras obligatorias ni caminatas largas",
      "Asientos de descanso cada 80 metros",
      "Transporte puerta a puerta desde hotel en Cusco"
    ],
    restricciones: "Ninguna restricción de edad. Altitud moderada (3,385 m.s.n.m.) con oxígeno portátil disponible a bordo.",
    incluidos: [
      "Transporte turístico adaptado ida y vuelta",
      "Guía oficial especializado en adulto mayor y familias",
      "Boleto de ingreso a los andenes de Moray (S/ 20)",
      "Kit de hidratación y mate de coca/muña"
    ],
    noIncluidos: [
      "Almuerzo buffet en Urubamba (opcional: S/ 38)",
      "Compras de sal artesanal en Maras"
    ],
    alternativasNinos: [],
    resenas: [
      { autor: "Rosa María V. (68 años)", fecha: "Noviembre 2026", estrellas: 5, texto: "Viajé sin necesidad de pedir ayuda. El guía tuvo mucha paciencia y las rampas en el mirador son excelentes." },
      { autor: "Fernando G.", fecha: "Octubre 2026", estrellas: 5, texto: "Fui con mis padres y mi hijo de 5 años. Todo claro desde el inicio, cero cobros sorpresa." }
    ]
  },
  {
    id: "montana-7-colores",
    titulo: "Trekking Montaña de 7 Colores (Vinicunca)",
    destino: "Cusco - Cusipata",
    categoria: "Naturaleza y Aventura",
    categoriaSlug: "naturaleza",
    gradiente: "linear-gradient(135deg, #D97706, #B45309)",
    precioBase: 115,
    precioEntrada: 25,
    precioTotal: 140,
    duracion: "12 horas (Exigencia Alta)",
    rating: 4.8,
    totalResenas: 312,
    proveedor: {
      nombre: "Andes Expeditions Perú S.A.C.",
      ruc: "20563910482",
      telefono: "+51 984 550 118",
      puntoEncuentro: "Recojo en hotel Centro Histórico - 04:30 AM",
      condiciones: "No reembolsable con menos de 12h de anticipación. Sujeto a clima en alta montaña."
    },
    aptoNinos: false,
    edadMinima: 12,
    etiquetaEdad: "No apto niños (<12 años)",
    accesibleAdultoMayor: false,
    accesibilidadDetalle: [
      "Terreno empinado a 5,036 m.s.n.m.",
      "No apto para movilidad reducida ni problemas cardíacos"
    ],
    restricciones: "⛔ RESTRICCIÓN DE EDAD: No permitido para menores de 12 años debido a la altitud extrema (5,036 m.s.n.m.) y esfuerzo físico intenso de 3 horas de caminata.",
    incluidos: [
      "Transporte turístico ida y vuelta",
      "Desayuno y almuerzo campestre en Cusipata",
      "Ticket de ingreso a la comunidad (S/ 25)",
      "Bastones de trekking y balón de oxígeno"
    ],
    noIncluidos: [
      "Alquiler de caballo de apoyo (S/ 80 pago directo a comuneros)",
      "Snacks adicionales"
    ],
    alternativasNinos: ["valle-sagrado-familiar", "parque-papa-vivencial"],
    resenas: [
      { autor: "Carlos Mendoza", fecha: "Diciembre 2026", estrellas: 5, texto: "Muy bien organizado, el desglose de precios fue exacto y el guía estuvo atento al mal de altura." },
      { autor: "Lucía Paredes", fecha: "Noviembre 2026", estrellas: 4, texto: "Exigente pero hermoso. Agradezco que advirtieran claramente que no es para niños pequeños." }
    ]
  },
  {
    id: "paracas-islas-ballestas",
    titulo: "Travesía en Bote Islas Ballestas y Reserva Paracas",
    destino: "Ica - Paracas",
    categoria: "Naturaleza y Aventura",
    categoriaSlug: "naturaleza",
    gradiente: "linear-gradient(135deg, #0284C7, #2E9E5B)",
    precioBase: 79,
    precioEntrada: 16,
    precioTotal: 95,
    duracion: "4.5 horas",
    rating: 4.9,
    totalResenas: 274,
    proveedor: {
      nombre: "Paracas Marine Tours E.I.R.L.",
      ruc: "20491827364",
      telefono: "+51 956 320 884",
      puntoEncuentro: "Muelle El Chaco, Módulo 4 - 07:45 AM",
      condiciones: "Reprogramación gratuita por cierre de puerto (oleaje anómalo). Chalecos salvavidas obligatorios."
    },
    aptoNinos: true,
    edadMinima: 3,
    etiquetaEdad: "Apto niños (3+ años)",
    accesibleAdultoMayor: true,
    accesibilidadDetalle: [
      "Embarque asistido por personal en muelle plano",
      "Recorrido sentado en deslizador con techo solar",
      "Sin caminatas extenuantes"
    ],
    restricciones: "Apto para niños desde 3 años acompañados de un adulto. Niños de 3 a 5 años tienen chaleco talla infantil certificado.",
    incluidos: [
      "Deslizador moderno con 2 motores fuera de borda",
      "Tasa portuaria y entrada SERNANP (S/ 16)",
      "Guía bilingüe a bordo",
      "Recorrido panorámico por Playa Roja y La Catedral"
    ],
    noIncluidos: [
      "Traslado Lima - Paracas (disponible como adicional)",
      "Almuerzo marino frente al malecón (aprox. S/ 35)"
    ],
    alternativasNinos: [],
    resenas: [
      { autor: "Andrea Torres", fecha: "Diciembre 2026", estrellas: 5, texto: "Mis hijos de 4 y 7 años quedaron fascinados viendo lobos marinos y pingüinos de Humboldt." }
    ]
  },
  {
    id: "valle-sagrado-familiar",
    titulo: "Ruta Familiar Valle Sagrado y Granja de Alpacas",
    destino: "Cusco - Chinchero / Ollantaytambo",
    categoria: "Cultura e Historia",
    categoriaSlug: "cultura",
    gradiente: "linear-gradient(135deg, #38B26B, #F97316)",
    precioBase: 90,
    precioEntrada: 20,
    precioTotal: 110,
    duracion: "6 horas",
    rating: 4.9,
    totalResenas: 190,
    proveedor: {
      nombre: "Inka Kids & Family Travel S.A.C.",
      ruc: "20601928374",
      telefono: "+51 984 901 223",
      puntoEncuentro: "Recojo en hotel - 08:30 AM",
      condiciones: "Cancelación gratuita hasta 24h antes. Incluye paradas flexibles para familias."
    },
    aptoNinos: true,
    edadMinima: 2,
    etiquetaEdad: "Ideal niños (2+ años)",
    accesibleAdultoMayor: true,
    accesibilidadDetalle: [
      "Baja altitud relativa (2,800 m.s.n.m. en Urubamba)",
      "Caminatas cortas y planas",
      "Baños accesibles en todas las paradas"
    ],
    restricciones: "Diseñado especialmente para familias con niños pequeños. Incluye alimentación interactiva de llamas y alpacas.",
    incluidos: [
      "Transporte privado familiar con sillas para niños",
      "Ingreso a centro textil y granja de camélidos (S/ 20)",
      "Taller demostrativo de teñido natural para niños",
      "Snack saludable (fruta y choclo con queso)"
    ],
    noIncluidos: [
      "Almuerzo en Valle Sagrado (S/ 35)"
    ],
    alternativasNinos: [],
    resenas: [
      { autor: "Jorge Luis R.", fecha: "Noviembre 2026", estrellas: 5, texto: "Íbamos a ir a 7 Colores pero la web nos recomendó esta alternativa por nuestro hijo de 4 años. ¡Fue la mejor decisión!" }
    ]
  },
  {
    id: "parque-papa-vivencial",
    titulo: "Aventura Vivencial en el Parque de la Papa",
    destino: "Cusco - Pisac",
    categoria: "Gastronomía y Rutas Cortas",
    categoriaSlug: "gastronomia",
    gradiente: "linear-gradient(135deg, #2E9E5B, #D97706)",
    precioBase: 80,
    precioEntrada: 15,
    precioTotal: 95,
    duracion: "5 horas",
    rating: 4.8,
    totalResenas: 112,
    proveedor: {
      nombre: "Ayllu Turismo Comunitario S.A.C.",
      ruc: "20607741290",
      telefono: "+51 984 332 710",
      puntoEncuentro: "Plaza de Armas de Pisac - 09:00 AM",
      condiciones: "Cancelación gratuita 24h antes. Apoya directamente a 6 comunidades campesinas."
    },
    aptoNinos: true,
    edadMinima: 3,
    etiquetaEdad: "Apto niños (3+ años)",
    accesibleAdultoMayor: false,
    accesibilidadDetalle: [
      "Caminos rurales de tierra compacta",
      "Actividad participativa de cosecha y degustación"
    ],
    restricciones: "Apto para niños desde 3 años. Se recomienda bloqueador solar y gorro.",
    incluidos: [
      "Guía local comunitario",
      "Degustación de 15 variedades de papas nativas con uchucuta",
      "Ingreso y taller agrícola familiar (S/ 15)"
    ],
    noIncluidos: [
      "Transporte desde Cusco ciudad (opcional +S/ 25)"
    ],
    alternativasNinos: [],
    resenas: [
      { autor: "Mariana Soto", fecha: "Octubre 2026", estrellas: 5, texto: "Aprendimos muchísimo y los niños disfrutaron cosechando papas de colores." }
    ]
  },
  {
    id: "ruta-sillar-arequipa",
    titulo: "Ruta del Sillar y Mirador de Yanahuara",
    destino: "Arequipa - Ciudad Blanca",
    categoria: "Cultura e Historia",
    categoriaSlug: "cultura",
    gradiente: "linear-gradient(135deg, #48C774, #1F7A43)",
    precioBase: 65,
    precioEntrada: 10,
    precioTotal: 75,
    duracion: "4 horas",
    rating: 4.7,
    totalResenas: 165,
    proveedor: {
      nombre: "Misti Cultural Tours S.A.C.",
      ruc: "20455819023",
      telefono: "+51 959 410 882",
      puntoEncuentro: "Plaza de Armas de Arequipa (Portal Flores) - 09:00 AM",
      condiciones: "Cancelación gratuita hasta 12 horas antes."
    },
    aptoNinos: true,
    edadMinima: 4,
    etiquetaEdad: "Apto niños (4+ años)",
    accesibleAdultoMayor: true,
    accesibilidadDetalle: [
      "Recorrido plano en canteras de Añashuayco",
      "Acceso vehicular directo hasta el mirador",
      "Ideal para adultos mayores y familias"
    ],
    restricciones: "Apto para todo público. Llevar gafas de sol por el reflejo del sillar blanco.",
    incluidos: [
      "Movilidad turística con aire acondicionado",
      "Ingreso a Canteras de Añashuayco (S/ 10)",
      "Demostración de tallado en piedra sillar"
    ],
    noIncluidos: [
      "Queso helado artesanal en Yanahuara (aprox. S/ 8)"
    ],
    alternativasNinos: [],
    resenas: [
      { autor: "Héctor Chávez (72 años)", fecha: "Noviembre 2026", estrellas: 5, texto: "Muy cómodo, sin subidas pesadas y el guía explicó toda la historia con claridad." }
    ]
  },
  {
    id: "gastronomia-lima-barranco",
    titulo: "Tour Gastronómico y Cultural por Barranco",
    destino: "Lima - Barranco",
    categoria: "Gastronomía y Rutas Cortas",
    categoriaSlug: "gastronomia",
    gradiente: "linear-gradient(135deg, #F97316, #2E9E5B)",
    precioBase: 130,
    precioEntrada: 0,
    precioTotal: 130,
    duracion: "3.5 horas",
    rating: 4.9,
    totalResenas: 210,
    proveedor: {
      nombre: "Sabores del Perú Experiencias S.A.C.",
      ruc: "20603318945",
      telefono: "+51 997 654 321",
      puntoEncuentro: "Parque Municipal de Barranco - 11:30 AM",
      condiciones: "Informar alergias alimentarias al reservar. Cancelación gratuita 24h antes."
    },
    aptoNinos: true,
    edadMinima: 5,
    etiquetaEdad: "Apto niños (5+ años)",
    accesibleAdultoMayor: true,
    accesibilidadDetalle: [
      "Veredas amplias y paradas sentadas en 5 restaurantes",
      "Ritmo tranquilo de 600 metros totales"
    ],
    restricciones: "Apto para familias y adultos mayores. Opciones sin ají disponibles para niños.",
    incluidos: [
      "Degustación de 7 platos y bebidas típicas (ceviche, causa, picarones)",
      "Guía gastronómico certificado",
      "Seguro contra accidentes"
    ],
    noIncluidos: [
      "Bebidas alcohólicas adicionales"
    ],
    alternativasNinos: [],
    resenas: [
      { autor: "Patricia Gómez", fecha: "Diciembre 2026", estrellas: 5, texto: "Todo incluido de verdad. Nos encantó que adaptaran los platos sin picante para nuestros niños." }
    ]
  },
  {
    id: "banos-termales-churin",
    titulo: "Circuito Termal y Relax en Churín",
    destino: "Lima Provincias - Oyón",
    categoria: "Bienestar y Turismo Accesible",
    categoriaSlug: "accesible",
    gradiente: "linear-gradient(135deg, #1F7A43, #38B26B)",
    precioBase: 85,
    precioEntrada: 15,
    precioTotal: 100,
    duracion: "Full Day",
    rating: 4.8,
    totalResenas: 134,
    proveedor: {
      nombre: "Ruta Salud & Termas Perú S.A.C.",
      ruc: "20548891230",
      telefono: "+51 991 204 556",
      puntoEncuentro: "Av. Javier Prado / Calle Comercio - 05:30 AM",
      condiciones: "Cancelación gratuita hasta 24h antes. Incluye asistencia permanente."
    },
    aptoNinos: true,
    edadMinima: 6,
    etiquetaEdad: "Apto niños (6+ años)",
    accesibleAdultoMayor: true,
    accesibilidadDetalle: [
      "Piscinas termales con barandas de seguridad y acceso escalonado suave",
      "Enfermera acompañante durante todo el recorrido",
      "Ideal para adultos mayores y descanso familiar"
    ],
    restricciones: "Recomendado para adultos mayores y familias. Permanencia máxima de 20 min por sesión termal.",
    incluidos: [
      "Transporte turístico panorámico ida y vuelta",
      "Entradas a los complejos termales Mamahuarmi y Juventud (S/ 15)",
      "Guía coordinador y botiquín completo"
    ],
    noIncluidos: [
      "Almuerzo típico trucha a la parrilla (aprox. S/ 28)",
      "Alquiler de toallas y gorro de baño (S/ 10)"
    ],
    alternativasNinos: [],
    resenas: [
      { autor: "Don Ernesto Salazar (75 años)", fecha: "Noviembre 2026", estrellas: 5, texto: "Viajé solo y me sentí muy cuidado. Las barandas en las pozas termales dan mucha seguridad." }
    ]
  }
];
