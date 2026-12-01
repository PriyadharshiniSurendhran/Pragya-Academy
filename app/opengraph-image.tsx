
import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt =
  'Pragya Academy - Learn Today. Lead Tomorrow.';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function Image() {

const logo = await readFile(
  join(process.cwd(), 'public/logos/pragya-logo.png')
);

const logoSrc =
  `data:image/png;base64,${logo.toString('base64')}`;
  
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#102D28',
          color: '#FFFFFF',
          padding: '55px 70px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 25,
          }}
        >
          <img
            src={logoSrc}
            width={110}
            height={110}
            style={{
              objectFit: 'contain',
              borderRadius: 12,
              backgroundColor: '#FFFFFF',
            }}
          />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ fontSize: 38, fontWeight: 700 }}>
              PRAGYA ACADEMY
            </div>

            <div
              style={{
                fontSize: 20,
                color: '#D8B66A',
                marginTop: 8,
              }}
            >
              SIVAKASI, TAMIL NADU
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            marginTop: 65,
            fontSize: 78,
            fontWeight: 700,
            lineHeight: 1.1,
          }}
        >
          <div>Learn today.</div>

          <div style={{ color: '#D8B66A' }}>
            Lead tomorrow.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 28,
            marginTop: 30,
            color: '#E1E9E5',
          }}
        >
          Technology · English · Professional Skills
        </div>

        <div
          style={{
            display: 'flex',
            borderTop: '1px solid #54716A',
            paddingTop: 22,
            marginTop: 'auto',
            fontSize: 23,
            letterSpacing: 3,
          }}
        >
          WWW.PRAGYAEDU.IN
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
