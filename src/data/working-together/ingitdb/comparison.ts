import published from './published/tags.json';
import proposed from './proposed/tags.json';

type TagFile = Record<string, { titles: Record<string, string> }>;
export const revisions: Record<'published' | 'proposed', TagFile> = { published, proposed };

export const languages = {
  en: 'English',
  de: 'German',
  es: 'Spanish',
  fr: 'French',
  ru: 'Russian',
};
export type Language = keyof typeof languages;
export type View = 'compare' | 'published' | 'proposed';
type Change = 'Added' | 'Removed' | 'Changed' | 'Unchanged';
export interface DiffRow {
  id: string;
  before: string | undefined;
  after: string | undefined;
  change: Change;
}

// The JSON map keys are record identities. A change to titles.en must never
// turn a rename into a deleted row plus a newly inserted row.
export function compareTitles(language: Language): DiffRow[] {
  const ids = new Set([...Object.keys(published), ...Object.keys(proposed)]);
  return Array.from(ids).sort().map(id => {
    const oldRecord = revisions.published[id];
    const newRecord = revisions.proposed[id];
    const before = oldRecord?.titles[language];
    const after = newRecord?.titles[language];
    let change: Change = 'Unchanged';
    if (!oldRecord) change = 'Added';
    else if (!newRecord) change = 'Removed';
    else if (before !== after) change = 'Changed';
    return { id, before, after, change };
  });
}
