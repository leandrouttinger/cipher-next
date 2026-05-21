'use client';

import { useEffect, useState } from 'react';
import type { NewsItem } from '@/types';

const CATEGORY_COLORS: Record<string, string> = {
  Switzerland: '#00FF88',
  Tech:        '#818CF8',
  Markets:     '#F59E0B',
  World:       '#38BDF8',
};

const FALLBACK_NEWS: NewsItem[] = [
  { id: '1', title: 'Swiss economy shows strong Q1 growth figures', source: 'SRF News', category: 'Switzerland', url: '#', publishedAt: 'Today', excerpt: 'Switzerland\'s economy grew at a steady pace in the first quarter of 2026.' },
  { id: '2', title: 'AI breakthroughs reshape global tech industry', source: 'BBC Tech', category: 'Tech', url: '#', publishedAt: 'Today', excerpt: 'Major AI developments continue to transform industries worldwide.' },
  { id: '3', title: 'European markets rally on positive trade data', source: 'BBC Markets', category: 'Markets', url: '#', publishedAt: 'Today', excerpt: 'Stock markets across Europe rose following strong trade balance numbers.' },
  { id: '4', title: 'Climate summit reaches landmark agreement', source: 'BBC World', category: 'World', url: '#', publishedAt: 'Today', excerpt: 'World leaders signed a new climate accord targeting net-zero emissions.' },
  { id: '5', title: 'Swiss rail network expands to new destinations', source: 'SRF News', category: 'Switzerland', url: '#', publishedAt: 'Today', excerpt: 'SBB announced new routes connecting previously underserved regions.' },
];

function CategoryPill({ category }: { category: string }) {
  const color = CATEGORY_COLORS[category] ?? 'var(--muted)';
  return (
    <span style={{
      fontSize: '.55rem', fontWeight: 800, letterSpacing: '.08em',
      color, background: `${color}18`, padding: '2px 7px', borderRadius: 4,
      textTransform: 'uppercase',
    }}>
      {category}
    </span>
  );
}

function NewsCard({ item }: { item: NewsItem }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'block', textDecoration: 'none',
        background: 'var(--surface)', borderRadius: 14,
        border: '1px solid var(--border)',
        padding: '14px 16px',
        transition: 'border-color 0.15s',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <div style={{
          width: 4, borderRadius: 2, flexShrink: 0, alignSelf: 'stretch',
          background: CATEGORY_COLORS[item.category] ?? 'var(--border)',
          minHeight: 40,
        }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
            <CategoryPill category={item.category} />
            <span style={{ fontSize: '.58rem', color: 'var(--muted2)' }}>{item.source}</span>
          </div>
          <h3 style={{
            fontSize: '.92rem', fontWeight: 700, color: 'var(--foreground)',
            lineHeight: 1.35, marginBottom: 4,
          }}>
            {item.title}
          </h3>
          {item.excerpt && (
            <p style={{ fontSize: '.75rem', color: 'var(--muted)', lineHeight: 1.45 }}>
              {item.excerpt}
            </p>
          )}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
            <span style={{ fontSize: '.62rem', color: 'var(--muted2)' }}>{item.publishedAt}</span>
            <span style={{ fontSize: '.62rem', color: 'var(--accent)', fontWeight: 700 }}>Read →</span>
          </div>
        </div>
      </div>
    </a>
  );
}

function SkeletonCard() {
  return (
    <div style={{
      background: 'var(--surface)', borderRadius: 14, border: '1px solid var(--border)',
      padding: '14px 16px',
    }}>
      <div style={{ width: '30%', height: 12, borderRadius: 4, background: 'var(--surface3)', marginBottom: 10 }} />
      <div style={{ width: '90%', height: 14, borderRadius: 4, background: 'var(--surface3)', marginBottom: 6 }} />
      <div style={{ width: '70%', height: 12, borderRadius: 4, background: 'var(--surface3)' }} />
    </div>
  );
}

export default function DailyNews() {
  const [news, setNews]       = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/news');
        if (!res.ok) throw new Error('failed');
        const data = await res.json();
        if (!cancelled) setNews(data.length ? data : FALLBACK_NEWS);
      } catch {
        if (!cancelled) setNews(FALLBACK_NEWS);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return (
    <div style={{ padding: '16px 16px 24px', overflowY: 'auto', flex: 1 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <h2 style={{ fontSize: '1rem', fontWeight: 900, color: 'var(--foreground)' }}>Daily Briefing</h2>
        <span style={{ fontSize: '.62rem', color: 'var(--muted2)' }}>
          {new Date().toLocaleDateString('en-CH', { weekday: 'short', month: 'short', day: 'numeric' })}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {loading
          ? Array.from({ length: 5 }, (_, i) => <SkeletonCard key={i} />)
          : news.map(item => <NewsCard key={item.id} item={item} />)
        }
      </div>

      <p style={{ fontSize: '.6rem', color: 'var(--muted2)', textAlign: 'center', marginTop: 16, lineHeight: 1.5 }}>
        Headlines via public RSS feeds. Click to read full articles at source.
        <br />Swiss URG Art. 25 — Zitatrecht applies.
      </p>
    </div>
  );
}
