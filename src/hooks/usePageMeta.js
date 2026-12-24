import { useEffect } from 'react';
import { profile } from '../data/site';

export const DEFAULT_TITLE = `${profile.name} — ${profile.role}`;

/** Keeps document.title and meta description in sync with the active route. */
export default function usePageMeta(title = DEFAULT_TITLE, description) {
  useEffect(() => {
    const previousTitle = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const previousDescription = meta?.getAttribute('content');

    document.title = title;
    if (meta && description) meta.setAttribute('content', description);

    return () => {
      document.title = previousTitle;
      if (meta && previousDescription !== null) meta.setAttribute('content', previousDescription);
    };
  }, [title, description]);
}
