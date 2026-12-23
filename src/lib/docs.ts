import { getCollection, type CollectionEntry } from 'astro:content';
import { sections, type SectionId } from '../site.config';

export type Doc = CollectionEntry<'docs'>;

export const docPath = (doc: Doc) => `/${doc.id}/`;

/** Every page in reading order: by section, then by the "order" field. */
export async function getDocs(): Promise<Doc[]> {
  const rank = (id: SectionId) => sections.findIndex((s) => s.id === id);
  return (await getCollection('docs')).sort(
    (a, b) => rank(a.data.section) - rank(b.data.section) || a.data.order - b.data.order,
  );
}

export async function getSection(id: SectionId): Promise<Doc[]> {
  return (await getDocs()).filter((d) => d.data.section === id);
}
