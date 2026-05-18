import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const {
    cart, isOpen, setIsOpen,
    increaseQty, decreaseQty, removeItem, clearCart,
    totalQty, totalPrice,
    placeOrder, orderLoading, orderError,
  } = useCart()

  const [note, setNote]       = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const close = () => { setIsOpen(false); setSuccess(false) }

  const handleCheckout = async () => {
    if (!cart.length) return
    try {
      await placeOrder(note)
      setNote('')
      setSuccess(true)
      setTimeout(() => { setSuccess(false); close() }, 2500)
    } catch {
      // orderError is set in context
    }
  }

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-[1100] pointer-events-none"
        style={{
          background: 'rgba(26,18,8,0.55)',
          backdropFilter: 'blur(3px)',
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'all' : 'none',
          transition: 'opacity 0.3s',
        }}
        onClick={close}
      />

      {/* Drawer */}
      <div
        className="fixed top-0 right-0 h-screen z-[1200] flex flex-col"
        style={{
          width: '390px',
          maxWidth: '100vw',
          background: 'var(--warm-white)',
          boxShadow: '-8px 0 40px rgba(26,18,8,0.25)',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.35s cubic-bezier(0.25,0.46,0.45,0.94)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 flex-shrink-0 border-b-2"
          style={{ background: 'var(--dark)', borderColor: 'var(--gold)' }}>
          <h3 className="font-playfair text-[1.3rem] font-bold" style={{ color: 'var(--cream)' }}>Your Order</h3>
          <button onClick={close}
            className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer bg-transparent border-0 text-[1.1rem] transition-all duration-200"
            style={{ color: 'rgba(245,239,224,0.6)' }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--gold)'; e.currentTarget.style.background = 'rgba(201,146,42,0.1)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(245,239,224,0.6)'; e.currentTarget.style.background = 'transparent' }}>
            ✕
          </button>
        </div>

        {/* Success screen */}
        {success ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 gap-4">
            <div style={{ fontSize: '3rem' }}>🎉</div>
            <p className="font-playfair text-xl font-bold" style={{ color: 'var(--dark)' }}>Order placed!</p>
            <p className="text-sm" style={{ color: 'var(--light-text)' }}>Your order has been saved. We'll have it ready shortly.</p>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4" style={{ scrollbarWidth: 'thin' }}>
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-3 py-16">
                  <div style={{ fontSize: '3.5rem', opacity: 0.45 }}>🛒</div>
                  <p className="font-playfair text-[1.1rem]" style={{ color: 'var(--dark)' }}>Your cart is empty</p>
                  <span className="text-[0.88rem]" style={{ color: 'var(--light-text)' }}>Add some dishes from the menu!</span>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.name} className="flex items-center gap-3.5 py-3.5 border-b"
                    style={{ borderColor: 'rgba(201,146,42,0.12)' }}>
                    <div className="flex-1 min-w-0">
                      <div className="font-playfair text-[0.95rem] font-bold overflow-hidden text-ellipsis whitespace-nowrap"
                        style={{ color: 'var(--dark)' }}>{item.name}</div>
                      <div className="text-[0.82rem] font-semibold mt-0.5" style={{ color: 'var(--gold)' }}>
                        ${(item.price * item.qty).toFixed(2)}{' '}
                        <span className="font-normal" style={{ color: 'var(--light-text)' }}>(${item.price.toFixed(2)} ea)</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {['−', '+'].map((sym, i) => (
                        <button key={sym}
                          onClick={() => i === 0 ? decreaseQty(item.name) : increaseQty(item.name)}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-base font-bold cursor-pointer transition-all duration-150"
                          style={{ border: '1.5px solid rgba(201,146,42,0.4)', background: 'white', color: 'var(--dark)' }}
                          onMouseEnter={e => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.color = 'white' }}
                          onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = 'var(--dark)' }}>
                          {sym}
                        </button>
                      ))}
                      <span className="font-condensed text-[1.05rem] font-bold min-w-[18px] text-center"
                        style={{ color: 'var(--dark)' }}>{item.qty}</span>
                    </div>
                    <button onClick={() => removeItem(item.name)}
                      className="bg-transparent border-0 cursor-pointer text-base p-1 rounded transition-colors duration-150 flex-shrink-0"
                      style={{ color: 'rgba(184,74,30,0.45)' }}
                      onMouseEnter={e => e.currentTarget.style.color = 'var(--rust)'}
                      onMouseLeave={e => e.currentTarget.style.color = 'rgba(184,74,30,0.45)'}>
                      🗑️
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="px-6 pt-4 pb-6 flex-shrink-0 border-t-2"
                style={{ background: 'white', borderColor: 'rgba(201,146,42,0.2)' }}>

                {/* Note input */}
                <textarea
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  placeholder="Add a note (allergies, special requests…)"
                  rows={2}
                  className="w-full text-sm rounded-sm mb-4 p-2.5 resize-none"
                  style={{
                    border: '1.5px solid rgba(201,146,42,0.2)',
                    fontFamily: 'Barlow, sans-serif',
                    color: 'var(--dark)',
                    outline: 'none',
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--gold)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(201,146,42,0.2)'}
                />

                <div className="flex justify-between text-[0.9rem] mb-2" style={{ color: 'var(--light-text)' }}>
                  <span>Subtotal</span><span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-playfair text-[1.2rem] font-bold pt-3 mb-4 border-t"
                  style={{ color: 'var(--dark)', borderColor: 'rgba(201,146,42,0.15)' }}>
                  <span>Total</span>
                  <span style={{ color: 'var(--gold)' }}>${totalPrice.toFixed(2)}</span>
                </div>

                {/* API error */}
                {orderError && (
                  <p className="text-xs mb-3 text-center font-semibold" style={{ color: 'var(--rust)' }}>
                    ⚠ {orderError}
                  </p>
                )}

                <button onClick={handleCheckout} disabled={orderLoading}
                  className="w-full py-3.5 mb-2.5 rounded-sm font-barlow text-[0.82rem] font-bold tracking-[0.15em] uppercase border-0 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ background: 'var(--dark)', color: 'var(--gold)' }}
                  onMouseEnter={e => { if (!orderLoading) e.currentTarget.style.background = 'var(--rust)' }}
                  onMouseLeave={e => e.currentTarget.style.background = 'var(--dark)'}>
                  {orderLoading ? 'Placing Order…' : 'Place Order'}
                </button>

                <button onClick={clearCart}
                  className="w-full py-2.5 rounded-sm font-barlow text-[0.75rem] font-bold tracking-[0.12em] uppercase bg-transparent cursor-pointer transition-all duration-200"
                  style={{ border: '1.5px solid rgba(184,74,30,0.3)', color: 'var(--rust)' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--rust)'; e.currentTarget.style.color = 'white' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--rust)' }}>
                  Clear Cart
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  )
}
