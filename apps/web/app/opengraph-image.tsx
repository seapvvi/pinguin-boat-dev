import { ImageResponse } from 'next/og';

export const alt = 'pinguin boat — one Discord bot, one dashboard';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const PAPER = '#12110f';
const INK = '#f3efe7';
const INK_DIM = '#a9a29a';
const ACCENT = '#d08a5a';

const display = 'Georgia, "Times New Roman", serif';
const sans = 'Arial, Helvetica, sans-serif';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: PAPER,
          color: INK,
          padding: '80px',
          fontFamily: sans,
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 28,
            letterSpacing: 10,
            color: ACCENT,
          }}
        >
          PINGUIN BOAT
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div
            style={{
              display: 'flex',
              fontFamily: display,
              fontSize: 82,
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 980,
            }}
          >
            A Discord bot that stays quiet.
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 34,
              lineHeight: 1.3,
              color: INK_DIM,
              maxWidth: 900,
            }}
          >
            19 modules. One dashboard. No commands to memorize.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 24,
            letterSpacing: 1,
            color: ACCENT,
          }}
        >
          Free during alpha
        </div>
      </div>
    ),
    { ...size }
  );
}
