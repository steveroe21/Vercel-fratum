'use client'
import { useState } from 'react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { products } from '@/lib/products'
import { useCartStore } from '@/lib/store'
import ProductCard from '@/components/ProductCard'
import { use } from 'react'

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const product = products.find(p => p.id === id)
  if (!product) notFound()

  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [added, setAdded] = useState(false)
  const { addItem } = useCartStore()

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3)

  const handleAdd = () => {
    if (!selectedSize) return
    addItem(product, selectedSize)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div style={{ fontFamily: 'Courier New', minHeight: '100vh' }}>
      {/* Breadcrumb */}
      <div style={{ padding: '16px 24px', fontSize: 10, opacity: 0.4, letterSpacing: '0.1em', borderBottom: '1px solid #e8e8e8' }}>
        <Link href="/">HOME</Link> / <Link href="/shop">SHOP</Link> / {product.name}
      </div>

      {/* Product layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '80vh' }}>
        {/* Image panel */}
        <div style={{
          borderRight: '1px solid #0a0a0a',
          background: product.category === 'outerwear' ? '#e0e0e0' : product.category === 'accessories' ? '#e8e4d8' : '#efefef',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          minHeight: 600, position: 'relative'
        }}>
          <div style={{ width: '60%', height: '70%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ProductSilhouetteLarge category={product.category} color={product.color} />
          </div>
          {/* Corner label */}
          <div style={{
            position: 'absolute', bottom: 20, left: 20,
            fontSize: 9, letterSpacing: '0.14em', opacity: 0.4
          }}>
            {product.tag}
          </div>
          <div style={{
            position: 'absolute', top: 20, right: 20,
            fontSize: 9, letterSpacing: '0.14em', opacity: 0.3, textAlign: 'right'
          }}>
            "FOR DISPLAY<br />PURPOSES ONLY"
          </div>
        </div>

        {/* Info panel */}
        <div style={{ padding: '48px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: 10, opacity: 0.4, letterSpacing: '0.14em', marginBottom: 8 }}>{product.tag}</div>
          <h1 style={{ fontSize: 28, fontWeight: 900, letterSpacing: '-0.01em', lineHeight: 1.1, marginBottom: 8 }}>
            {product.name}
          </h1>
          <div style={{ fontSize: 10, opacity: 0.5, letterSpacing: '0.08em', marginBottom: 24 }}>
            {product.color} — {product.category.toUpperCase()}
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 32 }}>£{product.price}</div>

          {/* Description */}
          <p style={{ fontSize: 11, lineHeight: 1.7, opacity: 0.6, marginBottom: 24, maxWidth: 400 }}>
            {product.description}
          </p>
          <div style={{ fontSize: 10, opacity: 0.4, letterSpacing: '0.08em', marginBottom: 32 }}>
            {product.material}
          </div>

          {/* Size selector */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 10, letterSpacing: '0.12em', opacity: 0.5, marginBottom: 12 }}>
              SELECT SIZE {!selectedSize && <span style={{ color: '#cc3333' }}>*</span>}
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {product.sizes.map(size => (
                <button key={size} onClick={() => setSelectedSize(size)} style={{
                  border: selectedSize === size ? '2px solid #0a0a0a' : '1px solid #ccc',
                  background: selectedSize === size ? '#0a0a0a' : 'none',
                  color: selectedSize === size ? '#fafafa' : '#0a0a0a',
                  padding: '10px 16px', fontSize: 11, letterSpacing: '0.08em',
                  fontFamily: 'Courier New', minWidth: 52
                }}>
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Add to cart */}
          <button onClick={handleAdd} disabled={!selectedSize} style={{
            background: selectedSize ? '#0a0a0a' : '#ccc',
            color: '#fafafa', border: 'none',
            padding: '18px 28px', fontSize: 11,
            letterSpacing: '0.14em', textTransform: 'uppercase', fontFamily: 'Courier New',
            marginBottom: 12, transition: 'background 0.2s'
          }}>
            {added ? '✓ ADDED TO CART' : selectedSize ? 'ADD TO CART →' : 'SELECT A SIZE'}
          </button>

          {!selectedSize && (
            <div style={{ fontSize: 9, opacity: 0.4, letterSpacing: '0.1em' }}>PLEASE SELECT A SIZE TO CONTINUE</div>
          )}

          {/* Details accordion */}
          <div style={{ marginTop: 40, borderTop: '1px solid #e8e8e8', paddingTop: 24 }}>
            {[
              { label: 'SHIPPING', text: 'Free standard shipping on orders over £150. Express available at checkout. UK 2-3 days. EU 3-5 days. International 5-10 days.' },
              { label: 'RETURNS', text: 'Free returns within 30 days. Items must be unworn, unwashed, and in original condition with tags attached.' },
              { label: 'SIZE GUIDE', text: 'Our pieces run true to size with an oversized fit. We recommend sizing down if between sizes. See full size guide for measurements.' }
            ].map(item => <DetailRow key={item.label} {...item} />)}
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section style={{ padding: '60px 24px', borderTop: '1px solid #0a0a0a' }}>
          <div style={{ marginBottom: 32, borderBottom: '1px solid #e8e8e8', paddingBottom: 16 }}>
            <div style={{ fontSize: 10, opacity: 0.4, letterSpacing: '0.14em', marginBottom: 4 }}>"ALSO"</div>
            <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.1em' }}>YOU MAY ALSO LIKE</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  )
}

function DetailRow({ label, text }: { label: string, text: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ borderBottom: '1px solid #e8e8e8' }}>
      <button onClick={() => setOpen(!open)} style={{
        background: 'none', border: 'none', width: '100%', display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', padding: '14px 0', fontSize: 10, letterSpacing: '0.12em', fontFamily: 'Courier New'
      }}>
        {label} <span style={{ fontSize: 16 }}>{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div style={{ fontSize: 10, lineHeight: 1.7, opacity: 0.6, paddingBottom: 14, maxWidth: 400 }}>
          {text}
        </div>
      )}
    </div>
  )
}

function ProductSilhouetteLarge({ category, color }: { category: string, color: string }) {
  const fill = color === 'Black' ? '#222' : color === 'Navy' ? '#1a2540' : '#c8c5bc'
  if (category === 'outerwear') return (
    <svg viewBox="0 0 100 120" style={{ width: '80%', maxWidth: 280 }} fill="none">
      <path d="M30 10 L10 30 L20 35 L20 110 L80 110 L80 35 L90 30 L70 10 L60 15 Q50 20 40 15 Z" fill={fill} opacity={0.9}/>
      <path d="M10 30 L1 60 L20 65 L20 35Z" fill={fill} opacity={0.75}/>
      <path d="M90 30 L99 60 L80 65 L80 35Z" fill={fill} opacity={0.75}/>
      <line x1="50" y1="15" x2="50" y2="55" stroke="#fafafa" strokeWidth="0.5" opacity={0.4}/>
    </svg>
  )
  if (category === 'bottoms') return (
    <svg viewBox="0 0 80 120" style={{ width: '80%', maxWidth: 220 }} fill="none">
      <path d="M10 5 L70 5 L75 60 L50 60 L45 110 L35 110 L30 60 L5 60 Z" fill={fill} opacity={0.9}/>
      <line x1="40" y1="5" x2="40" y2="60" stroke="#fafafa" strokeWidth="0.5" opacity={0.4}/>
    </svg>
  )
  if (category === 'accessories' && color === 'Black') return (
    <svg viewBox="0 0 100 80" style={{ width: '80%', maxWidth: 240 }} fill="none">
      <path d="M10 50 Q50 10 90 50 L90 60 L10 60 Z" fill={fill} opacity={0.9}/>
      <rect x="10" y="58" width="80" height="8" fill={fill} opacity={0.5}/>
      <line x1="85" y1="58" x2="88" y2="75" stroke={fill} strokeWidth="3"/>
    </svg>
  )
  if (category === 'accessories') return (
    <svg viewBox="0 0 100 120" style={{ width: '70%', maxWidth: 200 }} fill="none">
      <path d="M20 20 L80 20 L85 95 L75 100 L50 105 L25 100 L15 95 Z" fill={fill} opacity={0.9}/>
      <path d="M20 20 L80 20 L80 15 L70 10 L30 10 L20 15 Z" fill={fill} opacity={0.6}/>
      <line x1="20" y1="20" x2="15" y2="5" stroke={fill} strokeWidth="3"/>
      <line x1="80" y1="20" x2="85" y2="5" stroke={fill} strokeWidth="3"/>
    </svg>
  )
  return (
    <svg viewBox="0 0 100 100" style={{ width: '80%', maxWidth: 260 }} fill="none">
      <path d="M35 5 L10 25 L20 35 L20 95 L80 95 L80 35 L90 25 L65 5 Q50 15 35 5Z" fill={fill} opacity={0.9}/>
    </svg>
  )
}
