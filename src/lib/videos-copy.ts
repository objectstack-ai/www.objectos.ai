import { s2t } from './zhconvert';
import type { Locale } from './i18n';

/** The words of the videos and course pages. */
export interface VideosCopy {
  /** Page title and heading; the category or film name precedes it elsewhere. */
  title: string;
  heading: string;
  lead: string;
  all: string;
  categories: string;
  /** The section of topic pages, and how many films one holds. */
  topics: string;
  films: (n: number) => string;
  courses: string;
  course: string;
  lessons: (n: number) => string;
  /** On the large card: the button to the film. */
  watch: string;
  startCourse: string;
  soon: string;
  aiVoice: string;
  /** Shown when the film speaks another language than the page. */
  voiceIn: Record<'en' | 'zh-Hans', string>;
  previous: string;
  next: string;
  more: string;
  breadcrumb: string;
  tryTitle: string;
  tryAction: string;
  channel: string;
}

const zhHans: VideosCopy = {
  title: '产品视频',
  heading: '看 ObjectOS 怎么干活',
  lead: '画面都录自真实运行的产品，片中的客户和数据均为虚构。',
  all: '全部',
  categories: '视频分类',
  topics: '专题',
  films: (n) => `${n} 支片子`,
  courses: '系列课程',
  course: '课程',
  lessons: (n) => `${n} 节`,
  watch: '播放视频',
  startCourse: '开始学习',
  soon: '即将上线',
  aiVoice: '配音由 AI 合成',
  voiceIn: { en: '英语配音', 'zh-Hans': '中文配音' },
  previous: '上一节',
  next: '下一节',
  more: '同类视频',
  breadcrumb: '当前位置',
  tryTitle: '自己动手试一遍',
  tryAction: '开始使用',
  channel: 'YouTube 上的更多视频',
};

const convert = (copy: VideosCopy): VideosCopy => ({
  ...(Object.fromEntries(Object.entries(copy).map(([key, value]) => [key, typeof value === 'string' ? s2t(value) : value])) as unknown as VideosCopy),
  lessons: (n) => s2t(copy.lessons(n)),
  films: (n) => s2t(copy.films(n)),
  voiceIn: { en: s2t(copy.voiceIn.en), 'zh-Hans': s2t(copy.voiceIn['zh-Hans']) },
});

export const videosCopy: Record<Locale, VideosCopy> = {
  en: {
    title: 'Videos',
    heading: 'See ObjectOS at work',
    lead: 'Every screen is recorded in the running product. The customers and figures are made up.',
    all: 'All',
    categories: 'Video categories',
    topics: 'Topics',
    films: (n) => `${n} ${n === 1 ? 'video' : 'videos'}`,
    courses: 'Courses',
    course: 'Course',
    lessons: (n) => (n === 1 ? '1 lesson' : `${n} lessons`),
    watch: 'Watch the video',
    startCourse: 'Start the course',
    soon: 'Coming soon',
    aiVoice: 'AI-generated voice',
    voiceIn: { en: 'In English', 'zh-Hans': 'In Chinese' },
    previous: 'Previous',
    next: 'Next',
    more: 'More like this',
    breadcrumb: 'Breadcrumb',
    tryTitle: 'Try it yourself',
    tryAction: 'Get started',
    channel: 'More on YouTube',
  },
  'zh-Hans': zhHans,
  'zh-Hant': convert(zhHans),
  ja: {
    title: '動画',
    heading: 'ObjectOS の動きを見る',
    lead: '画面はすべて実際に動いている製品を録画したものです。登場する顧客とデータは架空のものです。',
    all: 'すべて',
    categories: '動画のカテゴリー',
    topics: '特集',
    films: (n) => `動画 ${n} 本`,
    courses: 'コース',
    course: 'コース',
    lessons: (n) => `全 ${n} 回`,
    watch: '動画を再生',
    startCourse: 'コースを始める',
    soon: '近日公開',
    aiVoice: 'AI による合成音声',
    voiceIn: { en: '英語音声', 'zh-Hans': '中国語音声' },
    previous: '前へ',
    next: '次へ',
    more: '関連動画',
    breadcrumb: '現在の位置',
    tryTitle: '実際に試す',
    tryAction: '使ってみる',
    channel: 'YouTube でさらに見る',
  },
  de: {
    title: 'Videos',
    heading: 'ObjectOS bei der Arbeit',
    lead: 'Alle Bilder stammen aus dem laufenden Produkt. Kunden und Zahlen sind erfunden.',
    all: 'Alle',
    categories: 'Videokategorien',
    topics: 'Themen',
    films: (n) => `${n} ${n === 1 ? 'Video' : 'Videos'}`,
    courses: 'Kurse',
    course: 'Kurs',
    lessons: (n) => (n === 1 ? '1 Lektion' : `${n} Lektionen`),
    watch: 'Video ansehen',
    startCourse: 'Kurs starten',
    soon: 'Demnächst',
    aiVoice: 'KI-generierte Stimme',
    voiceIn: { en: 'Auf Englisch', 'zh-Hans': 'Auf Chinesisch' },
    previous: 'Zurück',
    next: 'Weiter',
    more: 'Ähnliche Videos',
    breadcrumb: 'Navigationspfad',
    tryTitle: 'Selbst ausprobieren',
    tryAction: 'Loslegen',
    channel: 'Mehr auf YouTube',
  },
  es: {
    title: 'Vídeos',
    heading: 'ObjectOS en acción',
    lead: 'Todas las pantallas se grabaron con el producto en funcionamiento. Los clientes y las cifras son ficticios.',
    all: 'Todos',
    categories: 'Categorías de vídeos',
    topics: 'Temas',
    films: (n) => `${n} ${n === 1 ? 'vídeo' : 'vídeos'}`,
    courses: 'Cursos',
    course: 'Curso',
    lessons: (n) => (n === 1 ? '1 lección' : `${n} lecciones`),
    watch: 'Ver el vídeo',
    startCourse: 'Empezar el curso',
    soon: 'Próximamente',
    aiVoice: 'Voz generada con IA',
    voiceIn: { en: 'En inglés', 'zh-Hans': 'En chino' },
    previous: 'Anterior',
    next: 'Siguiente',
    more: 'Vídeos relacionados',
    breadcrumb: 'Ruta de navegación',
    tryTitle: 'Pruébelo usted mismo',
    tryAction: 'Empezar',
    channel: 'Más en YouTube',
  },
  fr: {
    title: 'Vidéos',
    heading: 'ObjectOS à l’œuvre',
    lead: 'Tous les écrans sont enregistrés dans le produit en fonctionnement. Les clients et les chiffres sont fictifs.',
    all: 'Toutes',
    categories: 'Catégories de vidéos',
    topics: 'Dossiers',
    films: (n) => `${n} ${n > 1 ? 'vidéos' : 'vidéo'}`,
    courses: 'Cours',
    course: 'Cours',
    lessons: (n) => (n === 1 ? '1 leçon' : `${n} leçons`),
    watch: 'Regarder la vidéo',
    startCourse: 'Commencer le cours',
    soon: 'Bientôt disponible',
    aiVoice: 'Voix générée par IA',
    voiceIn: { en: 'En anglais', 'zh-Hans': 'En chinois' },
    previous: 'Précédent',
    next: 'Suivant',
    more: 'Vidéos similaires',
    breadcrumb: 'Fil d’Ariane',
    tryTitle: 'Essayez par vous-même',
    tryAction: 'Commencer',
    channel: 'Plus de vidéos sur YouTube',
  },
  ko: {
    title: '동영상',
    heading: 'ObjectOS가 일하는 모습',
    lead: '모든 화면은 실제로 실행 중인 제품을 녹화한 것입니다. 고객과 수치는 가상입니다.',
    all: '전체',
    categories: '동영상 분류',
    topics: '주제별',
    films: (n) => `동영상 ${n}개`,
    courses: '강좌',
    course: '강좌',
    lessons: (n) => `${n}강`,
    watch: '동영상 재생',
    startCourse: '강좌 시작',
    soon: '공개 예정',
    aiVoice: 'AI 합성 음성',
    voiceIn: { en: '영어 음성', 'zh-Hans': '중국어 음성' },
    previous: '이전',
    next: '다음',
    more: '비슷한 동영상',
    breadcrumb: '현재 위치',
    tryTitle: '직접 해 보기',
    tryAction: '시작하기',
    channel: 'YouTube에서 더 보기',
  },
};
