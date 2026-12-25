import type { Locale } from '../lib/i18n';
import type { ScenarioReadiness } from './types';
import { s2t } from '../lib/zhconvert';

interface MarketingPageUi {
  loopLabel: string;
  /** What the drawing in the page head shows. */
  heroAlt: string;
  loop: {
    writer: { eyebrow: string; title: string; body: string };
    reviewer: { eyebrow: string; title: string; body: string };
    runtime: { eyebrow: string; title: string; body: string };
  };
  decisionEyebrow: string;
  decisionTitle: string;
  checklistEyebrow: string;
  faqEyebrow: string;
  faqTitle: string;
  /** The button to /contact/ on a capability page. */
  demo: string;
  nextEyebrow: string;
  nextTitle: string;
  /** Scenario cards (/use-cases/): the three row labels and the link labels. */
  scenario: {
    today: string;
    withAi: string;
    approves: string;
    readPost: string;
    template: string;
    guide: string;
    /** The readiness tag on each card and the legend's lead-in (#370). */
    readinessLegend: string;
    readiness: Record<ScenarioReadiness, string>;
  };
}

const EN_UI: MarketingPageUi = {
  loopLabel: 'ObjectOS review loop',
  heroAlt: 'ObjectOS connects business data, applications and AI agents',
  loop: {
    writer: {
      eyebrow: 'AI',
      title: 'Writes metadata',
      body: 'Objects, permissions, workflows, tools',
    },
    reviewer: {
      eyebrow: 'Human',
      title: 'Reviews diff',
      body: 'Business authority, data access, approvals',
    },
    runtime: {
      eyebrow: 'Runtime',
      title: 'Enforces policy',
      body: 'UI, APIs, audit, MCP, actions',
    },
  },
  decisionEyebrow: 'Decision surface',
  decisionTitle: 'What changes, who reviews it, what runs',
  checklistEyebrow: 'Review checklist',
  faqEyebrow: 'FAQ',
  faqTitle: 'Frequently asked questions',
  demo: 'Book a demo',
  nextEyebrow: 'Next pages',
  nextTitle: 'Keep building the evaluation packet.',
  scenario: {
    today: 'Today',
    withAi: 'With AI',
    approves: 'A person approves',
    readPost: 'Read the scenario',
    template: 'Template',
    guide: 'Guide',
    readinessLegend: 'What each scenario needs before it runs:',
    readiness: {
      today: 'Works on the platform today',
      integration: 'Needs a connection to a system you run',
      rule: 'Needs the business rule written down first',
    },
  },
};

const ZH_HANS_UI: MarketingPageUi = {
  loopLabel: 'ObjectOS 审阅闭环',
  heroAlt: 'ObjectOS 连接业务数据、应用与 AI Agent 的示意图',
  loop: {
    writer: {
      eyebrow: 'AI',
      title: '编写元数据',
      body: '对象、权限、流程、工具',
    },
    reviewer: {
      eyebrow: '人',
      title: '审阅 diff',
      body: '业务权限、数据访问、审批',
    },
    runtime: {
      eyebrow: '运行时',
      title: '执行策略',
      body: 'UI、API、审计、MCP、动作',
    },
  },
  decisionEyebrow: '决策面',
  decisionTitle: '改什么、谁来审、跑什么',
  checklistEyebrow: '评审清单',
  faqEyebrow: 'FAQ',
  faqTitle: '常见问题',
  demo: '预约演示',
  nextEyebrow: '下一步',
  nextTitle: '继续完善你的评估材料。',
  scenario: {
    today: '现在',
    withAi: '有了 AI',
    approves: '由人确认',
    readPost: '阅读完整场景',
    template: '模板',
    guide: '专题',
    readinessLegend: '每个场景跑起来之前需要什么：',
    readiness: {
      today: '平台即可',
      integration: '需要接现有系统',
      rule: '需要先写清制度',
    },
  },
};

const JA_UI: MarketingPageUi = {
  loopLabel: 'ObjectOS のレビューの流れ',
  heroAlt: 'ビジネスデータ、アプリ、AI エージェントをつなぐ ObjectOS のイメージ図',
  loop: {
    writer: {
      eyebrow: 'AI',
      title: 'メタデータを書く',
      body: 'オブジェクト、権限、フロー、ツール',
    },
    reviewer: {
      eyebrow: '人',
      title: '差分を確認する',
      body: '業務上の権限、データへのアクセス、承認',
    },
    runtime: {
      eyebrow: 'ランタイム',
      title: 'ルールを適用する',
      body: '画面、API、監査、MCP、アクション',
    },
  },
  decisionEyebrow: '判断のポイント',
  decisionTitle: '何が変わり、誰が確認し、何が動くか',
  checklistEyebrow: '確認リスト',
  faqEyebrow: 'FAQ',
  faqTitle: 'よくある質問',
  demo: 'デモを予約',
  nextEyebrow: '次に読むページ',
  nextTitle: '検討に必要な材料をそろえる',
  scenario: {
    today: '現在',
    withAi: 'AI があると',
    approves: '人が承認すること',
    readPost: 'シナリオを読む',
    template: 'テンプレート',
    guide: 'ガイド',
    readinessLegend: '各シナリオを動かす前に必要なもの：',
    readiness: {
      today: 'いまのプラットフォームで動く',
      integration: '自社システムとの接続が必要',
      rule: '先に業務ルールの明文化が必要',
    },
  },
};

const DE_UI: MarketingPageUi = {
  loopLabel: 'Der Prüfkreislauf von ObjectOS',
  heroAlt: 'Illustration: ObjectOS verbindet Geschäftsdaten, Anwendungen und KI-Agenten',
  loop: {
    writer: {
      eyebrow: 'KI',
      title: 'Schreibt Metadaten',
      body: 'Objekte, Berechtigungen, Flows, Tools',
    },
    reviewer: {
      eyebrow: 'Mensch',
      title: 'Prüft den Diff',
      body: 'Fachliche Zuständigkeit, Datenzugriff, Freigaben',
    },
    runtime: {
      eyebrow: 'Runtime',
      title: 'Setzt Regeln durch',
      body: 'Oberfläche, APIs, Audit, MCP, Aktionen',
    },
  },
  decisionEyebrow: 'Entscheidungen',
  decisionTitle: 'Was sich ändert, wer es prüft, was läuft',
  checklistEyebrow: 'Checkliste',
  faqEyebrow: 'FAQ',
  faqTitle: 'Häufige Fragen',
  demo: 'Demo buchen',
  nextEyebrow: 'Weiterlesen',
  nextTitle: 'Vervollständigen Sie Ihre Bewertungsunterlagen.',
  scenario: {
    today: 'Heute',
    withAi: 'Mit KI',
    approves: 'Ein Mensch gibt frei',
    readPost: 'Szenario lesen',
    template: 'Vorlage',
    guide: 'Leitfaden',
    readinessLegend: 'Was jedes Szenario braucht, bevor es läuft:',
    readiness: {
      today: 'Läuft heute auf der Plattform',
      integration: 'Braucht eine Anbindung an Ihr bestehendes System',
      rule: 'Die Geschäftsregel muss zuerst aufgeschrieben werden',
    },
  },
};

const ES_UI: MarketingPageUi = {
  loopLabel: 'Ciclo de revisión de ObjectOS',
  heroAlt: 'Ilustración: ObjectOS conecta datos de negocio, aplicaciones y agentes de IA',
  loop: {
    writer: {
      eyebrow: 'IA',
      title: 'Escribe metadatos',
      body: 'Objetos, permisos, flujos, herramientas',
    },
    reviewer: {
      eyebrow: 'Persona',
      title: 'Revisa el diff',
      body: 'Autoridad de negocio, acceso a datos, aprobaciones',
    },
    runtime: {
      eyebrow: 'Runtime',
      title: 'Aplica las reglas',
      body: 'Interfaz, API, auditoría, MCP, acciones',
    },
  },
  decisionEyebrow: 'Puntos de decisión',
  decisionTitle: 'Qué cambia, quién lo revisa y qué se ejecuta',
  checklistEyebrow: 'Lista de comprobación',
  faqEyebrow: 'Dudas',
  faqTitle: 'Preguntas frecuentes',
  demo: 'Reservar demo',
  nextEyebrow: 'Sigue leyendo',
  nextTitle: 'Completa tu material de evaluación.',
  scenario: {
    today: 'Hoy',
    withAi: 'Con IA',
    approves: 'Una persona aprueba',
    readPost: 'Leer el caso',
    template: 'Plantilla',
    guide: 'Guía',
    readinessLegend: 'Qué necesita cada caso antes de funcionar:',
    readiness: {
      today: 'Funciona hoy en la plataforma',
      integration: 'Necesita conexión con un sistema que ya usas',
      rule: 'Necesita escribir antes la regla de negocio',
    },
  },
};

const FR_UI: MarketingPageUi = {
  loopLabel: 'Boucle de relecture ObjectOS',
  heroAlt: 'Illustration : ObjectOS relie données métier, applications et agents d’IA',
  loop: {
    writer: {
      eyebrow: 'IA',
      title: 'Écrit les métadonnées',
      body: 'Objets, droits, flux, outils',
    },
    reviewer: {
      eyebrow: 'Humain',
      title: 'Relit le diff',
      body: 'Autorité métier, accès aux données, validations',
    },
    runtime: {
      eyebrow: 'Runtime',
      title: 'Applique les règles',
      body: 'Interface, API, audit, MCP, actions',
    },
  },
  decisionEyebrow: 'Points de décision',
  decisionTitle: 'Ce qui change, qui le relit, ce qui s’exécute',
  checklistEyebrow: 'Points à vérifier',
  faqEyebrow: 'FAQ',
  faqTitle: 'Questions fréquentes',
  demo: 'Réserver une démo',
  nextEyebrow: 'À lire ensuite',
  nextTitle: 'Complétez votre dossier d’évaluation.',
  scenario: {
    today: 'Aujourd’hui',
    withAi: 'Avec l’IA',
    approves: 'Une personne valide',
    readPost: 'Lire le scénario',
    template: 'Modèle',
    guide: 'Guide',
    readinessLegend: 'Ce qu’il faut à chaque scénario avant de tourner :',
    readiness: {
      today: 'Fonctionne aujourd’hui sur la plateforme',
      integration: 'Demande une connexion à un système que vous utilisez',
      rule: 'Demande d’écrire d’abord la règle métier',
    },
  },
};

const KO_UI: MarketingPageUi = {
  loopLabel: 'ObjectOS 검토 순환',
  heroAlt: '비즈니스 데이터, 앱, AI 에이전트를 연결하는 ObjectOS 이미지',
  loop: {
    writer: {
      eyebrow: 'AI',
      title: '메타데이터를 작성',
      body: '객체, 권한, 흐름, 도구',
    },
    reviewer: {
      eyebrow: '사람',
      title: '차이를 검토',
      body: '업무 권한, 데이터 접근, 승인',
    },
    runtime: {
      eyebrow: '런타임',
      title: '규칙을 강제',
      body: 'UI, API, 감사, MCP, 액션',
    },
  },
  decisionEyebrow: '결정 지점',
  decisionTitle: '무엇이 바뀌고, 누가 검토하고, 무엇이 실행되는가',
  checklistEyebrow: '검토 체크리스트',
  faqEyebrow: 'FAQ',
  faqTitle: '자주 묻는 질문',
  demo: '데모 예약',
  nextEyebrow: '다음 페이지',
  nextTitle: '평가 자료를 완성해 보세요.',
  scenario: {
    today: '지금',
    withAi: 'AI가 있으면',
    approves: '사람이 승인할 일',
    readPost: '시나리오 읽기',
    template: '템플릿',
    guide: '가이드',
    readinessLegend: '각 시나리오를 실행하기 전에 필요한 것:',
    readiness: {
      today: '지금 플랫폼에서 작동',
      integration: '기존 시스템과의 연결 필요',
      rule: '업무 규칙을 먼저 문서로 정리해야 함',
    },
  },
};

// Traditional UI is derived from Simplified — never hand-kept.
const toHant = (s: MarketingPageUi): MarketingPageUi => ({
  loopLabel: s2t(s.loopLabel),
  heroAlt: s2t(s.heroAlt),
  loop: {
    writer: { eyebrow: s2t(s.loop.writer.eyebrow), title: s2t(s.loop.writer.title), body: s2t(s.loop.writer.body) },
    reviewer: { eyebrow: s2t(s.loop.reviewer.eyebrow), title: s2t(s.loop.reviewer.title), body: s2t(s.loop.reviewer.body) },
    runtime: { eyebrow: s2t(s.loop.runtime.eyebrow), title: s2t(s.loop.runtime.title), body: s2t(s.loop.runtime.body) },
  },
  decisionEyebrow: s2t(s.decisionEyebrow),
  decisionTitle: s2t(s.decisionTitle),
  checklistEyebrow: s2t(s.checklistEyebrow),
  faqEyebrow: s2t(s.faqEyebrow),
  faqTitle: s2t(s.faqTitle),
  demo: s2t(s.demo),
  nextEyebrow: s2t(s.nextEyebrow),
  nextTitle: s2t(s.nextTitle),
  scenario: {
    today: s2t(s.scenario.today),
    withAi: s2t(s.scenario.withAi),
    approves: s2t(s.scenario.approves),
    readPost: s2t(s.scenario.readPost),
    template: s2t(s.scenario.template),
    guide: s2t(s.scenario.guide),
    readinessLegend: s2t(s.scenario.readinessLegend),
    readiness: {
      today: s2t(s.scenario.readiness.today),
      integration: s2t(s.scenario.readiness.integration),
      rule: s2t(s.scenario.readiness.rule),
    },
  },
});

const UI: Record<Locale, MarketingPageUi> = {
  en: EN_UI,
  'zh-Hans': ZH_HANS_UI,
  'zh-Hant': toHant(ZH_HANS_UI),
  ja: JA_UI,
  de: DE_UI,
  es: ES_UI,
  fr: FR_UI,
  ko: KO_UI,
};

/** The labels around a page's copy, so `locale` is the language the copy is written in. */
export const marketingPageUi = (locale: Locale): MarketingPageUi => UI[locale];
