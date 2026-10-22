import type { Localized } from '../i18n';

/**
 * Inventario de fauna de la cuenca del Lago Moa.
 * Fuente: INVENT_FAUNA_FLORA_CUENCA LAGO MOA (propuesta, Instituto de Ecología / CIMTA).
 * Las fotos están en public/images/fauna/<id>.webp; `fuente` es el sitio de origen
 * de cada imagen, tal como figura en el inventario.
 *
 * Estado de conservación (código UICN): CR, EN, VU, NT, LC.
 * Si no hay una evaluación confirmada se deja sin estado (no se muestra la etiqueta).
 * ⚠️ El equipo de ecología debe validar los estados antes de publicar.
 */
export type EstadoUICN = 'CR' | 'EN' | 'VU' | 'NT' | 'LC';
export type CategoriaFauna = 'mamiferos' | 'aves' | 'peces' | 'reptiles';

export interface Especie {
  id: string;
  categoria: CategoriaFauna;
  nombre: Localized;
  cientifico: string;
  estado?: EstadoUICN;
  descripcion: Localized;
  habitat?: Localized;
  amenaza?: Localized;
  fuente: string;
  /** Especies emblemáticas: se muestran primero */
  destacada?: boolean;
}

export const ESPECIES_LAGO_MOA: Especie[] = [
  // ───────────────────────── MAMÍFEROS ─────────────────────────
  {
    id: 'jaguar', categoria: 'mamiferos', cientifico: 'Panthera onca', estado: 'VU', fuente: 'es.wikipedia.org', destacada: true,
    nombre: { es: 'Jaguar (Yaguareté)', en: 'Jaguar' },
    descripcion: {
      es: 'El felino más grande de América y máximo depredador de la Amazonía. Su presencia en la cuenca del Lago Moa es un bioindicador clave de la salud del ecosistema boscoso.',
      en: 'The largest cat in the Americas and top predator of the Amazon. Its presence in the Lake Moa watershed is a key indicator of a healthy forest.'
    },
    habitat: { es: 'Bosque húmedo tropical y riberas densas del Lago Moa.', en: 'Tropical rainforest and dense shores of Lake Moa.' },
    amenaza: { es: 'Pérdida de hábitat por quemas y fragmentación de corredores biológicos.', en: 'Habitat loss from burning and fragmentation of wildlife corridors.' }
  },
  {
    id: 'londra', categoria: 'mamiferos', cientifico: 'Pteronura brasiliensis', estado: 'EN', fuente: 'laregion.bo', destacada: true,
    nombre: { es: 'Londra (Nutria Gigante de Río)', en: 'Giant Otter' },
    descripcion: {
      es: 'La nutria más grande del planeta (hasta 1.8 metros). Especie gregaria y sociable que habita en ríos lentos y lagunas de aguas claras del norte paceño.',
      en: 'The world’s largest otter (up to 1.8 m). A social species living in family groups in slow rivers and clear lagoons of northern La Paz.'
    },
    habitat: { es: 'Espejo de agua del Lago Moa y afluentes del Río Beni.', en: 'Lake Moa and tributaries of the Beni River.' },
    amenaza: { es: 'Contaminación de fuentes de agua y cacería histórica.', en: 'Water pollution and historical hunting.' }
  },
  {
    id: 'tapir', categoria: 'mamiferos', cientifico: 'Tapirus terrestris', estado: 'VU', fuente: 'es.wikipedia.org', destacada: true,
    nombre: { es: 'Tapir Amazónico o Anta', en: 'South American Tapir' },
    descripcion: {
      es: 'Considerado el jardinero del bosque por su vital función de dispersión de semillas de árboles frutales nativos a largas distancias.',
      en: 'Known as the gardener of the forest for dispersing the seeds of native fruit trees over long distances.'
    },
    habitat: { es: 'Bosques riparios y zonas de vegetación densa cercanas al agua.', en: 'Riverside forests and dense vegetation near water.' },
    amenaza: { es: 'Cacería furtiva y tala de bosques primarios.', en: 'Poaching and logging of primary forest.' }
  },
  {
    id: 'capibara', categoria: 'mamiferos', cientifico: 'Hydrochoerus hydrochaeris', estado: 'LC', fuente: 'es.wikipedia.org', destacada: true,
    nombre: { es: 'Capibara o Carpincho', en: 'Capybara' },
    descripcion: {
      es: 'El roedor viviente más grande del mundo. Excelente nadador y herbívoro fundamental en la regulación de la vegetación acuática del lago.',
      en: 'The largest living rodent. An excellent swimmer and a key grazer that keeps the lake’s aquatic vegetation in balance.'
    },
    habitat: { es: 'Bancos de arena, marismas y orillas de la cuenca del Lago Moa.', en: 'Sandbanks, marshes and shores of the Lake Moa watershed.' },
    amenaza: { es: 'Caza no sostenible y alteración de humedales.', en: 'Unsustainable hunting and wetland degradation.' }
  },
  {
    id: 'pejichi', categoria: 'mamiferos', cientifico: 'Priodontes maximus', estado: 'EN', fuente: 'laregion.bo', destacada: true,
    nombre: { es: 'Pejichi (Armadillo Gigante)', en: 'Giant Armadillo' },
    descripcion: {
      es: 'Puede superar los 50 kg de peso y posee garras de hasta 20 cm. Es un ingeniero del ecosistema cuyas madrigueras sirven de refugio a decenas de otras especies.',
      en: 'It can weigh over 50 kg and has claws up to 20 cm long. An ecosystem engineer whose burrows shelter dozens of other species.'
    },
    habitat: { es: 'Suelo selvático no inundable y serranías de Tumupasa.', en: 'Dry forest floor and the Tumupasa hills.' },
    amenaza: { es: 'Deforestación y expansión agrícola intensiva.', en: 'Deforestation and intensive farming expansion.' }
  },
  {
    id: 'marimono', categoria: 'mamiferos', cientifico: 'Ateles chamek', estado: 'EN', fuente: 'es.wikipedia.org', destacada: true,
    nombre: { es: 'Marimono o Mono Araña', en: 'Black-faced Spider Monkey' },
    descripcion: {
      es: 'Primate ágil de cola prensil que habita el dosel superior del bosque primario. Es muy sensible a la alteración humana de su bosque.',
      en: 'An agile primate with a prehensile tail that lives in the upper canopy of primary forest. Very sensitive to human disturbance.'
    },
    habitat: { es: 'Copa de los árboles más altos del bosque primario Tacana.', en: 'Crowns of the tallest trees in the Tacana primary forest.' },
    amenaza: { es: 'Fragmentación de hábitat por tala maderera.', en: 'Habitat fragmentation from logging.' }
  },
  {
    id: 'oso-bandera', categoria: 'mamiferos', cientifico: 'Myrmecophaga tridactyla', estado: 'VU', fuente: 'fcbc.org.bo', destacada: true,
    nombre: { es: 'Oso Bandera (Oso Hormiguero Gigante)', en: 'Giant Anteater' },
    descripcion: {
      es: 'Con su lengua de hasta 60 cm consume miles de hormigas y termitas al día. Inconfundible por su cola en forma de bandera.',
      en: 'Its tongue, up to 60 cm long, laps up thousands of ants and termites a day. Unmistakable for its flag-like tail.'
    }
  },
  {
    id: 'ciervo-pantanos', categoria: 'mamiferos', cientifico: 'Blastocerus dichotomus', estado: 'VU', fuente: 'es.wikipedia.org',
    nombre: { es: 'Ciervo de los Pantanos', en: 'Marsh Deer' },
    descripcion: {
      es: 'El cérvido más grande de Sudamérica con pezuñas adaptadas a caminar sobre suelos fangosos e inundados sin hundirse.',
      en: 'South America’s largest deer, with hooves adapted to walk on muddy, flooded ground without sinking.'
    },
    habitat: { es: 'Sabanas húmedas y zonas ribereñas periféricas al lago.', en: 'Wet savannas and riverside areas around the lake.' },
    amenaza: { es: 'Drenaje de humedales y enfermedades transmitidas por ganado.', en: 'Wetland drainage and diseases spread by cattle.' }
  },
  {
    id: 'chancho-tropero', categoria: 'mamiferos', cientifico: 'Tayassu pecari', estado: 'VU', fuente: 'es.wikipedia.org',
    nombre: { es: 'Chancho Tropero (Pecarí Labiado)', en: 'White-lipped Peccary' },
    descripcion: {
      es: 'Recorre la selva en grandes manadas de decenas de individuos. Es presa clave del jaguar y un gran dispersor de semillas.',
      en: 'Roams the forest in large herds of dozens of animals. A key prey of the jaguar and an important seed disperser.'
    }
  },
  {
    id: 'taitetu', categoria: 'mamiferos', cientifico: 'Pecari tajacu', estado: 'LC', fuente: 'cma.sarem.org.ar',
    nombre: { es: 'Taitetú (Pecarí de Collar)', en: 'Collared Peccary' },
    descripcion: {
      es: 'Pecarí más pequeño, reconocible por la franja clara alrededor del cuello. Vive en grupos familiares en el bosque.',
      en: 'A smaller peccary, recognisable by the pale band around its neck. Lives in family groups in the forest.'
    }
  },
  {
    id: 'jochi-colorado', categoria: 'mamiferos', cientifico: 'Dasyprocta variegata', estado: 'LC', fuente: 'es.wikipedia.org',
    nombre: { es: 'Jochi Colorado (Calucha)', en: 'Brown Agouti' },
    descripcion: {
      es: 'Roedor mediano diurno muy importante para la regeneración natural de la castaña y árboles de copa grande.',
      en: 'A medium-sized daytime rodent vital to the natural regeneration of Brazil nut and other large trees.'
    },
    habitat: { es: 'Suelo selvático y sotobosque de la TCO Tacana.', en: 'Forest floor and understorey of the Tacana territory.' },
    amenaza: { es: 'Presión por asentamientos humanos.', en: 'Pressure from human settlements.' }
  },
  {
    id: 'manechi', categoria: 'mamiferos', cientifico: 'Alouatta sara', estado: 'LC', fuente: 'es.wikipedia.org',
    nombre: { es: 'Manechi Colorado', en: 'Bolivian Red Howler Monkey' },
    descripcion: {
      es: 'Su potente aullido se escucha a kilómetros al amanecer. Es un mono endémico de Bolivia y se alimenta principalmente de hojas.',
      en: 'Its powerful dawn howl carries for kilometres. A monkey endemic to Bolivia that feeds mainly on leaves.'
    }
  },
  {
    id: 'mono-silvador', categoria: 'mamiferos', cientifico: 'Sapajus apella', estado: 'LC', fuente: 'animalia.bio',
    nombre: { es: 'Mono Silvador', en: 'Tufted Capuchin' },
    descripcion: {
      es: 'Muy inteligente: usa piedras para abrir frutos y semillas duras. Vive en tropas ruidosas que recorren el bosque.',
      en: 'Highly intelligent: it uses stones to crack hard fruits and seeds. Lives in noisy troops that roam the forest.'
    }
  },
  {
    id: 'mono-leoncito', categoria: 'mamiferos', cientifico: 'Mico melanurus', estado: 'LC', fuente: 'fcbc.org.bo',
    nombre: { es: 'Mono Leoncito', en: 'Black-tailed Marmoset' },
    descripcion: {
      es: 'Pequeño primate de cola negra que se alimenta de frutos, insectos y la savia que extrae de la corteza de los árboles.',
      en: 'A small black-tailed primate that feeds on fruit, insects and sap it draws from tree bark.'
    }
  },
  {
    id: 'mono-nocturno', categoria: 'mamiferos', cientifico: 'Aotus boliviensis', estado: 'LC', fuente: 'es.wikipedia.org',
    nombre: { es: 'Mono Nocturno', en: 'Night Monkey' },
    descripcion: {
      es: 'Uno de los pocos monos activos de noche, con grandes ojos adaptados a la oscuridad. Vive en parejas estables.',
      en: 'One of the few monkeys active at night, with large eyes adapted to darkness. Lives in lifelong pairs.'
    }
  },
  {
    id: 'martucha', categoria: 'mamiferos', cientifico: 'Potos flavus', estado: 'LC', fuente: 'es.wikipedia.org',
    nombre: { es: 'Martucha o Mono Michi', en: 'Kinkajou' },
    descripcion: {
      es: 'Mamífero nocturno de cola prensil, pariente del coatí. Se alimenta de frutos y néctar, y poliniza flores del dosel.',
      en: 'A nocturnal mammal with a prehensile tail, related to the coati. Eats fruit and nectar and pollinates canopy flowers.'
    }
  },
  {
    id: 'coati', categoria: 'mamiferos', cientifico: 'Nasua nasua', estado: 'LC', fuente: 'es.wikipedia.org',
    nombre: { es: 'Tejón o Coatí', en: 'South American Coati' },
    descripcion: {
      es: 'De hocico largo y cola anillada, recorre el suelo y los árboles en grupos buscando insectos y frutos.',
      en: 'With a long snout and ringed tail, it forages in groups on the ground and in trees for insects and fruit.'
    }
  },
  {
    id: 'armadillo-nariz-grande', categoria: 'mamiferos', cientifico: 'Dasypus kappleri', estado: 'LC', fuente: 'gbif.org',
    nombre: { es: 'Armadillo de Nariz Grande', en: 'Greater Long-nosed Armadillo' },
    descripcion: {
      es: 'Armadillo de hábitos nocturnos que excava madrigueras cerca de cursos de agua en el bosque húmedo.',
      en: 'A nocturnal armadillo that digs burrows near streams in the humid forest.'
    }
  },
  {
    id: 'carachupa', categoria: 'mamiferos', cientifico: 'Didelphis marsupialis', estado: 'LC', fuente: 'enciclovida.mx',
    nombre: { es: 'Zarigüeya o Carachupa', en: 'Common Opossum' },
    descripcion: {
      es: 'Marsupial que carga a sus crías en una bolsa. Ayuda a controlar insectos y dispersa semillas.',
      en: 'A marsupial that carries its young in a pouch. Helps control insects and spreads seeds.'
    }
  },

  // ─────────────────────────── AVES ───────────────────────────
  {
    id: 'paraba-escarlata', categoria: 'aves', cientifico: 'Ara macao', estado: 'VU', fuente: 'es.wikipedia.org', destacada: true,
    nombre: { es: 'Paraba Escarlata o Bandera', en: 'Scarlet Macaw' },
    descripcion: {
      es: 'Majestuosa ave de plumaje rojo, amarillo y azul que vuela en parejas monógamas sobre el dosel de la selva del Lago Moa.',
      en: 'A majestic red, yellow and blue bird that flies in lifelong pairs over the Lake Moa canopy.'
    },
    habitat: { es: 'Nidos en troncos huecos de palmeras y árboles maduros.', en: 'Nests in hollow palm trunks and mature trees.' },
    amenaza: { es: 'Tráfico ilegal de fauna silvestre y tala de nidos.', en: 'Illegal wildlife trade and felling of nest trees.' }
  },
  {
    id: 'tucan-garganta-blanca', categoria: 'aves', cientifico: 'Ramphastos tucanus', estado: 'VU', fuente: 'es.wikipedia.org', destacada: true,
    nombre: { es: 'Tucán de Garganta Blanca', en: 'White-throated Toucan' },
    descripcion: {
      es: 'Reconocible por su llamado resonante característico y su gran pico adaptado para alimentarse de frutos selváticos.',
      en: 'Recognisable by its resonant call and huge bill, adapted for eating forest fruit.'
    },
    habitat: { es: 'Dosel de bosque primario y bordes de claros.', en: 'Primary forest canopy and clearing edges.' },
    amenaza: { es: 'Deforestación por chaqueos no controlados.', en: 'Deforestation from uncontrolled burning.' }
  },
  {
    id: 'tucan-pico-acanalado', categoria: 'aves', cientifico: 'Ramphastos vitellinus', estado: 'VU', fuente: 'es.wikipedia.org',
    nombre: { es: 'Tucán de Pico Acanalado', en: 'Channel-billed Toucan' },
    descripcion: {
      es: 'Tucán de pecho amarillo intenso y pico negro. Dispersa las semillas de numerosos árboles del bosque.',
      en: 'A toucan with a bright yellow chest and black bill. Disperses the seeds of many forest trees.'
    }
  },
  {
    id: 'pava-mutun', categoria: 'aves', cientifico: 'Crax fasciolata', estado: 'VU', fuente: 'es.wikipedia.org',
    nombre: { es: 'Pava Mutún', en: 'Bare-faced Curassow' },
    descripcion: {
      es: 'Ave terrestre de gran tamaño con un vistoso copete rizado en la cabeza. Su canto retumba al amanecer en la selva tacana.',
      en: 'A large ground bird with a showy curled crest. Its call booms through the Tacana forest at dawn.'
    },
    habitat: { es: 'Suelo de bosques ribereños poco perturbados.', en: 'Floor of undisturbed riverside forests.' },
    amenaza: { es: 'Caza para consumo y deforestación acelerada.', en: 'Hunting for food and rapid deforestation.' }
  },
  {
    id: 'trompetero', categoria: 'aves', cientifico: 'Psophia crepitans', estado: 'LC', fuente: 'es.wikipedia.org',
    nombre: { es: 'Trompetero Aligrís o Yacamí', en: 'Grey-winged Trumpeter' },
    descripcion: {
      es: 'Ave gregaria y guardiana de la selva que emite sonidos profundos de alerta ante la presencia de serpientes o extraños.',
      en: 'A social “forest guardian” that gives deep alarm calls when snakes or strangers approach.'
    },
    habitat: { es: 'Bosques continuos con abundante hojarasca.', en: 'Continuous forest with deep leaf litter.' },
    amenaza: { es: 'Fragmentación de corredores continuos de selva.', en: 'Fragmentation of continuous forest corridors.' }
  },
  {
    id: 'loro-hablador', categoria: 'aves', cientifico: 'Amazona aestiva', fuente: 'es.wikipedia.org',
    nombre: { es: 'Loro Hablador', en: 'Turquoise-fronted Amazon' },
    descripcion: {
      es: 'Loro de frente turquesa famoso por imitar sonidos. Muy perseguido por el comercio ilegal de mascotas.',
      en: 'A turquoise-fronted parrot famous for mimicking sounds. Heavily targeted by the illegal pet trade.'
    }
  },
  {
    id: 'cotorra', categoria: 'aves', cientifico: 'Aratinga weddellii', estado: 'LC', fuente: 'es.wikipedia.org',
    nombre: { es: 'Cotorra de Cabeza Oscura', en: 'Dusky-headed Parakeet' },
    descripcion: {
      es: 'Pequeño loro verde que vuela en bandadas bulliciosas sobre las orillas del lago y los bosques inundables.',
      en: 'A small green parrot that flies in noisy flocks over the lakeshore and flooded forests.'
    }
  },
  {
    id: 'pava-amazonica', categoria: 'aves', cientifico: 'Penelope jacquacu', estado: 'LC', fuente: 'es.wikipedia.org',
    nombre: { es: 'Pava Amazónica', en: 'Spix’s Guan' },
    descripcion: {
      es: 'Ave grande de color oscuro con papada roja. Se alimenta de frutos y es importante dispersora de semillas.',
      en: 'A large dark bird with a red throat wattle. Feeds on fruit and is an important seed disperser.'
    }
  },
  {
    id: 'pava-campanilla', categoria: 'aves', cientifico: 'Pipile cumanensis', estado: 'LC', fuente: 'es.wikipedia.org',
    nombre: { es: 'Pava Campanilla o Rajadora', en: 'Blue-throated Piping Guan' },
    descripcion: {
      es: 'De plumaje negro con cresta blanca y garganta azul. Su aleteo produce un sonido característico al volar.',
      en: 'Black with a white crest and blue throat. Its wingbeats make a distinctive rattling sound in flight.'
    }
  },
  {
    id: 'perdiz-grande', categoria: 'aves', cientifico: 'Tinamus major', estado: 'NT', fuente: 'ebird.org',
    nombre: { es: 'Perdiz Grande', en: 'Great Tinamou' },
    descripcion: {
      es: 'Ave terrestre discreta cuyo canto melodioso se escucha al anochecer. Pone huevos de un brillante color turquesa.',
      en: 'A shy ground bird whose haunting song is heard at dusk. It lays glossy turquoise eggs.'
    }
  },
  {
    id: 'perdiz-ondulada', categoria: 'aves', cientifico: 'Crypturellus undulatus', estado: 'LC', fuente: 'birdsofbolivia.org',
    nombre: { es: 'Perdiz Ondulada', en: 'Undulated Tinamou' },
    descripcion: {
      es: 'Perdiz de plumaje finamente ondulado, más fácil de oír que de ver en el sotobosque y bosques ribereños.',
      en: 'A finely barred tinamou, more often heard than seen in the understorey and riverside forest.'
    }
  },
  {
    id: 'bataraa', categoria: 'aves', cientifico: 'Thamnophilus aethiops', estado: 'LC', fuente: 'es.wikipedia.org',
    nombre: { es: 'Batará Hombroblanco', en: 'White-shouldered Antshrike' },
    descripcion: {
      es: 'Pequeña ave insectívora del sotobosque; el macho es negro con pequeñas manchas blancas en los hombros.',
      en: 'A small insect-eating bird of the understorey; the male is black with tiny white shoulder spots.'
    }
  },
  {
    id: 'bolio', categoria: 'aves', cientifico: 'Malacoptila semicincta', estado: 'LC', fuente: 'birdsoftheworld.org',
    nombre: { es: 'Bolio Semiacollarado', en: 'Semicollared Puffbird' },
    descripcion: {
      es: 'Ave de aspecto esponjado que espera inmóvil en una rama para cazar insectos al vuelo.',
      en: 'A fluffy-looking bird that waits motionless on a branch to snatch passing insects.'
    }
  },
  {
    id: 'hormiguerito', categoria: 'aves', cientifico: 'Myrmotherula menetriesii', estado: 'LC', fuente: 'es.wikipedia.org',
    nombre: { es: 'Hormiguerito Gris', en: 'Grey Antwren' },
    descripcion: {
      es: 'Diminuta ave gris que se une a bandadas mixtas para buscar insectos entre el follaje.',
      en: 'A tiny grey bird that joins mixed flocks to search for insects in the foliage.'
    }
  },
  {
    id: 'trepador-pardo', categoria: 'aves', cientifico: 'Dendrocincla fuliginosa', estado: 'LC', fuente: 'es.wikipedia.org',
    nombre: { es: 'Trepador Pardo', en: 'Plain-brown Woodcreeper' },
    descripcion: {
      es: 'Trepa por los troncos apoyándose en su cola rígida y sigue a las hormigas guerreras para atrapar insectos.',
      en: 'Climbs tree trunks using its stiff tail and follows army ants to catch fleeing insects.'
    }
  },
  {
    id: 'zopilote', categoria: 'aves', cientifico: 'Coragyps atratus', estado: 'LC', fuente: 'ebird.org',
    nombre: { es: 'Zopilote Negro', en: 'Black Vulture' },
    descripcion: {
      es: 'Carroñero que cumple una función sanitaria esencial al eliminar animales muertos del ecosistema.',
      en: 'A scavenger that plays an essential clean-up role by removing carcasses from the ecosystem.'
    }
  },

  // ─────────────────────────── PECES ───────────────────────────
  {
    id: 'piraiba', categoria: 'peces', cientifico: 'Brachyplatystoma filamentosum', estado: 'EN', fuente: 'es.wikipedia.org', destacada: true,
    nombre: { es: 'Piraíba o Pez Gato Gigante', en: 'Piraíba (Giant Catfish)' },
    descripcion: {
      es: 'El siluriforme más grande de Sudamérica, puede pesar más de 150 kg. Migra miles de kilómetros por los afluentes amazónicos.',
      en: 'South America’s largest catfish, weighing over 150 kg. It migrates thousands of kilometres along Amazon tributaries.'
    },
    habitat: { es: 'Aguas profundas y pozas del Lago Moa y Río Beni.', en: 'Deep waters and pools of Lake Moa and the Beni River.' },
    amenaza: { es: 'Interrupción de rutas migratorias y represas.', en: 'Dams and blocked migration routes.' }
  },
  {
    id: 'surubi', categoria: 'peces', cientifico: 'Pseudoplatystoma corruscans', estado: 'VU', fuente: 'es.wikipedia.org',
    nombre: { es: 'Surubí Pintado', en: 'Spotted Sorubim' },
    descripcion: {
      es: 'Pez de gran valor biológico y alimentario para el pueblo Tacana, caracterizado por su cuerpo plateado con manchas negras.',
      en: 'A fish of great ecological and food value for the Tacana people, with a silvery body and black spots.'
    },
    habitat: { es: 'Cauces profundos y desembocaduras en el Lago Moa.', en: 'Deep channels and river mouths in Lake Moa.' },
    amenaza: { es: 'Sobrepesca comercial y disminución del caudal hídrico.', en: 'Commercial overfishing and reduced river flow.' }
  },
  {
    id: 'pirana', categoria: 'peces', cientifico: 'Pygocentrus nattereri', estado: 'LC', fuente: 'tarija.com.bo',
    nombre: { es: 'Piraña de Vientre Rojo', en: 'Red-bellied Piranha' },
    descripcion: {
      es: 'Especie clave en la limpieza de los ecosistemas acuáticos al alimentarse de peces enfermos y carroña.',
      en: 'A key species that keeps waters healthy by feeding on sick fish and carrion.'
    },
    habitat: { es: 'Zonas sombreadas y orillas con raíces sumergidas.', en: 'Shaded areas and banks with submerged roots.' },
    amenaza: { es: 'Contaminación de aguas por agroquímicos.', en: 'Water pollution from agrochemicals.' }
  },
  {
    id: 'anguila-electrica', categoria: 'peces', cientifico: 'Electrophorus electricus', estado: 'LC', fuente: 'es.wikipedia.org',
    nombre: { es: 'Anguila Eléctrica', en: 'Electric Eel' },
    descripcion: {
      es: 'Capaz de generar descargas bioeléctricas de hasta 600 voltios tanto para cazar como para orientarse en aguas turbias.',
      en: 'Can generate electric discharges of up to 600 volts, both to hunt and to find its way in murky water.'
    },
    habitat: { es: 'Fondos lodosos y aguas remansadas con vegetación.', en: 'Muddy bottoms and still, vegetated waters.' },
    amenaza: { es: 'Sedimentación por erosión de la cuenca.', en: 'Sedimentation caused by watershed erosion.' }
  },
  {
    id: 'tambaqui', categoria: 'peces', cientifico: 'Piaractus brachypomus', fuente: 'uabjb.edu.bo',
    nombre: { es: 'Tambaquí (Pacú)', en: 'Pirapitinga (Red-bellied Pacu)' },
    descripcion: {
      es: 'Pariente vegetariano de la piraña que se alimenta de frutos caídos al agua en temporada de inundación.',
      en: 'A vegetarian relative of the piranha that eats fruit falling into the water during the flood season.'
    }
  },
  {
    id: 'benton', categoria: 'peces', cientifico: 'Hoplias malabaricus', fuente: 'es.wikipedia.org',
    nombre: { es: 'Bentón o Pez Lobo', en: 'Trahira (Wolf Fish)' },
    descripcion: {
      es: 'Depredador emboscador de dientes afilados que habita lagunas y remansos con vegetación.',
      en: 'A sharp-toothed ambush predator found in lagoons and still, vegetated waters.'
    }
  },
  {
    id: 'raya', categoria: 'peces', cientifico: 'Potamotrygonidae', fuente: 'es.wikipedia.org',
    nombre: { es: 'Raya de Agua Dulce', en: 'Freshwater Stingray' },
    descripcion: {
      es: 'Descansa camuflada en el fondo arenoso. Su aguijón es defensivo: conviene arrastrar los pies al caminar en el agua.',
      en: 'Rests camouflaged on sandy bottoms. Its sting is defensive: shuffle your feet when wading.'
    }
  },

  // ───────────────────────── REPTILES ─────────────────────────
  {
    id: 'caiman-negro', categoria: 'reptiles', cientifico: 'Melanosuchus niger', estado: 'VU', fuente: 'latinrootstravel.com', destacada: true,
    nombre: { es: 'Caimán Negro o Yacaré Negro', en: 'Black Caiman' },
    descripcion: {
      es: 'El depredador acuático por excelencia de la cuenca amazónica boliviana, alcanzando hasta 5 metros de longitud. Esencial para la salud piscícola del lago.',
      en: 'The top aquatic predator of the Bolivian Amazon, reaching up to 5 m long. Essential for healthy fish populations.'
    },
    habitat: { es: 'Aguas tranquilas, meandros y lagunas del Lago Moa.', en: 'Calm waters, meanders and lagoons of Lake Moa.' },
    amenaza: { es: 'Cacería histórica por su piel y conflicto con pescadores.', en: 'Historical hunting for its skin and conflict with fishermen.' }
  },
  {
    id: 'peta-rio', categoria: 'reptiles', cientifico: 'Podocnemis unifilis', estado: 'VU', fuente: 'fcbc.org.bo', destacada: true,
    nombre: { es: 'Peta de Agua (Tortuga de Río)', en: 'Yellow-spotted River Turtle' },
    descripcion: {
      es: 'Tortuga acuática emblemática de la Amazonía. Deposita sus huevos en las playas de arena durante la época seca (agosto-septiembre).',
      en: 'An iconic Amazon river turtle. It lays its eggs on sandy beaches in the dry season (August–September).'
    },
    habitat: { es: 'Playas ribereñas del Río Beni y meandros del Lago Moa.', en: 'Beni River beaches and Lake Moa meanders.' },
    amenaza: { es: 'Saqueo intensivo de nidos y huevos de playa.', en: 'Heavy poaching of nests and eggs.' }
  },
  {
    id: 'anaconda-beniana', categoria: 'reptiles', cientifico: 'Eunectes beniensis', estado: 'NT', fuente: 'Don Johnston · facebook.com/CienciaconCiencia20',
    nombre: { es: 'Anaconda Beniana', en: 'Bolivian Anaconda' },
    descripcion: {
      es: 'Especie endémica de la cuenca amazónica del Beni y norte paceño, descrita formalmente en años recientes como especie única.',
      en: 'Endemic to the Beni and northern La Paz Amazon, only recently described as a distinct species.'
    },
    habitat: { es: 'Pantanos poco profundos y vegetación flotante.', en: 'Shallow swamps and floating vegetation.' },
    amenaza: { es: 'Destrucción de humedales por drenaje.', en: 'Wetland destruction by drainage.' }
  },
  {
    id: 'peta-seco', categoria: 'reptiles', cientifico: 'Chelonoidis denticulatus', estado: 'VU', fuente: 'es.wikipedia.org',
    nombre: { es: 'Peta del Seco (Tortuga de Patas Amarillas)', en: 'Yellow-footed Tortoise' },
    descripcion: {
      es: 'Tortuga terrestre del bosque que se alimenta de frutos caídos. Puede vivir varias décadas.',
      en: 'A forest tortoise that feeds on fallen fruit. It can live for several decades.'
    }
  },
  {
    id: 'lagarto-overo', categoria: 'reptiles', cientifico: 'Tupinambis teguixin', estado: 'LC', fuente: 'inaturalist.org',
    nombre: { es: 'Lagarto Overo', en: 'Gold Tegu' },
    descripcion: {
      es: 'Gran lagarto de bandas claras y oscuras que recorre el suelo del bosque buscando huevos, insectos y frutos.',
      en: 'A large banded lizard that roams the forest floor looking for eggs, insects and fruit.'
    }
  },
  {
    id: 'pucarara', categoria: 'reptiles', cientifico: 'Lachesis muta', fuente: 'es.wikipedia.org',
    nombre: { es: 'Pucarara (Cascabel Muda)', en: 'South American Bushmaster' },
    descripcion: {
      es: 'La víbora más larga de América. Es esquiva y nocturna; los guías enseñan a reconocerla y a mantener distancia.',
      en: 'The longest viper in the Americas. Shy and nocturnal; guides teach you how to recognise it and keep your distance.'
    }
  }
];
