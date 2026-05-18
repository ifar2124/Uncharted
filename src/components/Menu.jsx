import { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext'
import { menuApi } from '../api'

const TABS = [
  { id: 'starters', label: 'Starters' },
  { id: 'mains',    label: 'Mains' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'drinks',   label: 'Drinks' },
]

function MenuCard({ item }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addToCart(item._id, item.name, item.price)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <div
      className="bg-white rounded-sm overflow-hidden transition-all duration-200 hover:-translate-y-1"
      style={{ border: '1px solid rgba(201,146,42,0.15)' }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = '0 12px 30px rgba(26,18,8,0.1)'}
      onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
    >
      <img
        src={item.img}
        alt={item.name}
        className="w-full object-cover block"
        style={{ aspectRatio: '16/9', background: '#2C1F0E' }}
        loading="lazy"
      />
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div className="font-playfair text-[1.05rem] font-bold" style={{ color: 'var(--dark)' }}>
            {item.name}
          </div>
          <div className="font-condensed text-[1.15rem] font-bold ml-4 whitespace-nowrap" style={{ color: 'var(--gold)' }}>
            ${item.price}
          </div>
        </div>
        <div className="text-[0.72rem] font-semibold tracking-[0.1em] uppercase mb-1" style={{ color: 'var(--rust)' }}>
          <span className="mr-1">{item.flag}</span>{item.origin}
        </div>
        <div className="text-[0.88rem] leading-[1.6]" style={{ color: 'var(--light-text)' }}>
          {item.desc}
        </div>
        {item.tag && (
          <span
            className="inline-block mt-3 text-[0.68rem] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded-sm"
            style={{ background: 'rgba(61,90,62,0.1)', color: 'var(--moss)' }}
          >
            {item.tag}
          </span>
        )}
        <button
          onClick={handleAdd}
          className="block w-full mt-4 py-2.5 rounded-sm text-[0.75rem] font-bold tracking-[0.12em] uppercase cursor-pointer border-0 transition-all duration-200 hover:-translate-y-0.5"
          style={{ background: added ? 'var(--moss)' : 'var(--dark)', color: added ? 'white' : 'var(--gold)' }}
        >
          {added ? '✓ Added!' : '+ Add to Cart'}
        </button>
      </div>
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-sm overflow-hidden" style={{ border: '1px solid rgba(201,146,42,0.15)' }}>
      <div className="w-full animate-pulse" style={{ aspectRatio: '16/9', background: '#e8e0d0' }} />
      <div className="p-5 flex flex-col gap-3">
        <div className="h-4 rounded animate-pulse" style={{ background: '#e8e0d0', width: '60%' }} />
        <div className="h-3 rounded animate-pulse" style={{ background: '#e8e0d0', width: '40%' }} />
        <div className="h-3 rounded animate-pulse" style={{ background: '#e8e0d0', width: '90%' }} />
        <div className="h-3 rounded animate-pulse" style={{ background: '#e8e0d0', width: '75%' }} />
        <div className="h-9 rounded-sm animate-pulse mt-2" style={{ background: '#e8e0d0' }} />
      </div>
    </div>
  )
}

export default function Menu() {
  const [activeTab, setActiveTab] = useState('starters')
  // Cache all categories so we only fetch each once
  const [menuCache, setMenuCache] = useState({})
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState(null)

  useEffect(() => {
    if (menuCache[activeTab]) return   // already fetched
    setLoading(true)
    setError(null)
    menuApi.getAll(activeTab)
      .then(res => setMenuCache(prev => ({ ...prev, [activeTab]: res.data })))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [activeTab])

  const items = menuCache[activeTab] || []

  return (
    <section id="menu" className="py-24 px-8" style={{ background: 'var(--cream)' }}>
      <div className="max-w-[1100px] mx-auto">
        <div className="font-condensed text-[0.72rem] font-bold tracking-[0.3em] uppercase mb-3" style={{ color: 'var(--gold)' }}>
          Culinary Passport
        </div>
        <h2 className="font-playfair font-bold leading-[1.15]" style={{ fontSize: 'clamp(2rem,5vw,3.2rem)', color: 'var(--dark)' }}>
          Our <em style={{ color: 'var(--rust)' }}>Menu</em>
        </h2>
        <div className="divider" />

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-12">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className="font-barlow text-[0.78rem] font-bold tracking-[0.12em] uppercase px-5 py-2.5 rounded-sm cursor-pointer transition-all duration-200 border-2"
              style={
                activeTab === t.id
                  ? { background: 'var(--dark)', color: 'var(--gold)', borderColor: 'var(--dark)' }
                  : { background: 'transparent', color: 'var(--light-text)', borderColor: 'transparent' }
              }
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Error state */}
        {error && (
          <div className="text-center py-16">
            <p className="font-playfair text-xl mb-3" style={{ color: 'var(--rust)' }}>
              Couldn't load menu items
            </p>
            <p className="text-sm mb-6" style={{ color: 'var(--light-text)' }}>{error}</p>
            <button
              onClick={() => { setMenuCache({}); setError(null) }}
              className="px-6 py-2.5 rounded-sm text-sm font-bold tracking-wider uppercase cursor-pointer border-0"
              style={{ background: 'var(--dark)', color: 'var(--gold)' }}
            >
              Retry
            </button>
          </div>
        )}

        {/* Grid */}
        {!error && (
          <div className="grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
            {loading
              ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
              : items.map(item => <MenuCard key={item._id} item={item} />)
            }
          </div>
        )}
      </div>
    </section>
  )
}
