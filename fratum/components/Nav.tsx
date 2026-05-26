'use client'
import Link from 'next/link'
import { useCartStore } from '@/lib/store'

export default function Nav() {
  const { count, toggleCart } = useCartStore()
  const c = count()

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      borderBottom: '1px solid #0a0a0a',
      background: '#fafafa',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 24px', height: 52
    }}>
      <Link href="/" style={{ fontFamily: 'Courier New', fontWeight: 700, fontSize: 18, letterSpacing: '0.18em' }}>
        FRATUM
      </Link>
      <div style={{ display: 'flex', gap: 32, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
        <Link href="/shop" style={{ opacity: 0.6 }} className="hover-link">SHOP</Link>
        <Link href="/shop?cat=tops" style={{ opacity: 0.6 }}>TOPS</Link>
        <Link href="/shop?cat=bottoms" style={{ opacity: 0.6 }}>BOTTOMS</Link>
        <Link href="/shop?cat=outerwear" style={{ opacity: 0.6 }}>OUTERWEAR</Link>
        <Link href="/shop?cat=accessories" style={{ opacity: 0.6 }}>ACCESSORIES</Link>
      </div>
      <button
        onClick={toggleCart}
        style={{ background: 'none', border: 'none', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 6 }}
      >
        CART {c > 0 && (
          <span style={{ background: '#0a0a0a', color: '#fafafa', borderRadius: '50%', width: 18, height: 18, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 10 }}>{c}</span>
        )}
      </button>
    </nav>
  )
}
