import coreM1 from './assets/core-m1.jpg'
import formX2 from './assets/form-x2.jpg'
import filamentos from './assets/filamentos.jpg'
import hero from './assets/hero.jpg'
import academia from './assets/academia.jpg'
import proyectos from './assets/proyectos.jpg'
import abstract from './assets/abstract.jpg'

export const images = { hero, academia, proyectos, abstract, filamentos }

export const formatCOP = (n) =>
  '$ ' + new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(n)

export const categories = ['Impresoras 3D', 'Filamentos', 'Accesorios']

export const products = [
  {
    id: 'core-m1', slug: 'nin-core-m1', category: 'Impresoras 3D', name: 'NIN Core M1',
    tagline: 'Para comenzar y crecer', price: 2490000, rating: 4.8, level: 'Entrada',
    volume: '180 × 180 × 180 mm', materials: 'PLA · PETG', calibration: 'Nivel manual asistido',
    stock: true, image: coreM1, course: 'primeros-pasos',
    description: 'La forma más simple de empezar: ensamblaje guiado, perfiles listos y soporte local.',
  },
  {
    id: 'form-x2', slug: 'nin-form-x2', category: 'Impresoras 3D', name: 'NIN Form X2',
    tagline: 'Precisión cerrada para prototipos, estudio y producción corta.', price: 4890000,
    rating: 4.9, level: 'Pro', volume: '220 × 220 × 250 mm', materials: 'PLA · PETG · TPU',
    calibration: 'Nivel automático', stock: true, image: formX2, course: 'primeros-pasos',
    description: 'Cámara cerrada, nivelación automática y resultados consistentes desde la primera capa.',
  },
  {
    id: 'mini-lab', slug: 'nin-mini-lab', category: 'Impresoras 3D', name: 'NIN Mini Lab',
    tagline: 'Pensada para aulas y talleres', price: 3290000, rating: 4.7, level: 'Aula',
    volume: '200 × 200 × 200 mm', materials: 'PLA · PETG', calibration: 'Nivel automático',
    stock: false, image: coreM1, course: 'diseno-para-imprimir',
    description: 'Robusta, segura y fácil de administrar para grupos de estudiantes.',
  },
  {
    id: 'pla-pro', slug: 'pla-pro-1kg', category: 'Filamentos', name: 'PLA Pro / 1 kg',
    tagline: '6 colores disponibles', price: 89900, rating: 4.8, level: 'Entrada',
    volume: '—', materials: 'PLA', calibration: '—', stock: true, image: filamentos,
    course: 'primeros-pasos',
    description: 'Diámetro constante 1.75 mm, bajo warping y acabado mate uniforme.',
  },
  {
    id: 'petg-tech', slug: 'petg-tech-1kg', category: 'Filamentos', name: 'PETG Tech / 1 kg',
    tagline: 'Resistente y duradero', price: 99900, rating: 4.6, level: 'Pro', volume: '—',
    materials: 'PETG', calibration: '—', stock: true, image: filamentos, course: 'calidad-y-solucion',
    description: 'Para piezas funcionales que soportan golpes, humedad y temperatura.',
  },
  {
    id: 'kit-herramientas', slug: 'kit-herramientas', category: 'Accesorios', name: 'Kit de herramientas',
    tagline: 'Acabado y mantenimiento', price: 129900, rating: 4.7, level: 'Entrada', volume: '—',
    materials: '—', calibration: '—', stock: true, image: proyectos, course: 'calidad-y-solucion',
    description: 'Espátulas, cortadores, pinzas y limpiadores de boquilla en un solo estuche.',
  },
]

export const courses = [
  {
    id: 'primeros-pasos', n: '01', title: 'Primeros pasos',
    headline: 'Tu primera impresión, sin ensayo a ciegas.',
    desc: 'Conoce la impresora, los materiales y consigue tu primera pieza.',
    modules: 6, projects: 4, progress: 32, image: academia,
    lessons: [
      { t: 'Conoce tu impresora', p: 100 },
      { t: 'Materiales y seguridad', p: 70 },
      { t: 'Primera capa', p: 0, current: true },
      { t: 'Tu primer proyecto', p: 0 },
    ],
    current: { module: 2, lesson: 3, title: 'Calibración y primera capa' },
  },
  {
    id: 'diseno-para-imprimir', n: '02', title: 'Diseño para imprimir',
    headline: 'Crea modelos listos para fabricar.',
    desc: 'Crea modelos y prepara archivos listos para fabricar.',
    modules: 8, projects: 5, progress: 0, image: academia,
    lessons: [
      { t: 'Modelado base', p: 0, current: true }, { t: 'Tolerancias', p: 0 },
      { t: 'Soportes y orientación', p: 0 }, { t: 'Laminado (slicing)', p: 0 },
    ],
    current: { module: 1, lesson: 1, title: 'Modelado base' },
  },
  {
    id: 'calidad-y-solucion', n: '03', title: 'Calidad y solución',
    headline: 'Mejora resultados y resuelve problemas con método.',
    desc: 'Mejora resultados y resuelve problemas con método.',
    modules: 7, projects: 3, progress: 0, image: academia,
    lessons: [
      { t: 'Diagnóstico visual', p: 0, current: true }, { t: 'Temperatura y flujo', p: 0 },
      { t: 'Retracciones', p: 0 }, { t: 'Postproceso', p: 0 },
    ],
    current: { module: 1, lesson: 1, title: 'Diagnóstico visual' },
  },
]

export const resources = [
  { n: '01', title: 'Guías', desc: 'Preparación y materiales' },
  { n: '02', title: 'Tutoriales', desc: 'Paso a paso en video' },
  { n: '03', title: 'Preguntas frecuentes', desc: 'Respuestas rápidas' },
  { n: '04', title: 'Consejos de impresión', desc: 'Calidad y diagnóstico' },
]
