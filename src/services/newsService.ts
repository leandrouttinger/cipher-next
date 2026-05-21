import type { NewsItem } from '@/types';

const PROXY = 'https://api.rss2json.com/v1/api.json?rss_url=';

const FEEDS = [
  { url: 'https://www.srf.ch/news/bnf/rss/1646',             category: 'Switzerland', label: 'SRF News'   },
  { url: 'https://feeds.bbci.co.uk/news/technology/rss.xml',  category: 'Tech',        label: 'BBC Tech'   },
  { url: 'https://feeds.bbci.co.uk/news/business/rss.xml',    category: 'Markets',     label: 'BBC Markets'},
  { url: 'https://feeds.bbci.co.uk/news/world/rss.xml',       category: 'World',       label: 'BBC World'  },
];

function parseDate(s: string): string {
  try {
    const d = new Date(s);
    return d.toLocaleDateString('en-CH', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  } catch { return ''; }
}

function excerpt(html: string, max = 100): string {
  const text = html.replace(/<[^>]+>/g, '').trim();
  return text.length > max ? text.slice(0, max).replace(/\s\S+$/, '') + '…' : text;
}

export async function fetchNews(): Promise<NewsItem[]> {
  const results = await Promise.allSettled(
    FEEDS.map(async (feed) => {
      const res = await fetch(`${PROXY}${encodeURIComponent(feed.url)}`, { next: { revalidate: 900 } });
      if (!res.ok) return [];
      const data = await res.json();
      if (data.status !== 'ok') return [];
      return (data.items as Record<string, unknown>[]).slice(0, 3).map((item, i) => ({
        id: `${feed.category}-${i}`,
        title: String(item.title ?? ''),
        source: feed.label,
        category: feed.category,
        url: String(item.link ?? '#'),
        publishedAt: parseDate(String(item.pubDate ?? '')),
        imageUrl: String((item.thumbnail as string | undefined) ?? ((item.enclosure as Record<string,string> | undefined)?.url) ?? ''),
        excerpt: excerpt(String(item.description ?? '')),
      }));
    })
  );

  return results.flatMap(r => r.status === 'fulfilled' ? r.value : []);
}
