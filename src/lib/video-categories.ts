/**
 * The film categories, in the order the videos pages list them: one per kind
 * of viewer. A film names its category in its frontmatter and nowhere else;
 * neither its page nor its file has it in the address, so a film can change
 * category without a link breaking. `color` is the ground of the cover, dark
 * enough for white text.
 *
 * Data only, no imports: Node loads this file as it is (scripts/videos.mjs).
 */
export const VIDEO_CATEGORIES = [
  {
    id: 'overview',
    color: '#4a2f8f',
    label: { en: 'Overview', 'zh-Hans': '认识 ObjectOS', ja: '概要', de: 'Überblick', es: 'Visión general', fr: 'Présentation', ko: '소개' },
    lead: {
      en: 'What ObjectOS is, in a minute or two.',
      'zh-Hans': '一两分钟，看懂 ObjectOS 是什么。',
      ja: 'ObjectOS とは何かを 1、2 分で。',
      de: 'Was ObjectOS ist, in ein bis zwei Minuten.',
      es: 'Qué es ObjectOS, en uno o dos minutos.',
      fr: 'Ce qu’est ObjectOS, en une ou deux minutes.',
      ko: 'ObjectOS가 무엇인지 1~2분 만에 알아봅니다.',
    },
  },
  {
    id: 'business',
    color: '#0b5a43',
    label: { en: 'Everyday work', 'zh-Hans': '业务场景', ja: '日々の業務', de: 'Arbeitsalltag', es: 'Trabajo diario', fr: 'Au quotidien', ko: '일상 업무' },
    lead: {
      en: 'One everyday problem per film, from sales to service and expenses.',
      'zh-Hans': '每支讲一件日常业务里的事，从销售到服务、报销。',
      ja: '営業からサービス、経費まで、1 本で 1 つの業務課題を取り上げます。',
      de: 'Ein Alltagsproblem je Film, vom Vertrieb über den Service bis zu den Spesen.',
      es: 'Un problema cotidiano por vídeo: ventas, servicio, gastos.',
      fr: 'Un problème du quotidien par vidéo, des ventes au service et aux notes de frais.',
      ko: '영업부터 서비스, 경비까지 영상마다 한 가지 업무 문제를 다룹니다.',
    },
  },
  {
    id: 'ai',
    color: '#6d2a78',
    label: { en: 'AI', 'zh-Hans': 'AI', ja: 'AI', de: 'KI', es: 'IA', fr: 'IA', ko: 'AI' },
    lead: {
      en: 'Ask your data, and let AI work within your permissions.',
      'zh-Hans': '直接问数据，让 AI 按你的权限干活。',
      ja: 'データに質問し、権限の範囲で AI に仕事を任せます。',
      de: 'Daten befragen und KI innerhalb Ihrer Berechtigungen arbeiten lassen.',
      es: 'Pregunte a sus datos y deje que la IA trabaje dentro de sus permisos.',
      fr: 'Interrogez vos données et laissez l’IA travailler dans le cadre de vos droits.',
      ko: '데이터에 질문하고, AI가 권한 안에서 일하게 합니다.',
    },
  },
  {
    id: 'build',
    color: '#1b558f',
    label: { en: 'Building', 'zh-Hans': '后台开发', ja: '開発', de: 'Entwicklung', es: 'Desarrollo', fr: 'Développement', ko: '개발' },
    lead: {
      en: 'Data, screens, flows, permissions and APIs: how a system is built.',
      'zh-Hans': '建表、画流程、配权限、开放接口，看一套系统怎么搭出来。',
      ja: 'データ、画面、フロー、権限、API。システムの作り方を見せます。',
      de: 'Daten, Oberflächen, Abläufe, Rechte und APIs: wie ein System entsteht.',
      es: 'Datos, pantallas, flujos, permisos y API: cómo se construye un sistema.',
      fr: 'Données, écrans, flux, droits et API : comment se construit un système.',
      ko: '데이터, 화면, 플로, 권한, API까지 시스템을 만드는 과정을 보여 줍니다.',
    },
  },
  {
    id: 'enterprise',
    color: '#27332d',
    label: { en: 'Enterprise', 'zh-Hans': '企业部署', ja: 'エンタープライズ', de: 'Enterprise', es: 'Empresa', fr: 'Entreprise', ko: '엔터프라이즈' },
    lead: {
      en: 'Your own servers, your own model, and an audit trail.',
      'zh-Hans': '装在自己的服务器上，模型自己选，操作有记录。',
      ja: '自社サーバー、自社で選んだモデル、そして監査ログ。',
      de: 'Eigene Server, eigenes Modell und ein Prüfprotokoll.',
      es: 'Sus propios servidores, su propio modelo y un registro de auditoría.',
      fr: 'Vos serveurs, votre modèle et une piste d’audit.',
      ko: '자체 서버와 직접 고른 모델, 그리고 감사 기록.',
    },
  },
  {
    id: 'stories',
    color: '#8a3f27',
    label: { en: 'Business stories', 'zh-Hans': '业务故事', ja: '業務ストーリー', de: 'Geschichten aus der Praxis', es: 'Historias de negocio', fr: 'Récits métier', ko: '업무 이야기' },
    lead: {
      en: 'One deal from start to finish.',
      'zh-Hans': '跟着一笔生意，从头走到尾。',
      ja: '1 つの取引を最初から最後まで追います。',
      de: 'Ein Geschäft von Anfang bis Ende.',
      es: 'Una operación de principio a fin.',
      fr: 'Une affaire, du début à la fin.',
      ko: '거래 하나를 처음부터 끝까지 따라갑니다.',
    },
  },
] as const;
