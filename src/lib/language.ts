export type Language = 'ko' | 'en';

export function localPath(language: Language, path = '') {
  return `${import.meta.env.BASE_URL}${language === 'en' ? 'en/' : ''}${path}`;
}

export function formatDate(date: Date, language: Language) {
  return new Intl.DateTimeFormat(language === 'en' ? 'en-US' : 'ko-KR', {
    dateStyle: 'medium',
    timeZone: 'Asia/Seoul',
  }).format(date);
}

const englishCategories: Record<string, string> = {
  '알고리즘 문제': 'Algorithm problems',
  자료구조: 'Data structures',
  기타: 'Other',
  독서: 'Reading',
  '외국 번역': 'Translation notes',
};

export function categoryLabel(category: string, language: Language) {
  const label = category.split('/').at(-1) ?? category;
  return language === 'en' ? englishCategories[label] ?? label : label;
}
