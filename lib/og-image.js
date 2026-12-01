import { ImageResponse } from 'next/og';

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

export function renderOgImage({
  eyebrow = 'Projekts Vision',
  title = 'Custom Software & AI Automation',
  subtitle = '',
} = {}) {
  const safeTitle = String(title || 'Projekts Vision');
  const fontSize = safeTitle.length > 78 ? 42 : safeTitle.length > 52 ? 50 : 58;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '58px 64px',
          background: 'linear-gradient(135deg, #050507 0%, #0d0d14 60%, #151226 100%)',
          color: '#F4F4F8',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            <svg viewBox="0 0 100 120" width="38" height="46">
              <polygon
                points="46,12 92,38.5 92,90 50,114.5 50,92.5 74,78.5 74,49.5 27,22.5"
                fill="#F4F4F8"
              />
              <polygon
                points="8,64 28.5,52 47,62.5 26.5,74.5 26.5,118 8,107.5"
                fill="#A9A9BC"
              />
            </svg>
            <span
              style={{
                fontSize: 24,
                fontWeight: 600,
                letterSpacing: '-0.02em',
                color: '#F4F4F8',
              }}
            >
              Projekts Vision
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              padding: '8px 18px',
              borderRadius: '999px',
              border: '1px solid rgba(185, 166, 255, 0.35)',
              background: 'rgba(185, 166, 255, 0.1)',
              color: '#D5C8FF',
              fontSize: 18,
              fontWeight: 500,
            }}
          >
            {eyebrow}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
            maxWidth: '1040px',
          }}
        >
          <div
            style={{
              fontSize,
              fontWeight: 700,
              lineHeight: 1.14,
              letterSpacing: '-0.03em',
              color: '#F4F4F8',
            }}
          >
            {safeTitle}
          </div>
          {subtitle ? (
            <div
              style={{
                fontSize: 24,
                lineHeight: 1.38,
                color: '#A9A9BC',
                maxWidth: '940px',
              }}
            >
              {subtitle.length > 140 ? `${subtitle.slice(0, 137)}...` : subtitle}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            paddingTop: '24px',
            fontSize: 20,
            color: '#A9A9BC',
          }}
        >
          <span>Custom Software · Mobile &amp; Wallet · AI Automation · Technical SEO</span>
          <span style={{ color: '#D5C8FF', fontWeight: 600 }}>projektsvision.com</span>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}

export function renderBrandMarkImage(px) {
  const iconHeight = Math.round(px * 0.62);
  const iconWidth = Math.round((iconHeight * 100) / 120);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(145deg, #050507 0%, #11111a 100%)',
        }}
      >
        <svg viewBox="0 0 100 120" width={iconWidth} height={iconHeight}>
          <polygon
            points="46,12 92,38.5 92,90 50,114.5 50,92.5 74,78.5 74,49.5 27,22.5"
            fill="#F4F4F8"
          />
          <polygon
            points="8,64 28.5,52 47,62.5 26.5,74.5 26.5,118 8,107.5"
            fill="#A9A9BC"
          />
        </svg>
      </div>
    ),
    { width: px, height: px }
  );
}
