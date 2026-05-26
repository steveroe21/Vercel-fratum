'use client'
import Link from 'next/link'
import { products } from '@/lib/products'
import ProductCard from '@/components/ProductCard'

export default function Home() {
  const featured = products.slice(0, 3)

  return (
    <div style={{ fontFamily: 'Courier New', minHeight: '100vh' }}>
      {/* Hero */}
      <section style={{
        minHeight: '88vh', display: 'flex', flexDirection: 'column',
        justifyContent: 'flex-end', padding: '0 24px 48px',
        borderBottom: '1px solid #0a0a0a', position: 'relative', overflow: 'hidden'
      }}>
        {/* Background diagonal text */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%) rotate(-12deg)',
          fontSize: 'clamp(60px, 15vw, 160px)', fontWeight: 900,
          letterSpacing: '-0.04em', color: '#0a0a0a', opacity: 0.04,
          whiteSpace: 'nowrap', pointerEvents: 'none', userSelect: 'none'
        }}>
          FRATUM FRATUM FRATUM
        </div>

        {/* Season tag */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 10, opacity: 0.4, letterSpacing: '0.14em', marginBottom: 6 }}>"COLLECTION"</div>
          <div style={{ fontSize: 10, letterSpacing: '0.1em', opacity: 0.6 }}>SS — 2025</div>
        </div>

        {/* Hero headline */}
        <div style={{ maxWidth: 800 }}>
          <div style={{ fontSize: 'clamp(36px, 7vw, 88px)', fontWeight: 900, lineHeight: 0.92, letterSpacing: '-0.02em', marginBottom: 32 }}>
            DRESSED<br />
            <span style={{ position: 'relative', display: 'inline-block' }}>
              FOR THE
              <span style={{
                position: 'absolute', bottom: '15%', left: 0, right: 0,
                height: 2, background: '#f5e642'
              }} />
            </span><br />
            REAL WORLD.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
            <Link href="/shop">
              <button style={{
                background: '#0a0a0a', color: '#fafafa', border: 'none',
                padding: '14px 28px', fontSize: 11, letterSpacing: '0.14em',
                textTransform: 'uppercase', fontFamily: 'Courier New'
              }}>
                SHOP NOW →
              </button>
            </Link>
            <div style={{ fontSize: 10, opacity: 0.5, letterSpacing: '0.1em' }}>
              {products.length} PIECES AVAILABLE
            </div>
          </div>
        </div>

        {/* Corner label */}
        <div style={{
          position: 'absolute', top: 24, right: 24,
          fontSize: 9, letterSpacing: '0.14em', opacity: 0.3,
          textAlign: 'right'
        }}>
          "FOR DISPLAY<br />PURPOSES ONLY"
        </div>
      </section>

      {/* Ticker */}
      <div style={{
        borderBottom: '1px solid #0a0a0a', padding: '10px 0',
        overflow: 'hidden', whiteSpace: 'nowrap'
      }}>
        <div style={{
          display: 'inline-block',
          animation: 'ticker 20s linear infinite',
          fontSize: 10, letterSpacing: '0.14em', opacity: 0.5
        }}>
          {Array(6).fill(null).map((_, i) => (
            <span key={i} style={{ marginRight: 48 }}>
              FREE SHIPPING OVER £150 &nbsp;—&nbsp; NEW ARRIVALS WEEKLY &nbsp;—&nbsp; FRATUM SS25 &nbsp;—&nbsp; MADE IN PORTUGAL &nbsp;—&nbsp;
            </span>
          ))}
        </div>
        <style>{`@keyframes ticker { 0% { transform: translateX(0) } 100% { transform: translateX(-50%) } }`}</style>
      </div>

      {/* Featured */}
      <section style={{ padding: '60px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32, borderBottom: '1px solid #e8e8e8', paddingBottom: 16 }}>
          <div>
            <div style={{ fontSize: 10, opacity: 0.4, letterSpacing: '0.14em', marginBottom: 4 }}>"SELECTION"</div>
            <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.1em' }}>FEATURED PIECES</div>
          </div>
          <Link href="/shop" style={{ fontSize: 10, letterSpacing: '0.1em', opacity: 0.6, borderBottom: '1px solid currentColor' }}>VIEW ALL</Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Editorial strip */}
      <section style={{
        borderTop: '1px solid #0a0a0a', borderBottom: '1px solid #0a0a0a',
        padding: '60px 24px', background: '#0a0a0a', color: '#fafafa'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 9, letterSpacing: '0.14em', opacity: 0.4, marginBottom: 12 }}>"MANIFESTO"</div>
            <div style={{ fontSize: 'clamp(20px, 3vw, 36px)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.01em', marginBottom: 24 }}>
              FORM FOLLOWS<br />FUNCTION.<br />
              <span style={{ color: '#f5e642' }}>ALWAYS.</span>
            </div>
            <p style={{ fontSize: 11, lineHeight: 1.7, opacity: 0.5, maxWidth: 360 }}>
              FRATUM exists at the intersection of utility and aesthetics. Every piece engineered for the demands of contemporary urban life.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
            {['UTILITY', 'QUALITY', 'MINIMAL', 'HONEST'].map((word, i) => (
              <div key={i} style={{
                border: '1px solid rgba(255,255,255,0.15)', padding: '24px 20px',
                fontSize: 10, letterSpacing: '0.14em',
                display: 'flex', alignItems: 'flex-end', minHeight: 100
              }}>
                <div>
                  <div style={{ opacity: 0.3, marginBottom: 8, fontSize: 20, fontWeight: 900 }}>0{i + 1}</div>
                  <div>{word}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All products preview */}
      <section style={{ padding: '60px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32, borderBottom: '1px solid #e8e8e8', paddingBottom: 16 }}>
          <div>
            <div style={{ fontSize: 10, opacity: 0.4, letterSpacing: '0.14em', marginBottom: 4 }}>"ALL"</div>
            <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.1em' }}>FULL COLLECTION</div>
          </div>
          <Link href="/shop" style={{ fontSize: 10, letterSpacing: '0.1em', opacity: 0.6, borderBottom: '1px solid currentColor' }}>FILTER & SORT</Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid #0a0a0a', padding: '32px 24px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
        <div>
          <div style={{ fontWeight: 900, fontSize: 14, letterSpacing: '0.14em', marginBottom: 12 }}>FRATUM</div>
          <div style={{ fontSize: 9, opacity: 0.4, letterSpacing: '0.1em', lineHeight: 1.6 }}>
            "CONTEMPORARY<br />CLOTHING"<br />EST. 2025
          </div>
        </div>
        {[
          { title: 'SHOP', links: ['All Products', 'Tops', 'Bottoms', 'Outerwear', 'Accessories'] },
          { title: 'INFO', links: ['About', 'Sustainability', 'Stockists', 'Press'] },
          { title: 'HELP', links: ['Size Guide', 'Shipping', 'Returns', 'Contact'] }
        ].map(col => (
          <div key={col.title}>
            <div style={{ fontSize: 10, letterSpacing: '0.14em', marginBottom: 12, opacity: 0.4 }}>{col.title}</div>
            {col.links.map(l => (
              <div key={l} style={{ fontSize: 11, marginBottom: 8, opacity: 0.6 }}>{l}</div>
            ))}
          </div>
        ))}
      </footer>
      <div style={{ borderTop: '1px solid #e8e8e8', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', fontSize: 9, opacity: 0.3, letterSpacing: '0.1em' }}>
        <span>© 2025 FRATUM. ALL RIGHTS RESERVED.</span>
        <span>"MADE WITH INTENT"</span>
      </div>
    </div>
  )
}
