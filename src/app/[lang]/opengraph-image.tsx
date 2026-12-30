import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { notFound } from 'next/navigation';
import { ImageResponse } from 'next/og';
import { isLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { profile } from '../content';

export const alt = `${profile.displayName} | sprotte.dev`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Rendered at build time: the font is not part of the standalone server output.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** Preview picture for shared links, for example on LinkedIn. */
export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { hero } = getDictionary(lang);
  const [font, avatar] = await Promise.all([
    readFile(join(process.cwd(), 'assets/FunnelDisplay-SemiBold.ttf')),
    readFile(join(process.cwd(), 'public', profile.avatar), 'base64'),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        color: '#0b1220',
        backgroundImage: 'linear-gradient(135deg, #cfe9ff 0%, #dcf7ec 55%, #ffe9d6 100%)',
        fontFamily: 'Funnel Display',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
        <img
          src={`data:image/jpeg;base64,${avatar}`}
          alt=""
          width={104}
          height={104}
          style={{ borderRadius: 52 }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 34, lineHeight: 1.3 }}>
          <span>{profile.displayName}</span>
          <span style={{ color: '#5b6475' }}>{hero.role}</span>
        </div>
      </div>
      <div style={{ display: 'flex', fontSize: 72, lineHeight: 1.1, letterSpacing: '-0.025em' }}>
        {hero.title}
      </div>
      <div style={{ display: 'flex', fontSize: 34, color: '#0063d6' }}>sprotte.dev</div>
    </div>,
    { ...size, fonts: [{ name: 'Funnel Display', data: font, weight: 600, style: 'normal' }] },
  );
}
