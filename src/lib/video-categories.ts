/**
 * The film categories, in the order /[lang]/videos/ lists them: one line of
 * films per kind of viewer. `category` in content/videos/ frontmatter is
 * checked against these ids (src/content.config.ts).
 */
export const VIDEO_CATEGORIES = [
  { id: 'overview', en: 'Overview', 'zh-Hans': '总览' },
  { id: 'shorts', en: 'Everyday work', 'zh-Hans': '业务短片' },
  { id: 'ai', en: 'AI', 'zh-Hans': 'AI' },
  { id: 'enterprise', en: 'Enterprise', 'zh-Hans': '企业版' },
  { id: 'stories', en: 'Business stories', 'zh-Hans': '业务故事' },
  { id: 'developer', en: 'Developers', 'zh-Hans': '开发者' },
] as const;
