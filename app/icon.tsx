import { ImageResponse } from 'next/og';

export const size = {
  width: 64,
  height: 64
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: 'center',
          background:
            'linear-gradient(135deg, #18181b 0%, #27272a 55%, #44403c 100%)',
          display: 'flex',
          height: '100%',
          justifyContent: 'center',
          position: 'relative',
          width: '100%'
        }}
      >
        <div
          style={{
            border: '2px solid rgba(255,255,255,0.18)',
            borderRadius: 18,
            inset: 6,
            position: 'absolute'
          }}
        />
        <div
          style={{
            color: '#fafaf9',
            display: 'flex',
            fontFamily:
              'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            fontSize: 38,
            fontWeight: 700,
            letterSpacing: -2,
            lineHeight: 1
          }}
        >
          B
        </div>
        <div
          style={{
            background: '#fb923c',
            borderRadius: 999,
            bottom: 12,
            height: 10,
            position: 'absolute',
            right: 12,
            width: 10
          }}
        />
      </div>
    ),
    size
  );
}
