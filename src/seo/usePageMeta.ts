import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getRouteMeta } from './routes';
import { absoluteUrl } from './site';

function setMeta(selector: string, attribute: string, value: string) {
  const element = document.head.querySelector<HTMLElement>(selector);
  if (element) element.setAttribute(attribute, value);
}

/**
 * Keeps <title>, description, canonical and social tags in step with client-side navigation.
 * The initial values come from the prerendered HTML; this only matters after in-app navigation.
 */
export function usePageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getRouteMeta(pathname);
    const url = absoluteUrl(meta.path);

    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
    setMeta('link[rel="canonical"]', 'href', url);
  }, [pathname]);
}
