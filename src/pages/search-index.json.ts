import type { APIRoute } from 'astro';
import GithubSlugger from 'github-slugger';
import { getDocs, docPath } from '../lib/docs';
import { glossary } from '../data/glossary';

/** Plain text of an MDX fragment: keeps words and attribute text, drops markup. */
const plain = (s: string) =>
  s
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(
      /\b(?:label|note|name|crossing|protects|limits|where|caption|type|title)(?:: |=)(["'])(.*?)\1/g,
      ' $2. ',
    )
    .replace(/<\/?[A-Za-z]+(?: id="[^"]*")?|\/?>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^[\s|:-]+$/gm, ' ')
    .replace(/[*_`#|{}[\]=]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** One entry per page heading and per glossary term. */
export const GET: APIRoute = async () => {
  const entries: { p: string; t: string; h: string; x: string }[] = [];
  for (const doc of await getDocs()) {
    const slugger = new GithubSlugger();
    const { title, summary } = doc.data;
    const [intro = '', ...parts] = (doc.body ?? '').split(/^(?=#{2,4} )/m);
    entries.push({ p: docPath(doc), t: title, h: title, x: `${summary} ${plain(intro)}` });
    for (const part of parts) {
      const [line = '', ...rest] = part.split('\n');
      const heading = plain(line);
      entries.push({
        p: `${docPath(doc)}#${slugger.slug(heading)}`,
        t: title,
        h: heading,
        x: plain(rest.join('\n')).slice(0, 1200),
      });
    }
  }
  for (const g of glossary) {
    const long = g.expansion ? `${g.expansion}. ` : '';
    entries.push({ p: `/glossary/#${g.id}`, t: 'Glossary', h: g.term, x: long + g.definition });
  }
  return new Response(JSON.stringify(entries), { headers: { 'Content-Type': 'application/json' } });
};
