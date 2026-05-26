'use client'
import { useCartStore } from '@/lib/store'
import Link from 'next/link'

export default function Cart() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, total } = useCartStore()

  if (!isOpen) return null

  return (
    <>
      <div onClick={closeCart} style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.2)', zIndex: 200
      }} />
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, width: 420, zIndex: 201,
        background: '#fafafa', borderLeft: '1px solid #0a0a0a',
        display: 'flex', flexDirection: 'column',
        fontFamily: 'Courier New'
      }}>
        {/* Header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #0a0a0a', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 10, letterSpacing: '0.12em', opacity: 0.5 }}>"SELECTION"</div>
            <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: '0.12em' }}>CART — {items.length}</div>
          </div>
          <button onClick={closeCart} style={{ background: 'none', border: 'none', fontSize: 20, lineHeight: 1 }}>×</button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '0 24px' }}>
          {items.length === 0 ? (
            <div style={{ padding: '60px 0', textAlign: 'center', opacity: 0.4, fontSize: 11, letterSpacing: '0.1em' }}>
              YOUR CART IS EMPTY
            </div>
          ) : items.map(item => (
            <div key={`${item.product.id}-${item.size}`} style={{ padding: '20px 0', borderBottom: '1px solid #e8e8e8' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <div>
                  <div style={{ fontSize: 10, opacity: 0.5, letterSpacing: '0.1em' }}>{item.product.tag}</div>
                  <div style={{ fontSize: 12, letterSpacing: '0.08em', fontWeight: 700 }}>{item.product.name}</div>
                  <div style={{ fontSize: 10, opacity: 0.5, marginTop: 2 }}>SIZE: {item.size}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>£{(item.product.price * item.quantity).toFixed(0)}</div>
                  <div style={{ fontSize: 10, opacity: 0.5 }}>£{item.product.price} ea</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #0a0a0a', gap: 0 }}>
                  <button onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)} style={{ background: 'none', border: 'none', width: 28, height: 28, fontSize: 14 }}>−</button>
                  <span style={{ fontSize: 11, width: 24, textAlign: 'center' }}>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)} style={{ background: 'none', border: 'none', width: 28, height: 28, fontSize: 14 }}>+</button>
                </div>
                <button onClick={() => removeItem(item.product.id, item.size)} style={{ background: 'none', border: 'none', fontSize: 10, letterSpacing: '0.1em', opacity: 0.4, textDecoration: 'underline' }}>REMOVE</button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding: '20px 24px', borderTop: '1px solid #0a0a0a' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <span style={{ fontSize: 11, letterSpacing: '0.1em', opacity: 0.5 }}>SUBTOTAL</span>
              <span style={{ fontSize: 15, fontWeight: 700 }}>£{total().toFixed(0)}</span>
            </div>
            <div style={{ fontSize: 10, opacity: 0.4, marginBottom: 16, letterSpacing: '0.06em' }}>
              Shipping and taxes calculated at checkout
            </div>
            <Link href="/checkout" onClick={closeCart}>
              <button style={{
                width: '100%', background: '#0a0a0a', color: '#fafafa',
                border: 'none', padding: '16px', fontSize: 11,
                letterSpacing: '0.14em', textTransform: 'uppercase', fontFamily: 'Courier New'
              }}>
                PROCEED TO CHECKOUT →
              </button>
            </Link>
          </div>
        )}
      </div>
    </>
  )
}
