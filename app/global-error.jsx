'use client';

export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          padding: '24px',
          background:
            'radial-gradient(circle at 20% 20%, rgba(60,196,255,0.14), transparent 26%), radial-gradient(circle at 82% 10%, rgba(140,123,255,0.16), transparent 30%), linear-gradient(180deg, #02050c 0%, #06101b 100%)',
          color: '#f4f8ff',
          fontFamily: 'Manrope, system-ui, sans-serif',
        }}
      >
        <main
          style={{
            width: '100%',
            maxWidth: '720px',
            borderRadius: '24px',
            border: '1px solid rgba(255,255,255,0.08)',
            background:
              'linear-gradient(180deg, rgba(10,20,34,0.92), rgba(6,12,22,0.96))',
            boxShadow: '0 32px 80px rgba(0,0,0,0.45)',
            padding: '32px',
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: '12px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'rgba(222,232,247,0.7)',
            }}
          >
            Application error
          </p>
          <h1
            style={{
              margin: '12px 0 0',
              fontSize: 'clamp(32px, 5vw, 56px)',
              lineHeight: 0.95,
              letterSpacing: '-0.05em',
            }}
          >
            Something broke unexpectedly.
          </h1>
          <p
            style={{
              marginTop: '16px',
              color: 'rgba(222,232,247,0.78)',
              lineHeight: 1.7,
            }}
          >
            Please try the action again. If the issue continues, refresh the page
            or contact SSG NetQ support.
          </p>
          {error?.message ? (
            <pre
              style={{
                marginTop: '20px',
                padding: '16px',
                borderRadius: '16px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: 'rgba(222,232,247,0.82)',
                overflowX: 'auto',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
            >
              {error.message}
            </pre>
          ) : null}
          <button
            type="button"
            onClick={() => reset()}
            style={{
              marginTop: '24px',
              minHeight: '48px',
              padding: '0 20px',
              border: '1px solid rgba(111,231,255,0.15)',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, #6fe7ff, #8c7bff)',
              color: '#04111d',
              font: 'inherit',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
