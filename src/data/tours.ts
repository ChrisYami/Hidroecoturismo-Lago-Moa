import type { Localized } from '../i18n';
import { GEO, type LatLng } from './lagoMoaGeo';

export type { LatLng };
export type Modo = 'car' | 'walk' | 'boat' | 'stay';

/** Un tramo del recorrido: cómo se viaja, por dónde y qué se hace. */
export interface Tramo {
  dia: Localized;
  modo: Modo;
  ruta: LatLng[];
  texto: Localized;
}

export interface Tour {
  /** Valor que se envía en el formulario de reservas (select #paqueteSelect) */
  id: string;
  nombre: Localized;
  duracion: Localized;
  tipo: Localized;
  resumen: Localized;
  tramos: Tramo[];
}

export interface Lugar { nombre: Localized; pos: LatLng }

const d = (es: string, en: string): Localized => ({ es, en });

/*
 * Calibración: los puntos se midieron sobre el mapa del PDF de paquetes y se convirtieron a
 * latitud/longitud ajustando el contorno de la cuenca del KMZ. El resultado es aproximado.
 * Para precisión total, reemplaza px(...) por coordenadas [lat, lon] tomadas de Google Earth.
 */
const px = (x: number, y: number): LatLng => [-0.00049394 * (y * 1.5) - 13.752246, 0.00041181 * (x * 1.5) - 68.005343];
const pts = (a: number[][]): LatLng[] => a.map(p => px(p[0], p[1]));
const rev = <T>(a: T[]): T[] => a.slice().reverse();

const BASE = GEO.base;
const SUR = GEO.sur;
const COPA = px(738, 478);
const CAC = px(752, 262);
const NORTE = GEO.lago[0].reduce((m, p) => (p[0] > m[0] ? p : m));

const ROAD = pts([[775, 938], [740, 925], [640, 870], [545, 820], [470, 760], [420, 715], [380, 650], [330, 590], [285, 555], [235, 518]]);
const T2P = pts([[235, 518], [285, 555], [345, 508], [420, 490], [495, 487]]);
const P2C: LatLng[] = [px(495, 487), px(540, 455), px(585, 445), BASE];
const RECT: LatLng[] = [BASE, NORTE, ...GEO.rect, CAC];
const LAGO: LatLng[] = GEO.loop;
const SHORE: LatLng[] = [BASE, [(BASE[0] + SUR[0]) / 2, (BASE[1] + SUR[1]) / 2 + 0.004], SUR];
const FOOT: LatLng[] = [COPA, px(715, 492), SUR];
const BN: LatLng[] = [CAC, ...GEO.beniN, COPA];
const BS: LatLng[] = [COPA, ...GEO.beniS];

export const LUGARES: Lugar[] = [
  { nombre: d('Rurrenabaque', 'Rurrenabaque'), pos: px(775, 938) },
  { nombre: d('Tumupasa', 'Tumupasa'), pos: px(235, 518) },
  { nombre: d('1er Puente', '1st Bridge'), pos: px(495, 487) },
  { nombre: d('Campo Base', 'Base Camp'), pos: BASE },
  { nombre: d('Copacabana', 'Copacabana'), pos: COPA },
  { nombre: d('Cachichira', 'Cachichira'), pos: CAC }
];

const TUM = LUGARES[1].pos;
const EXPLORA = d('Exploración del entorno del Lago Moa.', 'Exploring the surroundings of Lake Moa.');
const A_RBQ = d('Retorno a Rurrenabaque.', 'Return to Rurrenabaque.');

export const TOURS: Tour[] = [
  {
    id: 'tour-cocodrilanus-7',
    nombre: d('Cocodrilanus', 'Cocodrilanus'),
    duracion: d('7 días', '7 days'),
    tipo: d('Fluvial y terrestre', 'River and land'),
    resumen: d('Entrada en bote por el río Beni y salida por tierra desde Tumupasa.', 'Enter by boat on the Beni River and leave overland from Tumupasa.'),
    tramos: [
      { dia: d('Día 1', 'Day 1'), modo: 'boat', ruta: rev(BS), texto: d('Ingreso en bote de Rurrenabaque a Copacabana por el río Beni.', 'Boat trip from Rurrenabaque to Copacabana along the Beni River.') },
      { dia: d('Día 2', 'Day 2'), modo: 'walk', ruta: FOOT, texto: d('Caminata de Copacabana hacia el Lago Moa.', 'Hike from Copacabana towards Lake Moa.') },
      { dia: d('Día 2', 'Day 2'), modo: 'boat', ruta: rev(SHORE), texto: d('En bote por el lago hasta el campamento base.', 'By boat across the lake to the base camp.') },
      { dia: d('Días 3 y 4', 'Days 3 and 4'), modo: 'boat', ruta: LAGO, texto: EXPLORA },
      { dia: d('Día 5', 'Day 5'), modo: 'walk', ruta: rev(P2C), texto: d('Caminata del campamento base al 1er Puente.', 'Hike from the base camp to the 1st Bridge.') },
      { dia: d('Día 5', 'Day 5'), modo: 'car', ruta: rev(T2P), texto: d('En vehículo del 1er Puente a Tumupasa.', 'By vehicle from the 1st Bridge to Tumupasa.') },
      { dia: d('Día 6', 'Day 6'), modo: 'stay', ruta: [TUM, TUM], texto: d('Tumupasa y alrededores.', 'Tumupasa and surroundings.') },
      { dia: d('Día 7', 'Day 7'), modo: 'car', ruta: rev(ROAD), texto: A_RBQ }
    ]
  },
  {
    id: 'tour-anaconda-8',
    nombre: d('Anaconda', 'Anaconda'),
    duracion: d('8 días', '8 days'),
    tipo: d('Fluvial y terrestre', 'River and land'),
    resumen: d('Entrada por el Beni hasta Cachichira, ingreso al lago por el río Rectangular y salida por tierra.', 'Up the Beni to Cachichira, into the lake by the Rectangular River and out overland.'),
    tramos: [
      { dia: d('Día 1', 'Day 1'), modo: 'boat', ruta: rev(BS), texto: d('Vía fluvial hasta Copacabana.', 'River journey to Copacabana.') },
      { dia: d('Día 2', 'Day 2'), modo: 'boat', ruta: rev(BN), texto: d('Medio día en Copacabana y navegación hacia Cachichira.', 'Half a day in Copacabana, then by boat towards Cachichira.') },
      { dia: d('Día 3', 'Day 3'), modo: 'boat', ruta: rev(RECT), texto: d('Ingreso al Lago Moa por el río Rectangular hasta el campamento base.', 'Into Lake Moa along the Rectangular River to the base camp.') },
      { dia: d('Días 4 y 5', 'Days 4 and 5'), modo: 'boat', ruta: LAGO, texto: EXPLORA },
      { dia: d('Día 6', 'Day 6'), modo: 'walk', ruta: rev(P2C), texto: d('Salida a pie hasta el 1er Puente.', 'On foot to the 1st Bridge.') },
      { dia: d('Día 6', 'Day 6'), modo: 'car', ruta: rev(T2P), texto: d('En vehículo hasta Tumupasa.', 'By vehicle to Tumupasa.') },
      { dia: d('Día 7', 'Day 7'), modo: 'stay', ruta: [TUM, TUM], texto: d('Entorno de Tumupasa.', 'Around Tumupasa.') },
      { dia: d('Día 8', 'Day 8'), modo: 'car', ruta: rev(ROAD), texto: A_RBQ }
    ]
  },
  {
    id: 'tour-cocodrilanus-6',
    nombre: d('Cocodrilanus', 'Cocodrilanus'),
    duracion: d('6 días', '6 days'),
    tipo: d('Terrestre y fluvial', 'Land and river'),
    resumen: d('Entrada por tierra hasta Tumupasa, caminata al lago y retorno en bote por el Beni.', 'Overland to Tumupasa, a hike to the lake and a boat ride home on the Beni.'),
    tramos: [
      { dia: d('Día 1', 'Day 1'), modo: 'car', ruta: ROAD, texto: d('Ingreso terrestre de Rurrenabaque a Tumupasa.', 'Overland from Rurrenabaque to Tumupasa.') },
      { dia: d('Día 2', 'Day 2'), modo: 'car', ruta: T2P, texto: d('En vehículo hasta el 1er Puente.', 'By vehicle to the 1st Bridge.') },
      { dia: d('Día 2', 'Day 2'), modo: 'walk', ruta: P2C, texto: d('A pie hasta el campo base.', 'On foot to the base camp.') },
      { dia: d('Días 3 y 4', 'Days 3 and 4'), modo: 'boat', ruta: LAGO, texto: EXPLORA },
      { dia: d('Día 5', 'Day 5'), modo: 'boat', ruta: SHORE, texto: d('Navegación al sur del lago.', 'By boat to the south of the lake.') },
      { dia: d('Día 5', 'Day 5'), modo: 'walk', ruta: rev(FOOT), texto: d('A pie hasta Copacabana.', 'On foot to Copacabana.') },
      { dia: d('Día 6', 'Day 6'), modo: 'boat', ruta: BS, texto: d('Navegación de retorno a Rurrenabaque (todo el día).', 'Boat trip back to Rurrenabaque (all day).') }
    ]
  },
  {
    id: 'tour-anaconda-7',
    nombre: d('Anaconda', 'Anaconda'),
    duracion: d('7 días', '7 days'),
    tipo: d('Terrestre y fluvial', 'Land and river'),
    resumen: d('Entrada por tierra, río Rectangular hasta Cachichira y retorno por el Beni.', 'Overland in, the Rectangular River to Cachichira and home along the Beni.'),
    tramos: [
      { dia: d('Día 1', 'Day 1'), modo: 'car', ruta: ROAD, texto: d('Ingreso terrestre de Rurrenabaque a Tumupasa.', 'Overland from Rurrenabaque to Tumupasa.') },
      { dia: d('Día 2', 'Day 2'), modo: 'car', ruta: T2P, texto: d('En vehículo hasta el 1er Puente.', 'By vehicle to the 1st Bridge.') },
      { dia: d('Día 2', 'Day 2'), modo: 'walk', ruta: P2C, texto: d('A pie hasta el campo base.', 'On foot to the base camp.') },
      { dia: d('Días 3 y 4', 'Days 3 and 4'), modo: 'boat', ruta: LAGO, texto: EXPLORA },
      { dia: d('Día 5', 'Day 5'), modo: 'boat', ruta: RECT, texto: d('Navegación por el río Rectangular hasta Cachichira.', 'By boat along the Rectangular River to Cachichira.') },
      { dia: d('Día 6', 'Day 6'), modo: 'boat', ruta: BN, texto: d('Navegación hasta Copacabana.', 'By boat to Copacabana.') },
      { dia: d('Día 7', 'Day 7'), modo: 'boat', ruta: BS, texto: d('Retorno navegando por el río Beni a Rurrenabaque.', 'Back to Rurrenabaque by boat along the Beni River.') }
    ]
  }
];
