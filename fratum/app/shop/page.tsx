'use client'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { products, categories } from '@/lib/products'
import ProductCard from '@/components/ProductCard'
import { Suspense } from 'react'

function ShopContent() {
  const searchParams = useSearchParams()
  const [active, setActive] = useState('all')
  const [sort, setSort] = useState('default')

  useEffect(() => {
    const cat = searchParams.get('cat')
    if (cat && categories.includes(cat)) setActive(cat)
  }, [searchParams])

  let filtered = active === 'all' ? products : products.filter(p => p.category === active)
  if (sort === 'asc') filtered = [...filtered].sort((a, b) => a.price - b.price)
  if (sort === 'desc') filtered = [...filtered].sort((a, b) => b.price - a.price)

  return (
    <div style={{ fontFamily: 'Courier New', minHeight: '100vh' }}>
      {/* Shop header */}
      <div style={{ padding: '40px 24px 0', borderBottom: '1px solid #0a0a0a' }}>
        <div style={{ fontSize: 10, opacity: 0.4, letterSpacing: '0.14em', marginBottom: 8 }}>"BROWSE"</div>
        <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: '-0.01em', marginBottom: 24 }}>SHOP ALL</div>

        {/* Filters */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 16 }}>
          <div style={{ display: 'flex', gap: 0 }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setActive(cat)} style={{
                background: active === cat ? '#0a0a0a' : 'none',
                color: active === cat ? '#fafafa' : '#0a0a0a',
                border: '1px solid #0a0a0a',
                borderRight: cat !== 'accessories' ? 'none' : '1px solid #0a0a0a',
                padding: '8px 16px', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase',
                fontFamily: 'Courier New'
              }}>
                {cat}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 10, opacity: 0.4, letterSpacing: '0.1em' }}>{filtered.length} RESULTS</span>
            <select onChange={e => setSort(e.target.value)} value={sort} style={{
              background: 'none', border: '1px solid #0a0a0a', padding: '8px 12px',
              fontSize: 10, letterSpacing: '0.1em', fontFamily: 'Courier New', appearance: 'none',
              paddingRight: 28
            }}>
              <option value="default">SORT: DEFAULT</option>
              <option value="asc">PRICE: LOW → HIGH</option>
              <option value="desc">PRICE: HIGH → LOW</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div style={{ padding: '40px 24px' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', opacity: 0.4, fontSize: 11, letterSpacing: '0.1em' }}>
            NO RESULTS FOUND
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  )
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div style={{ padding: 24, fontFamily: 'Courier New', fontSize: 11, opacity: 0.5 }}>LOADING...</div>}>
      <ShopContent />
    </Suspense>
  )
}
