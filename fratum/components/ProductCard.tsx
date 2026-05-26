'use client'
import Link from 'next/link'
import { Product } from '@/lib/store'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} style={{ display: 'block', fontFamily: 'Courier New' }}>
      <div style={{ position: 'relative', overflow: 'hidden', background: '#efefef', aspectRatio: '3/4' }}>
        {/* Product image area */}
        <div style={{
          width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: product.category === 'outerwear' ? '#e0e0e0' : product.category === 'accessories' ? '#e8e4d8' : '#efefef'
        }}>
          {/* Minimal product silhouette */}
          <ProductSilhouette category={product.category} color={product.color} />
        </div>
        {/* Tag overlay */}
        <div style={{
          position: 'absolute', top: 12, left: 12,
          fontSize: 9, letterSpacing: '0.1em', opacity: 0.6,
          background: '#fafafa', padding: '3px 6px', borderRadius: 0
        }}>
          {product.tag}
        </div>
      </div>
      <div style={{ padding: '12px 0 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: '0.1em', fontWeight: 700, marginBottom: 2 }}>{product.name}</div>
            <div style={{ fontSize: 10, opacity: 0.5, letterSpacing: '0.08em' }}>{product.color} — {product.category.toUpperCase()}</div>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700 }}>£{product.price}</div>
        </div>
      </div>
    </Link>
  )
}

function ProductSilhouette({ category, color }: { category: string, color: string }) {
  const fill = color === 'Black' ? '#222' : color === 'Navy' ? '#1a2540' : '#d0cdc4'
  const sz = { width: '55%', height: '65%' }

  if (category === 'outerwear') return (
    <svg viewBox="0 0 100 120" style={sz} fill="none">
      <path d="M30 10 L10 30 L20 35 L20 110 L80 110 L80 35 L90 30 L70 10 L60 15 Q50 20 40 15 Z" fill={fill} opacity={0.85}/>
      <path d="M10 30 L1 60 L20 65 L20 35Z" fill={fill} opacity={0.7}/>
      <path d="M90 30 L99 60 L80 65 L80 35Z" fill={fill} opacity={0.7}/>
    </svg>
  )
  if (category === 'bottoms') return (
    <svg viewBox="0 0 80 120" style={sz} fill="none">
      <path d="M10 5 L70 5 L75 60 L50 60 L45 110 L35 110 L30 60 L5 60 Z" fill={fill} opacity={0.85}/>
    </svg>
  )
  if (category === 'accessories' && color === 'Black') return (
    <svg viewBox="0 0 100 80" style={{ ...sz, height: '40%' }} fill="none">
      <path d="M10 50 Q50 10 90 50 L90 60 L10 60 Z" fill={fill} opacity={0.85}/>
      <rect x="10" y="58" width="80" height="8" fill={fill} opacity={0.5}/>
      <line x1="85" y1="58" x2="88" y2="75" stroke={fill} strokeWidth="2"/>
    </svg>
  )
  if (category === 'accessories') return (
    <svg viewBox="0 0 100 120" style={sz} fill="none">
      <path d="M20 20 L80 20 L85 95 L75 100 L50 105 L25 100 L15 95 Z" fill={fill} opacity={0.85}/>
      <path d="M20 20 L80 20 L80 15 L70 10 L30 10 L20 15 Z" fill={fill} opacity={0.6}/>
      <line x1="20" y1="20" x2="15" y2="5" stroke={fill} strokeWidth="3"/>
      <line x1="80" y1="20" x2="85" y2="5" stroke={fill} strokeWidth="3"/>
    </svg>
  )
  // tops (default)
  return (
    <svg viewBox="0 0 100 100" style={sz} fill="none">
      <path d="M35 5 L10 25 L20 35 L20 95 L80 95 L80 35 L90 25 L65 5 Q50 15 35 5Z" fill={fill} opacity={0.85}/>
    </svg>
  )
}