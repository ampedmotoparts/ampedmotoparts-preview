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
    name: 'Metal Motor Cover For Yozma',
    category: 'Body',
    collections: ['yozma'],
    price: 30,
    image: `${import.meta.env.BASE_URL}yozma-motor-cover-black.png`,
    variants: [
      {
        name: 'Black',
        image: `${import.meta.env.BASE_URL}yozma-motor-cover-black.png`,
      },
      {
        name: 'Chrome',
        image: `${import.meta.env.BASE_URL}yozma-motor-cover-chrome.png`,
      },
    ],
  },
  {
    id: 2,
    name: 'Yozma IN10 Footlocks',
    category: 'Body',
    collections: ['yozma'],
    price: 55,
    image: `${import.meta.env.BASE_URL}yozma-in10-footlocks-chrome.png`,
    variants: [
      {
        name: 'Chrome',
        image: `${import.meta.env.BASE_URL}yozma-in10-footlocks-chrome.png`,
      },
      {
        name: 'Black',
        image: `${import.meta.env.BASE_URL}yozma-in10-footlocks-black.png`,
      },
    ],
  },
  {
    id: 3,
    name: 'Ultra Bee Brakes For Yozma IN10',
    category: 'Brakes',
    collections: ['yozma'],
    price: 190,
    image: `${import.meta.env.BASE_URL}yozma-ultra-bee-brakes.png`,
  },
  {
    id: 4,
    name: 'Yozma IN10 Supermoto Tires',
    category: 'Wheels',
    collections: ['yozma'],
    price: 250,
    image: `${import.meta.env.BASE_URL}yozma-in10-supermoto-black.png`,
    variants: [
      {
        name: 'Black',
        image: `${import.meta.env.BASE_URL}yozma-in10-supermoto-black.png`,
      },
      {
        name: 'Chrome',
        image: `${import.meta.env.BASE_URL}yozma-in10-supermoto-chrome.png`,
      },
    ],
  },
  {
    id: 5,
    name: 'Ultra Bee OEM Brakes For E-Ride Pro',
    category: 'Brakes',
    collections: ['eride-pro'],
    price: 250,
    image: `${import.meta.env.BASE_URL}eride-pro-ultra-bee-oem-brakes.png`,
  },
  {
    id: 6,
    name: 'Ventus Controller Cover - Fits Surron LBX, Falcon Bikes, E-Ride Pro',
    category: 'Body',
    collections: ['79bike-falcon', 'eride-pro'],
    price: 65,
    image: `${import.meta.env.BASE_URL}ventus-controller-cover.png`,
  },
  {
    id: 7,
    name: 'Motor Cover For 79Bike, Surron LBX, E-Ride Pro',
    category: 'Body',
    collections: ['79bike-falcon', 'eride-pro', 'surron-lbx'],
    price: 60,
    image: `${import.meta.env.BASE_URL}motor-cover-79bike-surron-eride-pro.png`,
    variants: [
      {
        name: 'Black',
        image: `${import.meta.env.BASE_URL}motor-cover-79bike-surron-eride-pro-black.png`,
      },
      {
        name: 'Chrome',
        image: `${import.meta.env.BASE_URL}motor-cover-79bike-surron-eride-pro-chrome.png`,
      },
    ],
  },
]

const categories = ['All', 'Brakes', 'Wheels', 'Body']

function getCurrentPage() {
  const hash = window.location.hash.slice(1)
  if (hash === '/about') return 'about'
  if (hash === '/shop') return 'shop'
  if (hash === '/brand/yozma') return 'brand:yozma'
  if (hash === '/brand/eride-pro') return 'brand:eride-pro'
  if (hash === '/brand/79bike-falcon') return 'brand:79bike-falcon'

  const productMatch = hash.match(/^\/product\/(\d+)$/)
  return productMatch ? `product:${productMatch[1]}` : 'home'
}

function ProductGrid({ products: listedProducts, openProduct, addToCart }) {
  return (
    <div className="product-grid">
      {listedProducts.map((product) => (
        <article className="product-card" key={product.id}>
          <div className="product-media">
            <button
              className="product-image"
              aria-label={`View ${product.name}`}
              onClick={() => openProduct(product)}
            >
              {product.badge && <span className="badge">{product.badge}</span>}
              <img src={product.image} alt="" />
            </button>
            <button
              className="quick-add"
              aria-label={`Add ${product.name} to cart`}
              onClick={() => addToCart(product)}
            >
              <Plus size={20} />
            </button>
          </div>
          <div
            className="product-info"
            role="button"
            tabIndex={0}
            aria-label={`View ${product.name}`}
            onClick={() => openProduct(product)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                openProduct(product)
              }
            }}
          >
            <p>{product.category}</p>
            <h3>{product.name}</h3>
            <div className="product-bottom">
              <div className="price">
                <strong>${product.price}</strong>
                {product.oldPrice && <del>${product.oldPrice}</del>}
              </div>
              {product.rating && (
                <div className="rating" aria-label="4.9 out of 5 stars">
                  <Star size={13} fill="currentColor" /> 4.9
                </div>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

function getDefaultFinish(page) {
  const productMatch = page.match(/^product:(\d+)$/)
  const product = products.find(
    (item) => item.id === Number(productMatch?.[1]),
  )
  return product?.variants?.[0]?.name ?? ''
}

function App() {
  const [currentPage, setCurrentPage] = useState(getCurrentPage)
  const [activeCategory, setActiveCategory] = useState('All')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [selectedFinish, setSelectedFinish] = useState(() =>
    getDefaultFinish(getCurrentPage()),
  )
  const [searchOpen, setSearchOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handlePageChange = () => {
      const page = getCurrentPage()
      setCurrentPage(page)
      setSelectedFinish(getDefaultFinish(page))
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
  const topRatedProducts = [
    products.find((product) => product.id === 1),
    products.find((product) => product.id === 2),
    products.find((product) => product.id === 4),
    products.find((product) => product.id === 7),
  ].filter(Boolean)
  const topRatedVisibleProducts = visibleProducts.filter((product) =>
    topRatedProducts.includes(product),
  )
  const yozmaProducts = products.filter((product) =>
    product.collections.includes('yozma'),
  )
  const erideProProducts = products.filter((product) =>
    product.collections.includes('eride-pro'),
  )
  const falconProducts = products.filter((product) =>
    product.collections.includes('79bike-falcon'),
  )

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )
  const productPageId = currentPage.startsWith('product:')
    ? Number(currentPage.slice('product:'.length))
    : null
  const currentProduct = products.find((product) => product.id === productPageId)
  const selectedVariant = currentProduct?.variants?.find(
    (variant) => variant.name === selectedFinish,
  )

  const addToCart = (product, variant = product.variants?.[0]) => {
    const cartItem = {
      ...product,
      id: variant ? `${product.id}-${variant.name}` : product.id,
      image: variant?.image ?? product.image,
      variantName: variant?.name,
    }

    setCart((items) => {
      const existing = items.find((item) => item.id === cartItem.id)
      if (existing) {
        return items.map((item) =>
          item.id === cartItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }
      return [...items, { ...cartItem, quantity: 1 }]
    })
    setCartOpen(true)
  }

  const openProduct = (product) => {
    setSelectedFinish(product.variants?.[0]?.name ?? '')
    window.location.hash = `/product/${product.id}`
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
        </a>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#/shop">Shop <ChevronDown size={14} /></a>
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
          <section className="about-page">
            <article className="about-story">
              <p className="eyebrow dark">AmpedMotoParts</p>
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
        ) : currentPage === 'shop' ? (
          <section className="collection-page">
            <nav className="product-breadcrumb" aria-label="Breadcrumb">
              <a href="#/">Home</a>
              <span aria-hidden="true">/</span>
              <span>All parts</span>
            </nav>
            <div className="collection-heading">
              <p className="eyebrow dark">Browse the collection</p>
              <h1>All parts</h1>
              <p>Explore every part and upgrade in the collection.</p>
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
            <ProductGrid
              products={visibleProducts}
              openProduct={openProduct}
              addToCart={addToCart}
            />
          </section>
        ) : currentPage === 'brand:yozma' ? (
          <section className="collection-page">
            <nav className="product-breadcrumb" aria-label="Breadcrumb">
              <a href="#/">Home</a>
              <span aria-hidden="true">/</span>
              <span>Yozma</span>
            </nav>
            <div className="collection-heading">
              <p className="eyebrow dark">Bike collection</p>
              <h1>Yozma parts</h1>
              <p>Parts and upgrades made for your Yozma.</p>
            </div>
            <ProductGrid
              products={yozmaProducts}
              openProduct={openProduct}
              addToCart={addToCart}
            />
          </section>
        ) : currentPage === 'brand:eride-pro' ? (
          <section className="collection-page">
            <nav className="product-breadcrumb" aria-label="Breadcrumb">
              <a href="#/">Home</a>
              <span aria-hidden="true">/</span>
              <span>E-Ride Pro</span>
            </nav>
            <div className="collection-heading">
              <p className="eyebrow dark">Bike collection</p>
              <h1>E-Ride Pro parts</h1>
              <p>Parts and upgrades made for your E-Ride Pro.</p>
            </div>
            <ProductGrid
              products={erideProProducts}
              openProduct={openProduct}
              addToCart={addToCart}
            />
          </section>
        ) : currentPage === 'brand:79bike-falcon' ? (
          <section className="collection-page">
            <nav className="product-breadcrumb" aria-label="Breadcrumb">
              <a href="#/">Home</a>
              <span aria-hidden="true">/</span>
              <span>79Bike Falcon</span>
            </nav>
            <div className="collection-heading">
              <p className="eyebrow dark">Bike collection</p>
              <h1>79Bike Falcon parts</h1>
              <p>Parts and upgrades for your 79Bike Falcon.</p>
            </div>
            <ProductGrid
              products={falconProducts}
              openProduct={openProduct}
              addToCart={addToCart}
            />
          </section>
        ) : currentProduct ? (
          <section className="product-detail-page">
            <nav className="product-breadcrumb" aria-label="Breadcrumb">
              <a href="#shop">Shop</a>
              <span aria-hidden="true">/</span>
              <span>{currentProduct.name}</span>
            </nav>
            <div className="product-detail-layout">
              <div className="product-detail-image">
                <img
                  src={selectedVariant?.image ?? currentProduct.image}
                  alt={
                    selectedVariant
                      ? `${currentProduct.name} - ${selectedVariant.name}`
                      : currentProduct.name
                  }
                />
              </div>
              <div className="product-detail-content">
                <p className="eyebrow dark">{currentProduct.category}</p>
                <h1>{currentProduct.name}</h1>
                <strong className="product-detail-price">${currentProduct.price}</strong>
                {currentProduct.variants && (
                  <fieldset className="finish-options">
                    <legend>Finish: <strong>{selectedFinish}</strong></legend>
                    <div>
                      {currentProduct.variants.map((variant) => (
                        <button
                          key={variant.name}
                          className={selectedFinish === variant.name ? 'selected' : ''}
                          aria-pressed={selectedFinish === variant.name}
                          onClick={() => setSelectedFinish(variant.name)}
                        >
                          {variant.name}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                )}
                <button
                  className="checkout-button product-add-button"
                  onClick={() => addToCart(currentProduct, selectedVariant)}
                >
                  Add to cart
                </button>
                <a className="text-link product-continue" href="#shop">
                  Continue shopping <ArrowRight size={17} />
                </a>
              </div>
            </div>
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

        <section className="brand-collections" aria-label="Shop by bike">
          <div className="brand-collection-grid">
            <a className="brand-collection-card" href="#/brand/yozma">
              <span className="brand-collection-copy">
                <span className="eyebrow">Shop by bike</span>
                <strong>YOZMA</strong>
                <span className="brand-collection-link">
                  Explore Yozma parts <ArrowRight size={17} />
                </span>
              </span>
            </a>
            <a className="brand-collection-card eride-pro-card" href="#/brand/eride-pro">
              <span className="brand-collection-copy">
                <span className="eyebrow">Shop by bike</span>
                <strong>E-RIDE PRO</strong>
                <span className="brand-collection-link">
                  Explore E-Ride Pro parts <ArrowRight size={17} />
                </span>
              </span>
            </a>
            <a className="brand-collection-card" href="#/brand/79bike-falcon">
              <span className="brand-collection-copy">
                <span className="eyebrow">Shop by bike</span>
                <strong>79BIKE FALCON</strong>
                <span className="brand-collection-link">
                  Explore 79Bike Falcon parts <ArrowRight size={17} />
                </span>
              </span>
            </a>
          </div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <div>
              <p className="eyebrow dark">The essentials</p>
              <h2>Top-rated parts</h2>
            </div>
            <a href="#/shop">View all <ArrowRight size={16} /></a>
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

          <ProductGrid
            products={topRatedVisibleProducts}
            openProduct={openProduct}
            addToCart={addToCart}
          />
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
                      {item.variantName && (
                        <p className="cart-item-variant">{item.variantName} finish</p>
                      )}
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
