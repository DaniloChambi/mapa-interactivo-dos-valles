// Datos completos del Proyecto Final: Península de los Dos Valles
// Basado en Mapa-base.jpeg, Mapa-datos.jpeg y las diapositivas 01.jpg - 13.jpg

window.MAP_CONFIG = {
  width: 2688,
  height: 1512,
  baseImage: 'Mapa-base.jpeg',
  dataImage: 'Mapa-datos.jpeg',
  scaleMetersPerCm: 500
};

window.ZONES = [
  {
    id: 'zpe',
    code: 'ZPE',
    name: 'Zona de Protección Estricta',
    shortName: 'Protección Estricta',
    color: '#2d7a4f',
    fill: 'rgba(45, 122, 79, 0.34)',
    stroke: '#1d5636',
    pattern: 'url(#hatch-zpe)',
    trafficLight: 'rojo',
    trafficLabel: 'Semáforo Rojo — Uso Restrictivo / Conservación',
    summary: 'Ecosistemas frágiles y críticos para la biodiversidad y la seguridad hídrica: Sector Norte (tortugas marinas), Humedal Costero "Las Garzas" y Cerro El Mirador (Bosque Seco Tropical y Manantial).',
    polygons: [
      {
        id: 'poly-zpe-norte',
        label: 'Sector Norte (Tortugas)',
        markerId: 'tortugas',
        points: '545,545 582,450 622,355 678,270 762,205 832,182 885,205 942,238 962,265 948,312 925,360 916,412 940,455 878,408 815,375 760,375 715,408 690,468 676,558'
      },
      {
        id: 'poly-zpe-humedal',
        label: 'Humedal Las Garzas',
        markerId: 'humedal',
        points: '735,568 785,578 838,622 896,672 945,716 915,782 996,842 1072,856 1110,886 1028,942 940,1012 872,1116 806,1206 710,1226 606,1256 512,1236 476,1186 496,1105 556,1006 632,910 662,810 686,685 712,605'
      },
      {
        id: 'poly-zpe-cerro',
        label: 'Cerro El Mirador',
        markerId: 'manantial',
        points: '1102,986 1206,972 1296,1016 1376,1096 1426,1186 1476,1296 1495,1376 1346,1336 1212,1366 1046,1350 936,1376 806,1346 656,1386 520,1386 462,1350 566,1296 756,1260 856,1176 946,1076 1036,1012'
      }
    ]
  },
  {
    id: 'zrp',
    code: 'ZRP',
    name: 'Zona de Recuperación y Patrimonio',
    shortName: 'Recuperación y Patrimonio',
    color: '#b87d2e',
    fill: 'rgba(184, 125, 46, 0.34)',
    stroke: '#875718',
    pattern: 'url(#hatch-zrp)',
    trafficLight: 'amarillo',
    trafficLabel: 'Semáforo Ámbar — Protección Patrimonial y Restauración',
    summary: 'Áreas de valor histórico-cultural y franjas de amortiguamiento ecológico que requieren rescate: Parque Arqueológico Precolombino, dunas móviles degradadas y borde norte del humedal.',
    polygons: [
      {
        id: 'poly-zrp-amortiguamiento',
        label: 'Restauración Borde Humedal',
        markerId: 'movilidad',
        points: '690,558 706,465 736,406 786,382 846,398 926,462 1016,546 1136,612 1126,652 1030,722 930,780 916,745 942,706 896,662 836,616 785,572 735,566 710,596'
      },
      {
        id: 'poly-zrp-dunas',
        label: 'Dunas Móviles (Sector Centro)',
        markerId: 'dunas',
        points: '545,545 676,558 636,725 570,910 432,882 482,720 516,616'
      },
      {
        id: 'poly-zrp-yacimiento',
        label: 'Parque Arqueológico Precolombino',
        markerId: 'yacimiento',
        points: '1762,482 1866,416 1986,436 2016,546 2016,746 2016,960 2010,1116 1866,1116 1816,942 1776,786 1782,626'
      }
    ]
  },
  {
    id: 'zui',
    code: 'ZUI',
    name: 'Zona de Uso Intensivo / Regulado',
    shortName: 'Uso Intensivo / Regulado',
    color: '#d96b38',
    fill: 'rgba(217, 107, 56, 0.34)',
    stroke: '#a6471c',
    pattern: 'url(#hatch-zui)',
    trafficLight: 'verde',
    trafficLabel: 'Semáforo Verde Regulado — Turismo Sostenible',
    summary: 'Áreas aptas para concentrar el alojamiento de baja escala, servicios comunitarios y recreación controlada: Núcleo Urbano de San Pedro, franja de Eco-Turismo Regulado y Sector Sur apto para desarrollo.',
    polygons: [
      {
        id: 'poly-zui-sanpedro',
        label: 'San Pedro y Eco-Turismo Regulado',
        markerId: 'san-pedro',
        points: '1144,544 1352,544 1546,528 1686,470 1766,426 1786,486 1676,556 1526,616 1346,650 1346,696 1144,696 1144,616'
      },
      {
        id: 'poly-zui-sur',
        label: 'Sector Sur (Desarrollo y Aventura Regulada)',
        markerId: 'sector-sur',
        points: '432,882 570,910 492,1046 436,1182 396,1276 262,1276 336,1136 386,1012'
      }
    ]
  },
  {
    id: 'zue',
    code: 'ZUE',
    name: 'Zona de Uso Extensivo / Agrícola',
    shortName: 'Uso Extensivo / Agrícola',
    color: '#7da842',
    fill: 'rgba(125, 168, 66, 0.32)',
    stroke: '#527323',
    pattern: 'url(#hatch-zue)',
    trafficLight: 'verde',
    trafficLabel: 'Semáforo Verde — Producción Orgánica y Agroturismo',
    summary: 'Valle Agrícola El Algodonal (8 km²): cultivo de algodón orgánico, pastoreo de ovejas y 200 familias en caserío disperso con derechos prioritarios de agua del manantial.',
    polygons: [
      {
        id: 'poly-zue-valle',
        label: 'Valle Agrícola El Algodonal',
        markerId: 'valle',
        points: '1176,706 1356,660 1560,616 1752,516 1782,630 1776,786 1826,950 1872,1116 1746,1166 1522,1246 1442,1096 1346,982 1242,916 1146,892 1166,776'
      }
    ]
  }
];

window.ROUTES = [
  {
    id: 'route-rejected',
    group: 'roads',
    label: 'Trazo Vial Original (RECHAZADO)',
    status: 'rejected',
    color: '#dc2626',
    strokeWidth: 7,
    dasharray: '18 14',
    markerId: 'desvio-vial',
    d: 'M 1140 915 C 1270 935, 1380 1010, 1445 1135 C 1495 1230, 1525 1275, 1615 1265 C 1740 1250, 1865 1190, 1935 1255 C 1975 1295, 1985 1365, 2005 1425'
  },
  {
    id: 'route-bypass',
    group: 'roads',
    label: 'Desvío Ecológico Perimetral (PROPUESTO)',
    status: 'proposed',
    color: '#0f766e',
    strokeWidth: 8,
    dasharray: '',
    markerId: 'desvio-vial',
    d: 'M 1140 905 C 1275 910, 1385 985, 1445 1110 C 1485 1195, 1520 1250, 1625 1225 C 1745 1195, 1835 1138, 1945 1132 C 2005 1128, 2045 1138, 2090 1160'
  },
  {
    id: 'route-shuttle',
    group: 'mobility',
    label: 'Lanzadera Comunitaria y Ciclovía',
    status: 'mobility',
    color: '#0284c7',
    strokeWidth: 6,
    dasharray: '14 10',
    markerId: 'movilidad',
    d: 'M 205 1362 Q 355 1298 422 1228 Q 472 1068 575 900 Q 655 710 686 520 Q 708 386 780 375 Q 860 375 946 466 Q 1062 580 1246 625 Q 1466 620 1652 536 Q 1786 456 1886 410 Q 1976 396 2140 382'
  },
  {
    id: 'route-boardwalk',
    group: 'mobility',
    label: 'Pasarelas Elevadas de Madera (Humedal)',
    status: 'boardwalk',
    color: '#b45309',
    strokeWidth: 5,
    dasharray: '8 6',
    markerId: 'humedal',
    d: 'M 1075 654 L 892 778 Q 815 805 762 768 Q 730 842 774 912'
  },
  {
    id: 'route-buggies',
    group: 'mobility',
    label: 'Circuito Regulado Sector Sur (Vehículos Eléctricos / E-Bikes)',
    status: 'adventure',
    color: '#ea580c',
    strokeWidth: 5,
    dasharray: '10 8',
    markerId: 'sector-sur',
    d: 'M 332 1248 Q 395 1135 450 1012 Q 490 950 532 918'
  }
];

window.HOTSPOTS = [
  {
    id: 'tortugas',
    number: '1',
    title: 'Sector Norte de la Playa (5 km)',
    subtitle: 'Zona de Anidación de Tortugas Marinas',
    zoneId: 'zpe',
    zoneLabel: 'ZPE — Protección Estricta',
    trafficLight: 'rojo',
    trafficText: 'Semáforo ROJO · Acceso Controlado',
    x: 635,
    y: 395,
    zoom: 2.35,
    icon: 'turtle',
    conflictAlert: true,
    tags: ['200–300 tortugas/año', 'Temporada Dic–Mar', 'Sin pernocta ni vehículos'],
    justification: {
      headline: 'Santuario costero incompatible con turismo masivo',
      text: 'Franja de 5 km de arena blanca, oleaje moderado y dunas móviles donde cada año desovan entre 200 y 300 tortugas marinas (diciembre a marzo). Su integridad biológica es uno de los 3 principales atractivos naturales de la península y requiere protección estricta.',
      highlights: [
        'Área excluida del desarrollo inmobiliario y del macrohotel de 400 habitaciones.',
        'Conservación de dunas móviles como defensa natural frente a marejadas y erosión costera.',
        'Puesta en valor mediante avistamiento científico y visitas guiadas diurnas de mínimo impacto.'
      ]
    },
    conflicts: [
      {
        actor: 'Camping informal y visitantes sin control',
        problem: 'Las carpas y el pisoteo han aplastado nidos; el alumbrado nocturno desorienta a las crías hacia tierra firme.',
        solution: 'Clausura inmediata del camping informal en playa norte y cierre nocturno absoluto (18:00–07:00) con vigilancia de guardaparques locales.'
      },
      {
        actor: 'Inversionista (Sr. Valdez)',
        problem: 'Propone construir un complejo hotelero de 400 habitaciones en el Sector Norte de la playa.',
        solution: 'Denegación legal por zonificación ZPE. Se reorienta la inversión hacia eco-lodges de baja escala (máx. 20 hab./complejo) en Zona de Uso Regulado.'
      },
      {
        actor: 'Empresarios de buggies',
        problem: 'Proponen paseos en cuatrimotos por dunas y playa, destruyendo nidos y compactando arena.',
        solution: 'Prohibición total (Semáforo Rojo) en Sector Norte y dunas móviles; reubicación regulada a vehículos eléctricos/e-bikes en Sector Sur.'
      }
    ],
    regulations: [
      'PROHIBIDO el ingreso de buggies, cuatrimotos y todo vehículo motorizado en playa y dunas.',
      'PROHIBIDA la acampada informal, fogatas y pernocta nocturna en todo el sector.',
      'PROHIBIDO el alumbrado nocturno blanco; solo señalización reflectiva o luz ámbar apantallada de emergencia para patrullaje.',
      'Retiro constructivo absoluto: 0 edificaciones en la franja costera norte.',
      'Ingreso exclusivamente con guía local acreditado en horario diurno (07:30–17:00) durante temporada Dic–Mar.'
    ],
    capacity: {
      limit: '30 visitantes/día (Dic–Mar)',
      detail: 'Solo visitas guiadas diurnas',
      ccf: '120 vis./día (sendero perimetral de 1.500 m, 2 m/persona, 2 turnos)',
      ccr: '45 vis./día (factores de corrección: temporada de anidación 0.50, fragilidad de dunas 0.75)',
      cce: '30 vis./día (capacidad de manejo inicial: 2 guardaparques + 3 guías locales certificados, grupos máx. de 10 personas)',
      controls: 'Registro obligatorio en puesto de control norte, distancia mínima de 10 m a nidos señalizados, cero mascotas y cero residuos.'
    }
  },
  {
    id: 'humedal',
    number: 'H',
    title: 'Humedal Costero "Las Garzas" (2 km²)',
    subtitle: 'Manglares, Lagunas Interiores y Aves Migratorias',
    zoneId: 'zpe',
    zoneLabel: 'ZPE — Protección Estricta',
    trafficLight: 'rojo',
    trafficText: 'Semáforo ROJO · Máx. 50 vis./día',
    x: 775,
    y: 835,
    zoom: 2.35,
    icon: 'wetland',
    conflictAlert: true,
    tags: ['2 km²', 'Máx. 50 vis./día', 'Pasarelas de madera'],
    justification: {
      headline: 'Pulmón ecológico y refugio de aves migratorias',
      text: 'Sistema de manglares y lagunas interiores de 2 km² conectado con el mar mediante un canal y bordeado por un terraplén. Actúa como filtro natural, barrera climática y hábitat esencial de avifauna migratoria.',
      highlights: [
        'Capacidad de carga estricta validada por estudios técnicos: máximo 50 visitantes diarios.',
        'Puesta en valor mediante sendero guiado de pasarelas elevadas de madera y miradores silenciosos.',
        'Restauración ecológica del borde degradado por la antigua quema de basura.'
      ]
    },
    conflicts: [
      {
        actor: 'Gestión deficiente de residuos (San Pedro, camping y restaurantes)',
        problem: 'Al no existir recolección, la basura se quema directamente en los manglares, contaminando el agua y la fauna.',
        solution: 'Prohibición absoluta de quema con multas severas y creación del Centro Comunitario de Gestión y Reciclaje de Residuos en San Pedro.'
      },
      {
        actor: 'Visitas sin control y proyecto de buggies en el borde',
        problem: 'El ingreso desordenado y el ruido de motores espantan a las aves migratorias y erosionan las riberas.',
        solution: 'Control de acceso en el terraplén, reserva previa de turnos, ingreso solo a pie por pasarelas elevadas y zona de amortiguamiento de 100 m sin motores.'
      }
    ],
    regulations: [
      'Capacidad máxima estricta e inamovible: 50 visitantes por día.',
      'PROHIBIDA la quema o arrojo de residuos sólidos y líquidos (sanción pecuniaria y clausura comercial a infractores).',
      'Circulación exclusiva por el sendero de pasarelas de madera con guía ambiental local.',
      'Límite de ruido estricto (< 40 dB): prohibidos altavoces, drones recreativos y vehículos motorizados en un radio de 100 m.',
      'Retiro constructivo mínimo de 100 m desde el límite máximo de inundación del manglar.'
    ],
    capacity: {
      limit: '50 visitantes/día',
      detail: 'Estudio técnico vinculante',
      ccf: '160 vis./día (pasarela de 800 m, grupos de 10 con 50 m de separación, 8 turnos)',
      ccr: '72 vis./día (factores de corrección: anidación/migración aviar 0.60, precipitación/mareas 0.75)',
      cce: '50 vis./día (capacidad de manejo: 5 turnos diarios de máx. 10 personas + guía certificado, 90 min por recorrido)',
      controls: 'Boleta numerada en puesto de control del terraplén, monitoreo bimestral de avifauna y cierre rotativo si se detecta estrés ambiental.'
    }
  },
  {
    id: 'manantial',
    number: '2',
    title: 'Cerro El Mirador (600 msnm) y Manantial',
    subtitle: 'Bosque Seco Tropical · Reserva Hídrica Absoluta',
    zoneId: 'zpe',
    zoneLabel: 'ZPE — Protección Estricta',
    trafficLight: 'rojo',
    trafficText: 'Semáforo ROJO · Reserva Hídrica',
    x: 1185,
    y: 1085,
    zoom: 2.35,
    icon: 'spring',
    conflictAlert: true,
    tags: ['600 msnm', 'Colibrí de los Valles', 'Máx. 40 vis./día'],
    justification: {
      headline: 'Fuente vital de agua dulce y hábitat endémico',
      text: 'Elevación de 600 msnm cubierta de Bosque Seco Tropical, hábitat del endémico "Colibrí de los Valles". En su cima nace el único manantial de agua dulce que abastece a los 800 vecinos de San Pedro y a las 200 familias agricultoras de El Algodonal.',
      highlights: [
        'Declarado Zona de Reserva Hídrica con protección absoluta de la cuenca de recarga.',
        'Prioridad legal de consumo: 1° consumo humano (San Pedro), 2° riego agrícola orgánico (El Algodonal).',
        'Ecoturismo científico de senderismo interpretativo restringido a 40 personas/día.'
      ]
    },
    conflicts: [
      {
        actor: 'Inversionista (Sr. Valdez) vs. San Pedro y Agricultores',
        problem: 'El inversionista solicitó conectar su macrohotel de 400 habitaciones al manantial, poniendo en riesgo el agua del pueblo y los cultivos.',
        solution: 'Denegación absoluta de captación privada hotelera. Todo nuevo eco-lodge regulado debe operar con captación pluvial, plantas de tratamiento/reúso y desalinización solar propia.'
      },
      {
        actor: 'Gobierno Regional/Nacional (Extensión Carretera Costanera)',
        problem: 'El proyecto vial oficial pretendía cruzar directamente el bosque seco del cerro hacia el sur.',
        solution: 'Modificación técnica del trazado hacia un Desvío Ecológico Perimetral que evita el núcleo del bosque seco y la zona de recarga del manantial.'
      }
    ],
    regulations: [
      'Protección absoluta del manantial: PROHIBIDAS nuevas conexiones comerciales o hoteleras.',
      'PROHIBIDO el paso de carreteras asfaltadas o tala de bosque seco tropical.',
      'Acceso al sendero panorámico únicamente con guía local, máximo 40 visitantes/día.',
      'Perímetro intangible de 150 m alrededor del ojo del manantial (solo mantenimiento comunitario de agua potable).',
      'Prohibición total de extracción de flora/fauna, fogatas y drones.'
    ],
    capacity: {
      limit: '40 visitantes/día',
      detail: 'Sendero ecológico del Cerro',
      ccf: '125 vis./día (sendero de 2,5 km en pendiente, 5 turnos/día)',
      ccr: '56 vis./día (factores de corrección: erosión en ladera 0.65, hábitat del Colibrí de los Valles 0.70)',
      cce: '40 vis./día (5 grupos guiados diarios de máx. 8 visitantes, con pausas de 45 min entre salidas)',
      controls: 'Miradores delimitados con barandas naturales, restricción de ingreso en época de sequía crítica por riesgo de incendios.'
    }
  },
  {
    id: 'yacimiento',
    number: '3',
    title: 'Parque Arqueológico Precolombino',
    subtitle: 'Yacimiento en Antiguas Salinas / Terrenos Baldíos',
    zoneId: 'zrp',
    zoneLabel: 'ZRP — Recuperación y Patrimonio',
    trafficLight: 'amarillo',
    trafficText: 'Semáforo ÁMBAR · Patrimonio Cultural',
    x: 1905,
    y: 835,
    zoom: 2.35,
    icon: 'ruins',
    conflictAlert: true,
    tags: ['Restos precolombinos', 'Excavación científica', 'Máx. 60 vis./día'],
    justification: {
      headline: 'Rescate y puesta en valor del patrimonio oculto',
      text: 'En los terrenos baldíos de antiguas salinas se han identificado restos arqueológicos de una civilización precolombina, aún sin excavar ni declarar oficialmente por falta de presupuesto. Representa un pilar cultural clave para diversificar el turismo.',
      highlights: [
        'Declaratoria de emergencia como Patrimonio Cultural Protegido, bloqueando su venta privada.',
        'Convenio con universidades y Ministerio de Cultura para excavación científica cofinanciada con tasa turística.',
        'Creación del Parque Arqueológico y Centro de Interpretación Comunitario gestionado con vecinos locales.'
      ]
    },
    conflicts: [
      {
        actor: 'Inversionista (Sr. Valdez) vs. Patrimonio Histórico',
        problem: 'El inversionista mostró interés en comprar los terrenos baldíos al no estar declarados oficialmente.',
        solution: 'Declaratoria inmediata de intangibilidad patrimonial y prohibición total de compraventa o construcción de complejos hoteleros en el polígono.'
      },
      {
        actor: 'Falta de presupuesto municipal',
        problem: 'El municipio carecía de fondos para excavar y proteger las ruinas.',
        solution: 'Fideicomiso Turístico-Patrimonial alimentado por boletos de ingreso, alianzas universitarias y cooperación cultural nacional.'
      }
    ],
    regulations: [
      'PROHIBIDA la compra privada con fines inmobiliarios y toda construcción hotelera.',
      'Cercado perimetral blando y vigilancia permanente para prevenir saqueo (huaqueo).',
      'Circuito turístico elevado y delimitado para evitar pisoteo sobre estructuras excavadas.',
      'Visitas exclusivamente guiadas en grupos controlados, con prohibición de tocar piezas o usar flash en vitrinas.'
    ],
    capacity: {
      limit: '60 visitantes/día',
      detail: 'Circuito interpretativo controlado',
      ccf: '180 vis./día (circuito de 600 m con 4 estaciones, 6 turnos)',
      ccr: '90 vis./día (factores de corrección: fragilidad estructural en excavación 0.50)',
      cce: '60 vis./día (5 grupos guiados de máx. 12 personas, integrados a la ruta cultural de la lanzadera)',
      controls: 'Registro en centro de interpretación, guía cultural certificado y monitoreo arqueológico continuo.'
    }
  },
  {
    id: 'san-pedro',
    number: 'SP',
    title: 'Núcleo Urbano de San Pedro',
    subtitle: '800 hab. · Centro Comunitario y Gobernanza',
    zoneId: 'zui',
    zoneLabel: 'ZUI — Uso Intensivo / Regulado',
    trafficLight: 'verde',
    trafficText: 'Semáforo VERDE Regulado · Casco Urbano',
    x: 1245,
    y: 610,
    zoom: 2.5,
    icon: 'town',
    conflictAlert: true,
    tags: ['800 habitantes', 'Altura máx. 2 niveles', 'Centro de Residuos'],
    justification: {
      headline: 'Corazón social y base del turismo comunitario',
      text: 'Pueblo costero tradicional con 800 habitantes, 3 hostales familiares y 2 restaurantes. Concentra la oferta gastronómica local, los servicios básicos, la sede del Comité de Gestión Turística y el nuevo Centro Comunitario de Residuos.',
      highlights: [
        'Ordenamiento urbano que protege la tranquilidad vecinal y la identidad arquitectónica.',
        'Creación de empleo local estable: guardaparques, guías, hostales familiares, lanzadera y reciclaje.',
        'Sistema municipal-comunitario de recolección diferenciada que elimina la quema en manglares.'
      ]
    },
    conflicts: [
      {
        actor: 'Vecinos divididos (empleo vs. tranquilidad)',
        problem: 'Un sector busca los empleos del macrohotel mientras otro teme el ruido, la masificación y la pérdida de su modo de vida.',
        solution: 'Comité de Gestión Turística con voz y voto vinculante + Talleres de Socialización; el turismo de baja escala genera empleo local repartido sin destruir la calma.'
      },
      {
        actor: 'Ausencia de recolección de basura y transporte público',
        problem: 'Residuos quemados en el humedal y turistas varados en el pueblo sin movilidad.',
        solution: 'Construcción del Centro Comunitario de Acopio y Compostaje + Terminal de Lanzadera Sostenible y alquiler de bicicletas.'
      }
    ],
    regulations: [
      'Altura máxima de edificaciones: 2 niveles (hasta 7 metros), respetando arquitectura típica costera.',
      'Retiro frontal y costero mínimo: 50 m desde la línea de pleamar en zona urbana.',
      'Límites de ruido: máx. 55 dB diurno (07:00–22:00) y 40 dB nocturno (22:00–07:00).',
      'Separación obligatoria de residuos en hostales y restaurantes; recolección diferenciada 3 veces por semana.',
      'Prioridad de contratación local (mín. 70% de mano de obra de la península) en servicios turísticos.'
    ],
    capacity: null
  },
  {
    id: 'ecoturismo',
    number: 'ET',
    title: 'Zona de Eco-Turismo Regulado',
    subtitle: 'Hospedaje Sostenible · Alternativa al Macrohotel',
    zoneId: 'zui',
    zoneLabel: 'ZUI — Uso Intensivo / Regulado',
    trafficLight: 'verde',
    trafficText: 'Semáforo VERDE Regulado · Baja Escala',
    x: 1530,
    y: 560,
    zoom: 2.5,
    icon: 'ecolodge',
    conflictAlert: true,
    tags: ['Máx. 20 hab./complejo', 'Denegado macrohotel 400 hab.', 'Ciclovía costera'],
    justification: {
      headline: 'Desarrollo hotelero compatible con la escala del territorio',
      text: 'Franja costera regulada al este de San Pedro designada para hostales familiares y eco-lodges de baja densidad. Permite captar inversión privada sostenible (como una versión redimensionada del proyecto del Sr. Valdez) sin colapsar el agua ni el entorno.',
      highlights: [
        'Rechazo formal del macrohotel de 400 habitaciones en Sector Norte.',
        'Límite máximo de 20 habitaciones por complejo con arquitectura bioclimática.',
        'Conexión directa con la ciclovía costera, el Parque Arqueológico y la lanzadera comunitaria.'
      ]
    },
    conflicts: [
      {
        actor: 'Inversionista (Sr. Valdez)',
        problem: 'Pretendía instalar un complejo masivo de 400 habitaciones sobre la playa de tortugas y conectarlo al manantial.',
        solution: 'Se ofrece seguridad jurídica para desarrollar un Eco-Lodge Boutique (máx. 20 habitaciones) en Zona de Uso Regulado con autonomía hídrica y energética.'
      }
    ],
    regulations: [
      'Densidad máxima: 20 habitaciones por complejo; altura máxima de 2 niveles (7 m).',
      'Autosuficiencia hídrica obligatoria (captación pluvial, biodigestores, reúso de aguas grises o desalinización solar) — cero extracción del manantial.',
      'Energía solar fotovoltaica para al menos el 60% del consumo y cero plásticos de un solo uso.',
      'Iluminación exterior cálida apantallada hacia abajo para evitar contaminación lumínica.',
      'Integración comercial obligatoria con productores del Valle El Algodonal.'
    ],
    capacity: null
  },
  {
    id: 'valle',
    number: 'VA',
    title: 'Valle Agrícola El Algodonal (8 km²)',
    subtitle: 'Algodón Orgánico, Pastoreo y 200 Familias',
    zoneId: 'zue',
    zoneLabel: 'ZUE — Uso Extensivo / Agrícola',
    trafficLight: 'verde',
    trafficText: 'Semáforo VERDE · Producción y Agroturismo',
    x: 1585,
    y: 895,
    zoom: 2.2,
    icon: 'farm',
    conflictAlert: false,
    tags: ['8 km²', '200 familias', 'Derechos de agua protegidos'],
    justification: {
      headline: 'Soberanía alimentaria, economía rural y paisaje productivo',
      text: 'Tierras planas de 8 km² dedicadas al cultivo de algodón orgánico y pastoreo de ovejas donde habita el caserío disperso (200 habitantes / familias). Se preserva su vocación productiva integrando agroturismo complementario de bajo impacto.',
      highlights: [
        'Protección jurídica estricta de los derechos de agua provenientes del manantial del Cerro El Mirador.',
        'Desvío perimetral de carretera que evita fragmentar o destruir las parcelas agrícolas.',
        'Rutas de agroturismo: talleres textiles de algodón orgánico, gastronomía rural y venta directa a eco-lodges.'
      ]
    },
    conflicts: [
      {
        actor: 'Agricultores vs. Macrohotel y Carretera',
        problem: 'Temían perder el agua de riego ante el hotel de 400 habitaciones y sufrir la destrucción de cultivos por la extensión vial.',
        solution: 'Blindaje legal de derechos de agua + desvío perimetral ecológico + encadenamiento productivo con el turismo local.'
      }
    ],
    regulations: [
      'Uso de suelo exclusivamente agrícola, pecuario sostenible y vivienda rural dispersa.',
      'Prohibida la lotificación urbana intensiva o cambio de uso a complejos hoteleros masivos.',
      'Uso exclusivo de prácticas orgánicas libres de agrotóxicos que puedan filtrarse al humedal o al río.',
      'Visitas de agroturismo coordinadas con las familias productoras y con acceso por caminos vecinales existentes.'
    ],
    capacity: null
  },
  {
    id: 'desvio-vial',
    number: '4',
    title: 'Redirigido de Carretera (Desvío Ecológico)',
    subtitle: 'Modificación del Trazo Vial Propuesto',
    zoneId: 'zue',
    zoneLabel: 'Infraestructura · Corredor Vial',
    trafficLight: 'amarillo',
    trafficText: 'Conflicto Resuelto · Trazo Perimetral',
    x: 1685,
    y: 1235,
    zoom: 2.3,
    icon: 'road',
    conflictAlert: true,
    tags: ['Trazo original rechazado', 'Desvío perimetral', 'Convenio interinstitucional'],
    justification: {
      headline: 'Conectividad regional sin destruir el Bosque Seco Tropical',
      text: 'El proyecto gubernamental original extendía la Carretera Costanera hacia el sur atravesando directamente el bosque seco del Cerro El Mirador. El plan sustituye ese trazo por un desvío ecológico perimetral que bordea el límite exterior.',
      highlights: [
        'Evita la fragmentación del hábitat del endémico Colibrí de los Valles y protege la recarga del manantial.',
        'Respeta las parcelas productivas del Valle Agrícola El Algodonal.',
        'Incluye pasos de fauna silvestre, drenajes filtrantes y velocidad controlada.'
      ]
    },
    conflicts: [
      {
        actor: 'Gobierno Nacional/Regional vs. Municipio y Conservacionistas',
        problem: 'Conflicto de competencias: el Gobierno Nacional impulsa la extensión vial sin acuerdo municipal y afectando ecosistemas críticos.',
        solution: 'Convenio Interinstitucional de Cogestión y Mesa Técnica Conjunta que aprueba el Desvío Ecológico Perimetral con Estudio de Impacto Ambiental vinculante.'
      }
    ],
    regulations: [
      'PROHIBIDO el paso vehicular y apertura de trochas por el núcleo del Cerro El Mirador.',
      'Diseño vial de bajo impacto: 2 carriles angostos, cunetas verdes, señalización de fauna y pasos aéreos/subterráneos de fauna.',
      'Velocidad máxima en tramo perimetral: 40 km/h; prohibido el transporte de carga pesada peligrosa.',
      'Monitoreo ambiental conjunto (Municipio + Ministerio de Ambiente + Comité de Gestión).'
    ],
    capacity: null
  },
  {
    id: 'sector-sur',
    number: 'SS',
    title: 'Sector Sur: Aventura y Desarrollo Sostenible',
    subtitle: 'Alternativa Regulada para Buggies y E-Bikes',
    zoneId: 'zui',
    zoneLabel: 'ZUI — Uso Intensivo / Regulado',
    trafficLight: 'amarillo',
    trafficText: 'Semáforo AMARILLO · Aventura Regulada',
    x: 445,
    y: 1090,
    zoom: 2.35,
    icon: 'buggy',
    conflictAlert: true,
    tags: ['Apto para desarrollo', 'Alternativa empresarios buggies', 'Máx. 20 km/h'],
    justification: {
      headline: 'Respuesta al Laboratorio de Crisis: inversión responsable sin dañar dunas',
      text: 'El Sector Sur (entre la playa sur y los Acantilados de Norno, junto a la Ruta Nacional) figura en el mapa base como "Apto para desarrollo". Se designa como puerta de entrada turística y zona controlada para reconvertir la propuesta de buggies sin que los empresarios locales pierdan su inversión.',
      highlights: [
        'Alberga el estacionamiento disuasorio de entrada para evitar congestión vehicular en San Pedro.',
        'Reconversión de cuatrimotos ruidosas a circuito balizado de vehículos eléctricos silenciosos y e-bikes.',
        'Complemento con deportes de bajo impacto: kayak, paddleboard y miradores en los Acantilados de Norno.'
      ]
    },
    conflicts: [
      {
        actor: 'Empresarios locales de buggies (Laboratorio de Crisis)',
        problem: 'Propusieron paseos en cuatrimotos por las dunas móviles y el borde del humedal, erosionando dunas y aplastando nidos.',
        solution: 'Semáforo ROJO en dunas y humedal; Semáforo AMARILLO únicamente en un circuito duro y balizado del Sector Sur con reconversión a flota eléctrica/e-bikes y horarios estrictos.'
      }
    ],
    regulations: [
      'Sendero designado exclusivamente en terreno consolidado del Sector Sur (prohibido cruzar hacia Sector Centro/Dunas o Humedal).',
      'Velocidad máxima estricta: 20 km/h, en caravana guiada de máximo 4 vehículos por turno.',
      'Horario permitido: únicamente de 09:00 a 17:00 (cero circulación crepuscular o nocturna).',
      'Transición obligatoria a vehículos eléctricos silenciosos (< 55 dB) o bicicletas eléctricas todo terreno (e-bikes).',
      'Póliza ambiental y pago de tasa de mantenimiento de senderos; cancelación inmediata de licencia ante desvío de ruta.'
    ],
    capacity: null
  },
  {
    id: 'dunas',
    number: 'DM',
    title: 'Sector Centro: Dunas Móviles',
    subtitle: 'Corredor de Restauración Costera',
    zoneId: 'zrp',
    zoneLabel: 'ZRP — Recuperación y Patrimonio',
    trafficLight: 'rojo',
    trafficText: 'Semáforo ROJO · Prohibido Vehículos',
    x: 555,
    y: 725,
    zoom: 2.4,
    icon: 'dunes',
    conflictAlert: false,
    tags: ['Dunas móviles', 'Barrera climática', 'Restauración vegetal'],
    justification: {
      headline: 'Defensa geomorfológica entre el mar y el Humedal Las Garzas',
      text: 'Cordón de dunas móviles que separa el océano del Humedal Costero "Las Garzas". Su dinámica eólica natural protege al humedal de la salinización excesiva y mitiga inundaciones costeras.',
      highlights: [
        'Prohibición total de circulación motorizada para frenar la erosión y compactación.',
        'Revegetación con especies rastreras nativas fijadoras de arena.',
        'Accesos peatonales puntuales mediante senderos elevados de madera hacia la playa.'
      ]
    },
    conflicts: [
      {
        actor: 'Buggies y tránsito fuera de camino',
        problem: 'Las llantas rompen la vegetación pionera y desestabilizan las dunas móviles.',
        solution: 'Balizamiento físico con postes de madera, cartelería restrictiva de Semáforo Rojo y patrullaje de guardaparques.'
      }
    ],
    regulations: [
      'Semáforo ROJO para buggies, cuatrimotos y cualquier vehículo sobre arena.',
      'Acceso peatonal únicamente por pasos delimitados con cuerdas y pasarelas.',
      'Prohibida la extracción de arena y la instalación de carpas o sombrillas fijas.'
    ],
    capacity: null
  },
  {
    id: 'movilidad',
    number: 'MG',
    title: 'Estación de Guardaparques y Lanzadera',
    subtitle: 'Movilidad Sostenible y Control de Acceso',
    zoneId: 'zrp',
    zoneLabel: 'Infraestructura · Movilidad y Control',
    trafficLight: 'verde',
    trafficText: 'Punto de Control · Transporte Comunitario',
    x: 885,
    y: 515,
    zoom: 2.4,
    icon: 'ranger',
    conflictAlert: false,
    tags: ['Lanzadera comunitaria', 'Alquiler de bicicletas', 'Guardaparques locales'],
    justification: {
      headline: 'Columna vertebral de la movilidad interna y vigilancia ambiental',
      text: 'Puesto estratégico en el cruce de la Carretera Costanera entre el acceso al Sector Norte, el Humedal Las Garzas y San Pedro. Articula el sistema de transporte público comunitario (inexistente anteriormente) y el cuerpo de guardaparques locales.',
      highlights: [
        'Resuelve el aislamiento de los turistas que llegan sin auto y quedaban varados en San Pedro.',
        'Frecuencia cada 30 minutos conectando Ruta Nacional, Sector Sur, Humedal, San Pedro, Valle Agrícola y Parque Arqueológico.',
        'Centro de inducción ambiental obligatoria antes de ingresar a zonas protegidas.'
      ]
    },
    conflicts: [
      {
        actor: 'Vacío de autoridad y falta de transporte público',
        problem: 'La policía no intervenía en la playa, no existían guardaparques y los visitantes sin auto quedaban varados.',
        solution: 'Contratación de cuerpo local de guardaparques con potestad fiscalizadora delegada + cooperativa comunitaria de lanzadera eléctrica y bicicletas.'
      }
    ],
    regulations: [
      'Registro y charla educativa de 5 minutos obligatoria antes del ingreso al Sector Norte o al Humedal.',
      'Tarifa social integrada (lanzadera + alquiler de bicicletas) reinvertida en mantenimiento ambiental.',
      'Estacionamiento regulado para vehículos externos; prioridad absoluta al peatón y ciclista.'
    ],
    capacity: null
  }
];

window.CARRYING_CAPACITY_SITES = [
  {
    id: 'humedal',
    name: 'Humedal Costero "Las Garzas"',
    zone: 'ZPE — Protección Estricta',
    maxDaily: 50,
    recommendedGroup: '10 personas + guía local',
    turnsPerDay: 5,
    ccf: 160,
    ccr: 72,
    cce: 50,
    formulaNote: 'Pasarela 800 m · Factor avifauna (0.60) · Factor mareas (0.75) · Capacidad de manejo (70%)',
    currentDefault: 38,
    hotspotId: 'humedal'
  },
  {
    id: 'tortugas',
    name: 'Sector Norte (Anidación Dic–Mar)',
    zone: 'ZPE — Protección Estricta',
    maxDaily: 30,
    recommendedGroup: '10 personas (solo diurno)',
    turnsPerDay: 3,
    ccf: 120,
    ccr: 45,
    cce: 30,
    formulaNote: 'Tramo guiado 1.500 m · Factor anidación Dic–Mar (0.50) · Dunas (0.75) · Cierre nocturno total',
    currentDefault: 20,
    hotspotId: 'tortugas'
  },
  {
    id: 'manantial',
    name: 'Sendero Cerro El Mirador',
    zone: 'ZPE — Reserva Hídrica',
    maxDaily: 40,
    recommendedGroup: '8 personas + guía local',
    turnsPerDay: 5,
    ccf: 125,
    ccr: 56,
    cce: 40,
    formulaNote: 'Sendero 2,5 km · Factor erosión pendiente (0.65) · Hábitat Colibrí (0.70) · Sin acceso al ojo del manantial',
    currentDefault: 28,
    hotspotId: 'manantial'
  },
  {
    id: 'yacimiento',
    name: 'Parque Arqueológico Precolombino',
    zone: 'ZRP — Patrimonio Cultural',
    maxDaily: 60,
    recommendedGroup: '12 personas + guía cultural',
    turnsPerDay: 5,
    ccf: 180,
    ccr: 90,
    cce: 60,
    formulaNote: 'Circuito elevado 600 m · Factor fragilidad arqueológica (0.50) · Capacidad de manejo (67%)',
    currentDefault: 42,
    hotspotId: 'yacimiento'
  }
];

window.CRISIS_LAB = {
  buggies: {
    title: 'Crisis 1: Paseos en Buggies por Dunas y Humedal',
    situation: 'Un grupo de empresarios locales propone implementar paseos en buggies (cuatrimotos) por las dunas móviles y el borde del humedal para atraer turistas de aventura, pero el ruido y las llantas destruyen nidos de tortugas y erosionan las dunas.',
    semaphore: [
      { level: 'ROJO — Prohibido', color: '#dc2626', areas: 'Sector Norte (anidación de tortugas), Sector Centro (dunas móviles), Humedal Costero "Las Garzas" y Cerro El Mirador.' },
      { level: 'AMARILLO — Regulado', color: '#d97706', areas: 'Circuito consolidado y balizado en el Sector Sur (apto para desarrollo), alejado de dunas móviles y cuerpos de agua.' },
      { level: 'VERDE — Alternativa Sostenible', color: '#15803d', areas: 'Red de ciclovías (San Pedro – Valle Agrícola – Yacimiento), alquiler de e-bikes, senderismo guiado y kayak no motorizado.' }
    ],
    alternative: 'Para que los empresarios locales no pierdan su inversión, se crea un programa de reconversión a Turismo de Aventura Limpio: flota de bicicletas eléctricas todo terreno (e-bikes) y vehículos eléctricos silenciosos en un sendero duro exclusivo en el Sector Sur, más renta de kayaks y tours guiados de aventura.',
    rules: [
      'Velocidad máxima obligatoria: 20 km/h (limitador electrónico en vehículos).',
      'Horario estricto: 09:00 a 17:00 hrs (prohibido al amanecer y atardecer por fauna).',
      'Sendero único balizado en terreno firme del Sector Sur (mín. 150 m de distancia a dunas y humedal).',
      'Máximo 4 vehículos por salida guiada; emisión acústica máxima de 55 dB.',
      'GPS obligatorio en cada unidad: salir del sendero conlleva multa y suspensión inmediata de la licencia.'
    ]
  },
  governance: {
    title: 'Crisis 2: Tensión Social en San Pedro y Gobernanza Participativa',
    situation: 'Los vecinos de San Pedro están divididos entre quienes desean el empleo del macrohotel y quienes temen perder su tranquilidad. Además, el municipio ha impuesto normas sin consultar a la comunidad.',
    committee: {
      name: 'Comité de Gestión Turística de la Península de los Dos Valles',
      members: [
        '2 representantes de Comunarios / Vecinos de San Pedro (voz y voto)',
        '2 representantes de Agricultores del Valle El Algodonal (voz y voto)',
        '2 representantes de Conservacionistas y Guardaparques (voz y voto)',
        '2 representantes del Sector Privado / Inversionistas y Hostales locales (voz y voto)',
        '2 representantes del Gobierno Municipal (presidencia rotativa, voz y voto)'
      ],
      legalPower: 'Constituido mediante Ordenanza Municipal de Creación del Área de Gestión Turística Sostenible. Sus resoluciones son VINCULANTES para licencias de uso de suelo, permisos turísticos, distribución del Fideicomiso Ambiental y actualización de la capacidad de carga.',
      enforcement: 'Auditorías semestrales abiertas, veeduría ciudadana, revocatoria automática de permisos por incumplimiento y financiamiento garantizado con el 100% de las tasas de ingreso y multas.'
    },
    workshops: [
      { phase: 'Mes 1 — Diagnóstico Participativo', desc: 'Asambleas abiertas en San Pedro y El Algodonal para mapear miedos, expectativas laborales y derechos de agua.' },
      { phase: 'Mes 2 — Mesas de Consenso', desc: 'Demostración económica comparativa: por qué hostales familiares, eco-lodges de 20 hab., guías y agroturismo retienen mayor ingreso local que un macrohotel cerrado.' },
      { phase: 'Mes 3 — Pacto de Convivencia', desc: 'Firma comunitaria del Reglamento de Ruido, Arquitectura y Beneficios Locales (cuota mínima del 70% de empleo residente).' },
      { phase: 'Permanente — Rendición de Cuentas', desc: 'Informes trimestrales públicos sobre visitantes recibidos, calidad del agua del manantial y estado de nidos de tortugas.' }
    ]
  },
  authority: {
    title: 'Crisis 3: Vacío Legal, Señalización y Conflicto de Autoridades',
    situation: 'No existen reglas claras, la policía no patrulla la playa, el municipio no tiene guardaparques y existe un choque de competencias porque el Gobierno Nacional quiere construir la carretera por el cerro sin acuerdo municipal.',
    visitorCode: [
      'Educación previa: charla de 5 min y folleto digital/físico sobre tortugas, manglares y patrimonio al ingresar.',
      'Prohibiciones explícitas: 0 vehículos en playa/dunas, 0 fogatas o camping en ZPE, 0 luz blanca nocturna hacia el mar, 0 quema o abandono de basura, 0 extracción de especies o piezas arqueológicas.',
      'Régimen de sanciones progresivo: (1) Amonestación educativa registrada para faltas leves; (2) Multa económica equivalente a 2–20 salarios mínimos locales por ingreso a ZPE, ruido o residuos; (3) Expulsión inmediata del territorio y denuncia penal ambiental/patrimonial en casos graves (destrucción de nidos, saqueo o tala).'
    ],
    signage: [
      { type: 'Señalización Orientativa', detail: 'Mapas "Usted está aquí" en Ruta Nacional, paradas de lanzadera, ciclovía y San Pedro.' },
      { type: 'Señalización Interpretativa', detail: 'Tótems de madera certificada sobre el ciclo de las tortugas, aves del humedal, Colibrí de los Valles y cultura precolombina.' },
      { type: 'Señalización Restrictiva (Semáforo)', detail: 'Hitos físicos en rojo/ámbar/verde marcando límites exactos de ZPE, capacidad de carga diaria e íconos universales de prohibición.' }
    ],
    coordination: {
      whoLeads: 'Autoridad Territorial de Cogestión: el Municipio ejerce la competencia primaria de ordenamiento urbano, licencias locales y policía ambiental/guardaparques, coordinado legalmente con el Gobierno Nacional en vialidad estratégica, ambiente y patrimonio.',
      mechanism: 'Firma de un Convenio Interinstitucional de Cogestión (Municipio + Ministerio de Obras Públicas + Ministerio de Ambiente + Ministerio de Cultura) con una Mesa Técnica Única y Ventanilla Única de Permisos.',
      roadResolution: 'El Gobierno Nacional financia la infraestructura vial, pero adopta de forma vinculante el Desvío Ecológico Perimetral definido por el Plan de Ordenamiento Municipal y la Evaluación de Impacto Ambiental, evitando duplicidad y contradicciones.'
    }
  },
  guidingQuestions: [
    {
      num: '01',
      category: 'Usos de suelo',
      items: [
        { q: '¿Cuáles son los principales usos?', a: 'Urbano-residencial y turismo incipiente (San Pedro), agrícola orgánico y pastoreo (Valle El Algodonal, 8 km²), conservación natural (Playa Norte, Humedal Las Garzas, Cerro El Mirador), baldíos patrimoniales (Yacimiento Arqueológico) y vialidad costera.' },
        { q: '¿Hay alguno incompatible con el turismo?', a: 'Sí: el turismo masivo (macrohotel de 400 hab.), el camping informal con luz nocturna, los buggies motorizados y la quema de basura son totalmente incompatibles con la anidación de tortugas, el humedal y el manantial. En cambio, el cultivo orgánico es compatible con agroturismo regulado.' },
        { q: '¿Existen áreas de valor ecológico?', a: 'Tres áreas de altísimo valor: Sector Norte (200–300 tortugas marinas/año), Humedal Costero "Las Garzas" (manglares y aves migratorias, 2 km²) y Cerro El Mirador (Bosque Seco Tropical, Colibrí de los Valles y manantial de agua dulce).' }
      ]
    },
    {
      num: '02',
      category: 'Conflictos y recursos',
      items: [
        { q: 'Conflictos actuales o potenciales identificados', a: '(1) Macrohotel de 400 hab. sobre playa de tortugas + solicitud de conexión al manantial; (2) Extensión de la carretera nacional cruzando el bosque seco y afectando cultivos; (3) Quema de residuos en los manglares; (4) Interés privado por comprar el yacimiento precolombino no declarado; (5) Buggies en dunas móviles y división social en San Pedro.' },
        { q: '3 principales atractivos para motorizar el turismo', a: '(1) Ecoturismo de vida silvestre: anidación de tortugas marinas y avistamiento de aves en el Humedal Las Garzas; (2) Turismo cultural y científico: Parque Arqueológico Precolombino; (3) Naturaleza y turismo rural: Bosque Seco del Cerro El Mirador (Colibrí de los Valles) + agroturismo orgánico en El Algodonal.' }
      ]
    },
    {
      num: '03',
      category: 'Limitaciones y riesgos',
      items: [
        { q: '¿Qué áreas deben quedar fuera del desarrollo turístico constructivo?', a: 'Sector Norte de la Playa (anidación y dunas móviles), Humedal Costero "Las Garzas" y su franja de 100 m (riesgo de inundación, fragilidad ecológica), Cerro El Mirador y cuenca del manantial (riesgo hídrico, erosión y especies endémicas), y el polígono del Yacimiento Arqueológico (pérdida irreversible de patrimonio).' }
      ]
    }
  ]
};

window.TOUR_STEPS = [
  {
    id: 'step-overview',
    phase: 'Contexto del Territorio',
    title: 'Península de los Dos Valles (25 km²)',
    body: 'Territorio costero tropical de 25 km² y 1.000 habitantes (800 en San Pedro y 200 familias en El Algodonal). Limitado al norte por el mar abierto, al sur por la cordillera y al este por el río. Este Mapa Vivo reemplaza las diapositivas tradicionales para explorar nuestras decisiones con zoom interactivo.',
    x: 1180,
    y: 760,
    zoom: 1.0,
    layers: { zones: false, roads: false, mobility: false, conflicts: false, markers: true },
    hotspotId: null
  },
  {
    id: 'step-diagnostico',
    phase: 'Fase I · Diagnóstico',
    title: 'Conflictos Críticos y Presiones Actuales',
    body: 'El turismo incipiente sin control ha generado 6 focos críticos: aplastamiento de nidos de tortugas por camping informal, quema de basura en los manglares, amenaza de un macrohotel de 400 hab. queriendo usar el manantial, carretera sobre el bosque seco, compra privada del yacimiento precolombino y buggies sobre dunas.',
    x: 1180,
    y: 760,
    zoom: 1.05,
    layers: { zones: false, roads: true, mobility: false, conflicts: true, markers: true },
    hotspotId: null
  },
  {
    id: 'step-zonificacion',
    phase: 'Fase II · Zonificación y Ordenamiento',
    title: 'División en 4 Zonas Estratégicas',
    body: 'Ordenamos la península en 4 zonas: Protección Estricta (Verde), Recuperación y Patrimonio (Ocre), Uso Intensivo/Regulado (Naranja) y Uso Extensivo/Agrícola (Verde claro). Así blindamos agua, biodiversidad y patrimonio mientras habilitamos un turismo sostenible de alto valor.',
    x: 1180,
    y: 760,
    zoom: 1.02,
    layers: { zones: true, roads: true, mobility: true, conflicts: false, markers: true },
    hotspotId: null
  },
  {
    id: 'step-tortugas',
    phase: 'Área Crítica 1 · ZPE',
    title: 'Sector Norte: Santuario de Tortugas Marinas',
    body: 'Entre diciembre y marzo llegan 200–300 tortugas a desovar. Declaramos Semáforo ROJO: prohibidos el macrohotel, buggies, acampada informal y luz nocturna. Solo visitas guiadas diurnas (máx. 30 vis./día en temporada) bajo control de guardaparques.',
    x: 685,
    y: 410,
    zoom: 2.35,
    layers: { zones: true, roads: false, mobility: true, conflicts: true, markers: true },
    hotspotId: 'tortugas'
  },
  {
    id: 'step-humedal',
    phase: 'Área Crítica 2 · ZPE',
    title: 'Humedal Costero "Las Garzas" (2 km²)',
    body: 'Erradicamos la quema de residuos en manglares y establecemos una capacidad de carga estricta de 50 visitantes/día (5 grupos guiados de 10 personas) circulando exclusivamente por pasarelas elevadas de madera para proteger a las aves migratorias.',
    x: 785,
    y: 845,
    zoom: 2.35,
    layers: { zones: true, roads: false, mobility: true, conflicts: true, markers: true },
    hotspotId: 'humedal'
  },
  {
    id: 'step-manantial-vial',
    phase: 'Área Crítica 3 · ZPE y Vialidad',
    title: 'Cerro El Mirador, Manantial y Desvío Vial',
    body: 'Protegemos el manantial que abastece a San Pedro y a los agricultores (cero conexiones hoteleras) y el hábitat del Colibrí de los Valles (sendero máx. 40 vis./día). Rechazamos la carretera por el bosque seco (línea roja punteada) y proponemos el Desvío Ecológico Perimetral (línea verde).',
    x: 1380,
    y: 1125,
    zoom: 2.05,
    layers: { zones: true, roads: true, mobility: false, conflicts: true, markers: true },
    hotspotId: 'manantial'
  },
  {
    id: 'step-yacimiento',
    phase: 'Área Crítica 4 · ZRP Patrimonio',
    title: 'Parque Arqueológico Precolombino',
    body: 'Declaramos los terrenos baldíos como Zona de Recuperación y Patrimonio Cultural, impidiendo su compra por inversionistas hoteleros. Impulsamos excavación científica financiada con tasa turística y circuitos elevados de hasta 60 visitantes/día.',
    x: 1885,
    y: 805,
    zoom: 2.35,
    layers: { zones: true, roads: true, mobility: true, conflicts: true, markers: true },
    hotspotId: 'yacimiento'
  },
  {
    id: 'step-sanpedro-eco',
    phase: 'Área Crítica 5 · ZUI y Normativa',
    title: 'San Pedro y Eco-Turismo de Baja Escala',
    body: 'Concentramos el hospedaje en San Pedro y la franja este de Eco-Turismo Regulado: altura máx. 2 niveles, máx. 20 hab./complejo (denegando el macrohotel de 400 hab.), límites de ruido nocturno, Centro Comunitario de Residuos y ciclovía costera.',
    x: 1385,
    y: 590,
    zoom: 2.35,
    layers: { zones: true, roads: false, mobility: true, conflicts: true, markers: true },
    hotspotId: 'ecoturismo'
  },
  {
    id: 'step-valle-sur',
    phase: 'Área Crítica 6 · ZUE y Crisis Buggies',
    title: 'Valle El Algodonal y Sector Sur Regulado',
    body: 'Blindamos el agua y las 8 km² del Valle Agrícola (algodón orgánico y 200 familias) integrando agroturismo. Y en el Sector Sur ("Apto para desarrollo") reubicamos a los empresarios de buggies con vehículos eléctricos/e-bikes regulados a máx. 20 km/h, lejos de dunas y humedal.',
    x: 990,
    y: 990,
    zoom: 1.45,
    layers: { zones: true, roads: true, mobility: true, conflicts: false, markers: true },
    hotspotId: 'sector-sur'
  },
  {
    id: 'step-gobernanza',
    phase: 'Fase V · Gobernanza y Capacidad de Carga',
    title: 'Comité Vinculante, Movilidad y Control',
    body: 'Institucionalizamos el Comité de Gestión Turística (Municipio, San Pedro, Agricultores, Conservacionistas e Inversores), contratamos guardaparques locales, lanzamos transporte comunitario y aplicamos capacidad de carga verificable. Usa los botones superiores para abrir el Simulador de Capacidad y el Laboratorio de Crisis.',
    x: 1180,
    y: 760,
    zoom: 1.0,
    layers: { zones: true, roads: true, mobility: true, conflicts: false, markers: true },
    hotspotId: null
  }
];
