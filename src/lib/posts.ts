import { getCollection } from 'astro:content';

export const topics = [
  { slug: 'frontend', label: '프론트엔드', prefix: 'F.E' },
  { slug: 'backend', label: '백엔드', prefix: 'B.E' },
  { slug: 'cs', label: '컴퓨터 과학', prefix: 'CS' },
  { slug: 'database', label: '데이터베이스', prefix: 'Database' },
  { slug: 'devops', label: 'DevOps', prefix: 'DevOps' },
  { slug: 'language', label: '프로그래밍 언어', prefix: 'Language' },
  { slug: 'life', label: '일상과 독서', prefix: 'Life Log' },
];

export async function getPosts() {
  return (await getCollection('posts')).sort(
    (first, second) => second.data.pubDate.getTime() - first.data.pubDate.getTime(),
  );
}
