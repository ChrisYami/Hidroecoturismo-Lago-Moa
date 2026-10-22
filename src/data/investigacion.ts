export const DATOS_INVESTIGACION = {
  proyecto: 'HidroEcoTurismo Comunitario Científico y de Aventura en el Lago Moa de la TCO Tacana',
  instituciones: [
    { nombre: 'UMSA', detalle: 'Universidad Mayor de San Andrés (Facultad de Ingeniería e Instituto de Ecología)' },
    { nombre: 'ASDI', detalle: 'Agencia Sueca de Cooperación Internacional para el Desarrollo' },
    { nombre: 'CIMTA', detalle: 'Centro de Investigaciones en Medio Ambiente y Recursos Hídricos' },
    { nombre: 'CIPTA', detalle: 'Consejo Indígena del Pueblo Tacana (TCO Takana)' }
  ],
  equipoCientifico: [
    { nombre: 'Lic. Jeaneth Valdez', rol: 'Presidenta CIMTA · Coordinación General' },
    { nombre: 'PhD. Andrés Calizaya Terceros', rol: 'Especialista en Hidrología y Recursos Hídricos', contacto: 'acalizaya@umsa.bo' },
    { nombre: 'Dr. Luis Pacheco Acosta', rol: 'Especialista en Ecología y Biodiversidad' },
    { nombre: 'MSc. José Hidalgo Quezada', rol: 'Especialista en Ecoturismo y Planificación Comunitaria' }
  ],
  geografia: {
    lago: 'Lago Moa',
    departamento: 'La Paz, Bolivia',
    provincia: 'Abel Iturralde',
    municipio: 'San Buenaventura',
    territorio: 'TCO Takana (Territorio Comunitario de Origen)',
    espejoAguaKm2: 16,
    superficieCuencaKm2: 800,
    rangoLugar: '2do Lago más grande del Departamento de La Paz',
    distancias: [
      { tramo: 'Tumupasa al Lago Moa (línea recta)', valor: '30 km' },
      { tramo: 'Ruta fluvial por el Río Beni', valor: '65 km' },
      { tramo: 'Desde la ciudad de La Paz (vía Caranavi - Yucumo)', valor: 'casi 500 km' }
    ]
  },
  amenazasEcologicas: [
    {
      titulo: 'Incendios Forestales y Chaqueos',
      descripcion: 'Las quemas descontroladas consumen anualmente miles de hectáreas de bosque primario y debilitan las fuentes hídricas de la cuenca.'
    },
    {
      titulo: 'Deforestación y Explotación Maderera',
      descripcion: 'La tala ilegal reduce la cobertura vegetal que retiene la humedad del suelo y acelera la sedimentación en el fondo del Lago Moa.'
    },
    {
      titulo: 'Cambio Climático y Sequías Extremas',
      descripcion: 'Las olas de calor prolongadas y la alteración de ciclos de lluvia reducen el volumen de agua de los ríos tributarios que alimentan la laguna.'
    }
  ],
  accionesCientificasUMSA: [
    {
      icono: '📡',
      titulo: 'Estaciones Meteorológicas de Precisión',
      descripcion: 'Monitoreo continuo de precipitación, temperatura ambiental, radiación solar y evaporación en la cuenca.'
    },
    {
      icono: '🧭',
      titulo: 'Batimetría y Perfiles de Profundidad',
      descripcion: 'Levantamiento hidrográfico con ecosondas para determinar la capacidad de almacenamiento y sedimentación del lago.'
    },
    {
      icono: '🧬',
      titulo: 'Inventario Biológico de Especies',
      descripcion: 'Catálogo de más de 20 especies de peces, mamíferos amenazados, avifauna y flora medicinal de la TCO Tacana.'
    },
    {
      icono: '👩‍🌾',
      titulo: 'Empoderamiento de la Mujer Tacana',
      descripcion: 'Involucramiento activo de lideresas indígenas en la gestión de servicios ecoturísticos, artesanía botánica y gastronomía tradicional.'
    }
  ]
};
