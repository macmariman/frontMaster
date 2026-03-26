import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: 'center',
          background:
            'linear-gradient(135deg, #18181b 0%, #27272a 55%, #44403c 100%)',
          borderRadius: 42,
          display: 'flex',
          height: '100%',
          justifyContent: 'center',
          overflow: 'hidden',
          position: 'relative',
          width: '100%'
        }}
      >
        <div
          style={{
            border: '4px solid rgba(255,255,255,0.18)',
            borderRadius: 34,
            inset: 16,
            position: 'absolute'
          }}
        />
        <div
          style={{
            color: '#fafaf9',
            display: 'flex',
            fontFamily:
              'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            fontSize: 104,
            fontWeight: 700,
            letterSpacing: -8,
            lineHeight: 1
          }}
        >
          B
        </div>
        <div
          style={{
            background: '#fb923c',
            borderRadius: 999,
            bottom: 28,
            height: 24,
            position: 'absolute',
            right: 28,
            width: 24
          }}
        />
      </div>
    ),
    size
  );
}
