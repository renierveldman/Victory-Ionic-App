export type WpPost = {
  id: number;
  date: string;
  link?: string;
  title: { rendered: string };
  excerpt?: { rendered: string };
  content?: { rendered: string };
  acf?: Record<string, any>;
  _embedded?: any;
  [key: string]: any;
};

const baseUrl = (import.meta.env.VITE_WP_URL || '').replace(/\/$/, '');
const sermonsSlug = import.meta.env.VITE_WP_SERMONS_SLUG || 'sermons';
const eventsSlug = import.meta.env.VITE_WP_EVENTS_SLUG || 'events';

function buildUrl(path: string, params: Record<string, any> = {}) {
  const url = new URL(`${baseUrl}/wp-json/${path}`);
  const final = { _embed: 1, ...params } as Record<string, any>;
  Object.entries(final).forEach(([k, v]) => {
    if (v === undefined || v === null) return;
    if (Array.isArray(v)) v.forEach((vv) => url.searchParams.append(k, String(vv)));
    else url.searchParams.set(k, String(v));
  });
  return url.toString();
}

async function wpFetch<T>(path: string, params?: Record<string, any>): Promise<T> {
  if (!baseUrl) throw new Error('VITE_WP_URL is not set');
  const res = await fetch(buildUrl(path, params));
  if (!res.ok) {
    const txt = await res.text().catch(() => String(res.status));
    throw new Error(`WP request failed: ${res.status} ${txt}`);
  }
  return (await res.json()) as T;
}

export function getSermons(params: Record<string, any> = {}) {
  return wpFetch<WpPost[]>(`wp/v2/${sermonsSlug}`, { per_page: 10, ...params });
}

export function getEvents(params: Record<string, any> = {}) {
  return wpFetch<WpPost[]>(`wp/v2/${eventsSlug}`, { per_page: 10, ...params });
}

export function mediaUrl(post: WpPost): string | undefined {
  return post?._embedded?.['wp:featuredmedia']?.[0]?.source_url;
}

export function stripHtml(html?: string): string {
  if (!html) return '';
  return html.replace(/<[^>]+>/g, '').trim();
}

export function pickFirst<T = any>(obj: any, keys: string[]): T | undefined {
  for (const k of keys) {
    const v = k.split('.').reduce<any>((acc, key) => (acc ? acc[key] : undefined), obj);
    if (v !== undefined && v !== null && v !== '') return v as T;
  }
  return undefined;
}

