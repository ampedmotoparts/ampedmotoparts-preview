import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react'
import './App.css'

const products = [
  {
    id: 1,
    name: 'Carbon Fiber Fender',
    category: 'Body',
    price: 89,
    oldPrice: 109,
    badge: 'Bestseller',
    image: `${import.meta.env.BASE_URL}part-carbon.svg`,
  },
  {
    id: 2,
    name: 'High-Torque Motor Kit',
    category: 'Performance',
    price: 349,
    badge: 'New',
    image: `${import.meta.env.BASE_URL}part-motor.svg`,
  },
  {
    id: 3,
    name: 'Redline Brake Rotor',
    category: 'Brakes',
    price: 124,
    image: `${import.meta.env.BASE_URL}part-brake.svg`,
  },
  {
    id: 4,
    name: 'Tech 5 Alloy Rims',
    category: 'Wheels',
    price: 299,
    oldPrice: 329,
    badge: 'Sale',
    image: `${import.meta.env.BASE_URL}part-rims.svg`,
  },
]

const categories = ['All', 'Performance', 'Brakes', 'Wheels', 'Body']

function App() {
  const [currentPage, setCurrentPage] = useState(() =>
    window.location.hash === '#/about' ? 'about' : 'home',
  )
  const [activeCategory, setActiveCategory] = useState('All')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handlePageChange = () => {
      setCurrentPage(window.location.hash === '#/about' ? 'about' : 'home')
      setMenuOpen(false)
    }

    window.addEventListener('hashchange', handlePageChange)
    return () => window.removeEventListener('hashchange', handlePageChange)
  }, [])

  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch =
        activeCategory === 'All' || product.category === activeCategory
      const searchMatch = product.name
        .toLowerCase()
        .includes(search.toLowerCase())
      return categoryMatch && searchMatch
    })
  }, [activeCategory, search])

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  const addToCart = (product) => {
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id)
      if (existing) {
        return items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }
      return [...items, { ...product, quantity: 1 }]
    })
    setCartOpen(true)
  }

  const updateQuantity = (id, change) => {
    setCart((items) =>
      items
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  return (
    <div className="store">
      <div className="announcement">
        <span>Free shipping on orders over $150</span>
        <span className="announcement-right">US &nbsp;|&nbsp; USD</span>
      </div>

      <header className="header">
        <button
          className="icon-button menu-button"
          aria-label="Open menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <a className="brand" href="#/" aria-label="ampedmotoparts home">
          <span className="brand-mark">AMPED</span>
          <span className="brand-sub">MOTOPARTS</span>
        </a>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#shop">Shop <ChevronDown size={14} /></a>
          <a href="#parts">Parts</a>
          <a href="#/about" aria-current={currentPage === 'about' ? 'page' : undefined}>About</a>
        </nav>

        <div className="header-actions">
          <button
            className="icon-button"
            aria-label="Search"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <Search size={21} />
          </button>
          <button
            className="cart-button"
            aria-label={`Cart with ${cartCount} items`}
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag size={21} />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
        </div>

        {searchOpen && (
          <div className="search-bar">
            <Search size={18} />
            <input
              autoFocus
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search parts..."
            />
            <button aria-label="Close search" onClick={() => setSearchOpen(false)}>
              <X size={18} />
            </button>
          </div>
        )}
      </header>

      <main>
        {currentPage === 'about' ? (
          <section
            className="about-page"
            style={{
              '--hero-image': `url("${import.meta.env.BASE_URL}hero-photo-hq.jpg")`,
            }}
          >
            <article className="about-story">
              <p className="eyebrow">AmpedMotoParts</p>
              <h1>Our Story</h1>
              <p>
                Founded by blocksflyerben in 2026, this is AmpedMotoParts. We
                started as a company trying to find a cheaper way for E-Moto
                riders in the U.S to get modifications such as Front Plates,
                Motor Covers, Tires, Brakes, and so much more. When I was
                getting into the E-Moto scene, I noticed that parts for bikes
                were way too expensive, so I started AmpedMotoParts as a cheaper
                gateway into E-Moto mods. Hope you enjoy the products and sub to
                blocksflyerben on youtube!
              </p>
            </article>
          </section>
        ) : (
          <>
        <section
          className="hero"
          style={{
            '--hero-image': `url("${import.meta.env.BASE_URL}hero-photo-hq.jpg")`,
          }}
        >
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow">Built for the next line</p>
            <h1>OWN THE<br />OFF-ROAD.</h1>
            <p className="hero-copy">
              Precision electric dirt bike parts engineered for more power,
              sharper control, and harder rides.
            </p>
            <a className="primary-button" href="#shop">
              Shop performance <ArrowRight size={18} />
            </a>
          </div>
          <div className="hero-stat">
            <span>01</span>
            <div>
              <strong>FRAME</strong>
              <small>STRENGTH / LIGHTNESS</small>
            </div>
          </div>
        </section>

        <section className="benefits" aria-label="Store benefits">
          <div><strong>Fast shipping</strong><span>Dispatches in 1–2 days</span></div>
          <div><strong>Built to race</strong><span>Tested in real conditions</span></div>
          <div><strong>Expert support</strong><span>Parts fitment guidance</span></div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <div>
              <p className="eyebrow dark">The essentials</p>
              <h2>Top-rated parts</h2>
            </div>
            <a href="#shop">View all <ArrowRight size={16} /></a>
          </div>

          <div className="category-tabs" aria-label="Product categories">
            {categories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? 'active' : ''}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  {product.badge && <span className="badge">{product.badge}</span>}
                  <img src={product.image} alt={product.name} />
                  <button
                    className="quick-add"
                    aria-label={`Add ${product.name} to cart`}
                    onClick={() => addToCart(product)}
                  >
                    <Plus size={20} />
                  </button>
                </div>
                <div className="product-info">
                  <p>{product.category}</p>
                  <h3>{product.name}</h3>
                  <div className="product-bottom">
                    <div className="price">
                      <strong>${product.price}</strong>
                      {product.oldPrice && <del>${product.oldPrice}</del>}
                    </div>
                    <div className="rating" aria-label="4.9 out of 5 stars">
                      <Star size={13} fill="currentColor" /> 4.9
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="feature-section" id="parts">
          <div className="feature-image">
            <img
              src={`${import.meta.env.BASE_URL}hero-photo-hq.jpg`}
              alt="Electric dirt bike parked on snow at sunset"
            />
          </div>
          <div className="feature-content">
            <p className="eyebrow dark">No compromises</p>
            <h2>Engineered to<br />go further.</h2>
            <p>
              Every part is developed with riders, tested under pressure,
              and made to outperform the terrain.
            </p>
            <a className="text-link" href="#shop">
              Explore the collection <ArrowRight size={17} />
            </a>
          </div>
        </section>
          </>
        )}
      </main>

      {cartOpen && (
        <>
          <button
            className="cart-backdrop"
            aria-label="Close cart"
            onClick={() => setCartOpen(false)}
          />
          <aside className="cart-drawer" aria-label="Shopping cart">
            <div className="cart-header">
              <h2>Your cart <span>({cartCount})</span></h2>
              <button aria-label="Close cart" onClick={() => setCartOpen(false)}>
                <X size={22} />
              </button>
            </div>
            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <ShoppingBag size={38} />
                  <p>Your cart is empty.</p>
                  <button onClick={() => setCartOpen(false)}>Keep shopping</button>
                </div>
              ) : (
                cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt="" />
                    <div className="cart-item-details">
                      <p>{item.category}</p>
                      <h3>{item.name}</h3>
                      <strong>${item.price}</strong>
                      <div className="quantity">
                        <button onClick={() => updateQuantity(item.id, -1)}>
                          <Minus size={14} />
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)}>
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="cart-footer">
                <div><span>Subtotal</span><strong>${cartTotal}</strong></div>
                <p>Shipping and taxes calculated at checkout</p>
                <button className="checkout-button">Checkout</button>
              </div>
            )}
          </aside>
        </>
      )}
    </div>
  )
}

export default App
