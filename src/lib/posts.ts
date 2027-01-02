import { getCollection, type CollectionEntry } from 'astro:content';
import type { Language } from './language';

export type Post = CollectionEntry<'posts' | 'postsEn'>;

export const topics = [
  { slug: 'frontend', ko: '프론트엔드', en: 'Frontend', prefix: 'F.E' },
  { slug: 'backend', ko: '백엔드', en: 'Backend', prefix: 'B.E' },
  { slug: 'cs', ko: '컴퓨터 과학', en: 'Computer science', prefix: 'CS' },
  { slug: 'database', ko: '데이터베이스', en: 'Databases', prefix: 'Database' },
  { slug: 'devops', ko: 'DevOps', en: 'DevOps', prefix: 'DevOps' },
  { slug: 'language', ko: '프로그래밍 언어', en: 'Programming languages', prefix: 'Language' },
  { slug: 'life', ko: '일상과 독서', en: 'Life and reading', prefix: 'Life Log' },
  { slug: 'translations', ko: '외국 번역', en: 'Translation notes', prefix: '외국 번역' },
];

export async function getPosts(language: Language) {
  return (await getCollection(language === 'en' ? 'postsEn' : 'posts')).sort(
    (first, second) => second.data.pubDate.getTime() - first.data.pubDate.getTime(),
  );
}

export async function getTopicPaths(language: Language) {
  const posts = await getPosts(language);
  return topics.map((topic) => ({
    params: { topic: topic.slug },
    props: {
      label: topic[language],
      slug: topic.slug,
      posts: posts.filter(({ data }) => data.category?.split('/')[0] === topic.prefix),
    },
  }));
}

export async function getPostPaths(language: Language) {
  const posts = await getPosts(language);
  const otherPosts = await getPosts(language === 'en' ? 'ko' : 'en');
  const otherIds = new Set(otherPosts.map(({ id }) => id));
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post, hasTranslation: otherIds.has(post.id) },
  }));
}
