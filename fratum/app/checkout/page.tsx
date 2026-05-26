'use client'
import { useState } from 'react'
import { useCartStore } from '@/lib/store'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

type Field = { label: string, name: string, type?: string, span?: boolean }

const fields: Field[] = [
  { label: 'FIRST NAME', name: 'firstName' },
  { label: 'LAST NAME', name: 'lastName' },
  { label: 'EMAIL ADDRESS', name: 'email', type: 'email', span: true },
  { label: 'ADDRESS LINE 1', name: 'address1', span: true },
  { label: 'CITY', name: 'city' },
  { label: 'POSTCODE', name: 'postcode' },
  { label: 'COUNTRY', name: 'country' },
  { label: 'PHONE', name: 'phone' },
]

const cardFields: Field[] = [
  { label: 'CARD NUMBER', name: 'cardNumber', span: true },
  { label: 'NAME ON CARD', name: 'cardName', span: true },
  { label: 'EXPIRY (MM/YY)', name: 'expiry' },
  { label: 'CVV', name: 'cvv' },
]

export default function CheckoutPage() {
  const { items, total, count } = useCartStore()
  const router = useRouter()
  const [step, setStep] = useState<'info' | 'payment' | 'confirmed'>('info')
  const [form, setForm] = useState<Record<string, string>>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  if (items.length === 0 && step !== 'confirmed') return (
    <div style={{ fontFamily: 'Courier New', padding: '80px 24px', textAlign: 'center' }}>
      <div style={{ fontSize: 10, opacity: 0.4, letterSpacing: '0.14em', marginBottom: 16 }}>"EMPTY"</div>
      <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>YOUR CART IS EMPTY</div>
      <Link href="/shop">
        <button style={{ background: '#0a0a0a', color: '#fafafa', border: 'none', padding: '14px 28px', fontSize: 11, letterSpacing: '0.14em', fontFamily: 'Courier New' }}>
          RETURN TO SHOP →
        </button>
      </Link>
    </div>
  )

  if (step === 'confirmed') return (
    <div style={{ fontFamily: 'Courier New', padding: '80px 24px', maxWidth: 560, margin: '0 auto', textAlign: 'center' }}>
      <div style={{ fontSize: 10, opacity: 0.4, letterSpacing: '0.14em', marginBottom: 16 }}>"CONFIRMED"</div>
      <div style={{ fontSize: 36, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 8 }}>ORDER PLACED</div>
      <div style={{ fontSize: 11, opacity: 0.5, marginBottom: 40, lineHeight: 1.7 }}>
        Thank you for your order. A confirmation email will be sent to {form.email || 'your inbox'}.
      </div>
      <div style={{ border: '1px solid #0a0a0a', padding: 32, marginBottom: 32, textAlign: 'left' }}>
        <div style={{ fontSize: 9, opacity: 0.4, letterSpacing: '0.14em', marginBottom: 16 }}>"ORDER SUMMARY"</div>
        {items.map(item => (
          <div key={`${item.product.id}-${item.size}`} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 10 }}>
            <span>{item.product.name} — {item.size} × {item.quantity}</span>
            <span>£{(item.product.price * item.quantity).toFixed(0)}</span>
          </div>
        ))}
        <div style={{ borderTop: '1px solid #e8e8e8', marginTop: 16, paddingTop: 16, display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
          <span>TOTAL</span>
          <span>£{total().toFixed(0)}</span>
        </div>
      </div>
      <Link href="/shop">
        <button style={{ background: '#0a0a0a', color: '#fafafa', border: 'none', padding: '14px 28px', fontSize: 11, letterSpacing: '0.14em', fontFamily: 'Courier New' }}>
          CONTINUE SHOPPING →
        </button>
      </Link>
    </div>
  )

  return (
    <div style={{ fontFamily: 'Courier New', minHeight: '100vh' }}>
      <div style={{ padding: '24px', borderBottom: '1px solid #e8e8e8', fontSize: 10, opacity: 0.4, letterSpacing: '0.1em' }}>
        <Link href="/">HOME</Link> / <Link href="/shop">SHOP</Link> / CHECKOUT
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', minHeight: 'calc(100vh - 100px)' }}>
        {/* Left: Form */}
        <div style={{ padding: '40px 48px', borderRight: '1px solid #0a0a0a' }}>
          {/* Steps */}
          <div style={{ display: 'flex', gap: 0, marginBottom: 40 }}>
            {(['info', 'payment'] as const).map((s, i) => (
              <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{
                  fontSize: 10, letterSpacing: '0.1em', padding: '6px 16px',
                  background: step === s ? '#0a0a0a' : 'none',
                  color: step === s ? '#fafafa' : '#0a0a0a',
                  border: '1px solid #0a0a0a',
                  borderRight: i === 0 ? 'none' : '1px solid #0a0a0a'
                }}>
                  {s === 'info' ? '01 INFORMATION' : '02 PAYMENT'}
                </div>
              </div>
            ))}
          </div>

          {step === 'info' && (
            <>
              <div style={{ fontSize: 10, opacity: 0.4, letterSpacing: '0.14em', marginBottom: 4 }}>"DELIVERY"</div>
              <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '0.06em', marginBottom: 32 }}>SHIPPING INFORMATION</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 32 }}>
                {fields.map(f => (
                  <div key={f.name} style={{ gridColumn: f.span ? 'span 2' : 'span 1' }}>
                    <label style={{ fontSize: 9, letterSpacing: '0.12em', opacity: 0.5, display: 'block', marginBottom: 6 }}>{f.label}</label>
                    <input name={f.name} type={f.type || 'text'} onChange={handleChange} style={{
                      width: '100%', border: '1px solid #0a0a0a', background: 'none',
                      padding: '12px', fontSize: 11, fontFamily: 'Courier New', outline: 'none', letterSpacing: '0.04em'
                    }} />
                  </div>
                ))}
              </div>
              <button onClick={() => setStep('payment')} style={{
                background: '#0a0a0a', color: '#fafafa', border: 'none',
                padding: '16px 32px', fontSize: 11, letterSpacing: '0.14em', fontFamily: 'Courier New'
              }}>
                CONTINUE TO PAYMENT →
              </button>
            </>
          )}

          {step === 'payment' && (
            <>
              <div style={{ fontSize: 10, opacity: 0.4, letterSpacing: '0.14em', marginBottom: 4 }}>"PAYMENT"</div>
              <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '0.06em', marginBottom: 8 }}>PAYMENT DETAILS</div>
              <div style={{ fontSize: 10, opacity: 0.4, marginBottom: 32, letterSpacing: '0.06em' }}>
                This is a demo checkout. No real transaction will occur.
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 32 }}>
                {cardFields.map(f => (
                  <div key={f.name} style={{ gridColumn: f.span ? 'span 2' : 'span 1' }}>
                    <label style={{ fontSize: 9, letterSpacing: '0.12em', opacity: 0.5, display: 'block', marginBottom: 6 }}>{f.label}</label>
                    <input name={f.name} type="text" onChange={handleChange} placeholder={f.name === 'cardNumber' ? '•••• •••• •••• ••••' : ''} style={{
                      width: '100%', border: '1px solid #0a0a0a', background: 'none',
                      padding: '12px', fontSize: 11, fontFamily: 'Courier New', outline: 'none', letterSpacing: '0.04em'
                    }} />
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button onClick={() => setStep('info')} style={{
                  background: 'none', color: '#0a0a0a', border: '1px solid #0a0a0a',
                  padding: '16px 24px', fontSize: 11, letterSpacing: '0.14em', fontFamily: 'Courier New'
                }}>
                  ← BACK
                </button>
                <button onClick={() => setStep('confirmed')} style={{
                  background: '#0a0a0a', color: '#fafafa', border: 'none', flex: 1,
                  padding: '16px 24px', fontSize: 11, letterSpacing: '0.14em', fontFamily: 'Courier New'
                }}>
                  PLACE ORDER — £{total().toFixed(0)} →
                </button>
              </div>
            </>
          )}
        </div>

        {/* Right: Summary */}
        <div style={{ padding: '40px 32px', background: '#f5f5f5' }}>
          <div style={{ fontSize: 10, opacity: 0.4, letterSpacing: '0.14em', marginBottom: 4 }}>"SUMMARY"</div>
          <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.1em', marginBottom: 24 }}>ORDER SUMMARY</div>

          {items.map(item => (
            <div key={`${item.product.id}-${item.size}`} style={{ paddingBottom: 16, marginBottom: 16, borderBottom: '1px solid #e0e0e0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em' }}>{item.product.name}</div>
                <div style={{ fontSize: 12, fontWeight: 700 }}>£{(item.product.price * item.quantity).toFixed(0)}</div>
              </div>
              <div style={{ fontSize: 10, opacity: 0.5 }}>SIZE: {item.size} &nbsp;·&nbsp; QTY: {item.quantity}</div>
            </div>
          ))}

          <div style={{ paddingTop: 8 }}>
            {[
              { label: 'SUBTOTAL', value: `£${total().toFixed(0)}` },
              { label: 'SHIPPING', value: total() >= 150 ? 'FREE' : '£6.99' },
              { label: 'TAX', value: 'INCL.' }
            ].map(row => (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, opacity: 0.6, marginBottom: 8 }}>
                <span>{row.label}</span><span>{row.value}</span>
              </div>
            ))}
            <div style={{ borderTop: '1px solid #0a0a0a', paddingTop: 12, marginTop: 12, display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 14 }}>
              <span>TOTAL</span>
              <span>£{(total() + (total() >= 150 ? 0 : 6.99)).toFixed(0)}</span>
            </div>
          </div>

          <div style={{ marginTop: 32, border: '1px solid #e0e0e0', padding: 16 }}>
            <div style={{ fontSize: 9, opacity: 0.5, letterSpacing: '0.1em', marginBottom: 8 }}>PROMO CODE</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input placeholder="ENTER CODE" style={{
                flex: 1, border: '1px solid #ccc', background: 'none', padding: '10px',
                fontSize: 10, fontFamily: 'Courier New', outline: 'none', letterSpacing: '0.06em'
              }} />
              <button style={{ background: '#0a0a0a', color: '#fafafa', border: 'none', padding: '10px 16px', fontSize: 10, letterSpacing: '0.1em', fontFamily: 'Courier New' }}>
                APPLY
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
