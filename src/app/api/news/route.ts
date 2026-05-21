import { NextResponse } from 'next/server';
import type { NewsItem } from '@/types';

const FEEDS = [
  { url: 'https://www.srf.ch/news/bnf/rss/1646',             category: 'Switzerland', label: 'SRF News'    },
  { url: 'https://feeds.bbci.co.uk/news/technology/rss.xml',  category: 'Tech',        label: 'BBC Tech'    },
  { url: 'https://feeds.bbci.co.uk/news/business/rss.xml',    category: 'Markets',     label: 'BBC Markets' },
  { url: 'https://feeds.bbci.co.uk/news/world/rss.xml',       category: 'World',       label: 'BBC World'   },
];

const PROXY = 'https://api.rss2json.com/v1/api.json?rss_url=';

function parseDate(s: string): string {
  try {
    return new Date(s).toLocaleDateString('en-CH', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  } catch { return ''; }
}

function excerpt(html: string, max = 120): string {
  const text = html.replace(/<[^>]+>/g, '').trim();
  return text.length > max ? text.slice(0, max).replace(/\s\S+$/, '') + '…' : text;
}

export async function GET() {
  const results = await Promise.allSettled(
    FEEDS.map(async (feed) => {
      const res = await fetch(`${PROXY}${encodeURIComponent(feed.url)}`, {
        next: { revalidate: 900 },
      });
      if (!res.ok) return [];
      const data = await res.json() as { status: string; items: Record<string, unknown>[] };
      if (data.status !== 'ok') return [];
      return data.items.slice(0, 3).map((item, i): NewsItem => ({
        id: `${feed.category}-${i}`,
        title: String(item.title ?? ''),
        source: feed.label,
        category: feed.category,
        url: String(item.link ?? '#'),
        publishedAt: parseDate(String(item.pubDate ?? '')),
        imageUrl: String((item.thumbnail as string) ?? ''),
        excerpt: excerpt(String(item.description ?? '')),
      }));
    })
  );

  const items = results.flatMap(r => r.status === 'fulfilled' ? r.value : []);
  return NextResponse.json(items);
}
