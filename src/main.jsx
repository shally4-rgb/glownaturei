import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ShoppingBag, Search, Menu, X, Plus, Minus, Trash2, ArrowRight, Heart, Instagram, MessageCircle, Sparkles, CheckCircle2 } from 'lucide-react'
import './style.css'

const WHATSAPP = '2347033910268'

const products = [
  { id: 1, name: 'Classic Bob Wig', category: 'Wigs', price: 35000, note: 'Soft, timeless bob style', tag: 'Customer favourite', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85', priceType: 'confirmed' },
  { id: 2, name: 'Braided Wig', category: 'Wigs', price: 20000, note: 'Protective style, easy elegance', tag: 'Popular', image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=900&q=85', priceType: 'confirmed' },
  { id: 3, name: 'Everyday Gold Chain', category: 'Jewellery', price: 4000, note: 'A simple finishing touch', tag: 'From ₦4,000', image: 'https://www.yasini.com/media/6a/b1/02/1738862971/IMG_0301.JPG', priceType: 'confirmed' },
  { id: 4, name: 'Golden Statement Set', category: 'Jewellery', price: 8500, note: 'Elegant necklace and earrings', tag: 'Presentation price', image: 'https://witengold.com/media/catalog/product/cache/a09d44c6cc1957d07f75561dcfe7fc81/i/m/img_0240.jpg', priceType: 'sample' },
  { id: 5, name: 'Weekend Style Outfit', category: 'Clothing', price: 18000, note: 'An effortless wardrobe pick', tag: 'Presentation price', image: 'https://www.galeria.spb.ru/upload/iblock/d9b/uor2oew44nldrefs6htejxr3gt5j1uwp.jpg', priceType: 'sample' },
  { id: 6, name: 'Chic Everyday Look', category: 'Clothing', price: 15000, note: 'Easy to dress up or down', tag: 'Presentation price', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85', priceType: 'sample' },
  { id: 7, name: 'Precision Eyeliner Pencil', category: 'Makeup', price: 3500, note: 'Define your look with ease', tag: 'Presentation price', image: 'https://pencilone.com/cdn/shop/files/productphotographybackground_imagesofbeautyproducts_6.jpg?v=1710512298', priceType: 'sample' },
  { id: 8, name: 'Rosy Shine Lip Gloss', category: 'Makeup', price: 5000, note: 'A glossy pop of colour', tag: 'Presentation price', image: 'https://www.milliecosmetiques.ca/cdn/shop/files/Milli_cosmeticque_lipgloss_1.jpg?v=1732301317&width=1076', priceType: 'sample' },
  { id: 9, name: 'Soft Glow Lip Gloss', category: 'Makeup', price: 4500, note: 'A soft everyday finish', tag: 'Presentation price', image: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_opt_1/d0fd6c150662665.62fe1fec259b4.jpg', priceType: 'sample' },
  { id: 10, name: 'Beauty Edit', category: 'Makeup', price: 6500, note: 'A little treat for your routine', tag: 'Presentation price', image: 'https://musebeautycollection.com/cdn/shop/files/2_ce06f4ce-cd2a-4010-a36b-d48c743c6746.png?v=1747676155&width=1445', priceType: 'sample' }
]

const money = n => '₦' + n.toLocaleString('en-NG')
const categories = ['All', 'Clothing', 'Jewellery', 'Makeup', 'Wigs']

function App() {
  const [page, setPage] = useState('home')
  const [cart, setCart] = useState([])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [customer, setCustomer] = useState({ name: '', phone: '', address: '' })

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const filtered = useMemo(() => products.filter(p =>
    (category === 'All' || p.category === category) &&
    (p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()))
  ), [category, query])

  const notify = message => { setToast(message); window.setTimeout(() => setToast(''), 2200) }
  const addToCart = product => {
    setCart(old => old.some(i => i.id === product.id)
      ? old.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      : [...old, { ...product, qty: 1 }])
    notify(`${product.name} added to bag`)
  }
  const changeQty = (id, amount) => setCart(old => old.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + amount) } : i))
  const removeItem = id => setCart(old => old.filter(i => i.id !== id))
  const go = target => { setPage(target); setMobileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const orderMessage = () => {
    const lines = cart.map(i => `• ${i.name} x${i.qty} — ${money(i.price * i.qty)}`).join('\n')
    return `Hello Glownaturei! I'd like to place an order.\n\n${lines}\n\nTotal: ${money(total)}\n\nName: ${customer.name}\nPhone: ${customer.phone}\nDelivery address: ${customer.address}\n\nPlease confirm availability and delivery details.`
  }
  const sendOrder = e => {
    e.preventDefault()
    if (!cart.length) return
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(orderMessage())}`, '_blank', 'noopener,noreferrer')
  }

  return <div className="app">
    <div className="announcement">A little glow goes a long way <span>✦</span> Nationwide delivery across Nigeria</div>
    <header className="header">
      <button className="mobile-menu icon-btn" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X/> : <Menu/>}</button>
      <button className="brand" onClick={() => go('home')}><span className="brand-mark">G</span><span>glownaturei<small>BEAUTY · STYLE · YOU</small></span></button>
      <nav className={mobileOpen ? 'nav open' : 'nav'}>
        <button className={page === 'home' ? 'active' : ''} onClick={() => go('home')}>Home</button>
        <button className={page === 'shop' ? 'active' : ''} onClick={() => go('shop')}>Shop</button>
        <button onClick={() => go('shop')}>Collections</button>
        <button onClick={() => go('contact')}>Contact</button>
      </nav>
      <div className="header-actions">
        <button className="icon-btn search-top" onClick={() => go('shop')} aria-label="Search"><Search/></button>
        <button className="bag-btn" onClick={() => go('cart')} aria-label="Shopping bag"><ShoppingBag/><span>Bag</span><b>{cartCount}</b></button>
      </div>
    </header>

    {page === 'home' && <>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={15}/> YOUR EVERYDAY LUXURY</div>
            <h1>Find your glow.<br/><em>Own your style.</em></h1>
            <p>Thoughtful beauty finds, fashion favourites and little luxuries — all in one lovely place.</p>
            <div className="hero-buttons"><button className="primary-btn" onClick={() => go('shop')}>Explore the collection <ArrowRight size={17}/></button><button className="text-btn" onClick={() => go('contact')}>Get in touch</button></div>
            <div className="hero-note"><span>✦</span> Beauty and style, delivered with care.</div>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=90" alt="Fashion editorial showing a stylish outfit"/>
            <div className="hero-sticker"><span>THE GLOW</span><strong>EDIT</strong><small>STYLE YOUR WAY</small></div>
          </div>
          <div className="hero-side-text">GLOWNATUREI — EST. WITH LOVE</div>
        </section>

        <section className="trust-strip">
          <div><span>✧</span><p><b>Curated finds</b><small>Picked with you in mind</small></p></div>
          <div><span>♡</span><p><b>Easy ordering</b><small>Shop online or via WhatsApp</small></p></div>
          <div><span>✦</span><p><b>Nationwide delivery</b><small>Across Nigeria</small></p></div>
        </section>

        <section className="section categories-section">
          <div className="section-heading"><div><div className="eyebrow">A WORLD OF LITTLE LUXURIES</div><h2>Shop by <em>category</em></h2></div><button className="text-btn" onClick={() => go('shop')}>View everything <ArrowRight size={16}/></button></div>
          <div className="category-grid">
            {[
              ['Clothing','https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85','01'],
              ['Jewellery','https://www.yasini.com/media/6a/b1/02/1738862971/IMG_0301.JPG','02'],
              ['Makeup','https://www.milliecosmetiques.ca/cdn/shop/files/Milli_cosmeticque_lipgloss_1.jpg?v=1732301317&width=1076','03'],
              ['Wigs','https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=900&q=85','04']
            ].map(([name,img,num]) => <button className="category-card" key={name} onClick={() => {setCategory(name);go('shop')}}><img src={img} alt={`${name} collection`}/><span className="category-number">{num}</span><span className="category-name">{name}<ArrowRight size={17}/></span></button>)}
          </div>
        </section>

        <section className="section featured-section">
          <div className="section-heading"><div><div className="eyebrow">THE PIECES WE LOVE</div><h2>Featured <em>finds</em></h2></div><button className="text-btn" onClick={() => go('shop')}>Shop all products <ArrowRight size={16}/></button></div>
          <ProductGrid items={products.slice(0,4)} addToCart={addToCart}/>
        </section>
        <section className="quote-banner"><div className="quote-flower">✿</div><p>“Style is a way to say who you are<br/>without having to speak.”</p><span>THE GLOWNATUREI WAY</span></section>
      </main>
    </>}

    {page === 'shop' && <main className="page-shell">
      <div className="page-intro"><div className="eyebrow">THE GLOWNATUREI COLLECTION</div><h1>Find your <em>favourite.</em></h1><p>Explore beauty, fashion and accessories selected to make every day feel special.</p></div>
      <div className="shop-tools"><div className="filters">{categories.map(c => <button key={c} className={category===c?'selected':''} onClick={() => setCategory(c)}>{c}</button>)}</div><label className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search the collection..."/></label></div>
      <div className="result-count">{filtered.length} lovely finds</div>
      <ProductGrid items={filtered} addToCart={addToCart}/>
      <p className="price-disclaimer">Presentation catalogue: some prices are illustrative estimates and must be confirmed by the business before customer orders are accepted.</p>
    </main>}

    {page === 'cart' && <main className="page-shell narrow">
      <div className="page-intro"><div className="eyebrow">YOUR PICKS</div><h1>Your shopping <em>bag.</em></h1><p>Your lovely finds, all in one place.</p></div>
      {!cart.length ? <div className="empty-state"><ShoppingBag size={38}/><h2>Your bag is waiting</h2><p>Explore the collection and add something you love.</p><button className="primary-btn" onClick={()=>go('shop')}>Start shopping <ArrowRight size={16}/></button></div> :
      <div className="cart-layout"><div className="cart-items">{cart.map(item=><div className="cart-item" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-item-info"><span>{item.category}</span><h3>{item.name}</h3><b>{money(item.price)}</b><div className="qty-control"><button onClick={()=>changeQty(item.id,-1)}><Minus size={13}/></button><span>{item.qty}</span><button onClick={()=>changeQty(item.id,1)}><Plus size={13}/></button></div></div><button className="remove-btn" onClick={()=>removeItem(item.id)} aria-label="Remove item"><Trash2 size={17}/></button></div>)}</div>
      <aside className="checkout-card"><h2>Order summary</h2><div className="summary-line"><span>Subtotal</span><b>{money(total)}</b></div><div className="summary-line"><span>Delivery</span><span>Confirmed on WhatsApp</span></div><div className="summary-total"><span>Total</span><strong>{money(total)}</strong></div><p>Complete your details and send your order to our WhatsApp.</p><form onSubmit={sendOrder} className="checkout-form"><input required placeholder="Your full name" value={customer.name} onChange={e=>setCustomer({...customer,name:e.target.value})}/><input required placeholder="Phone number" value={customer.phone} onChange={e=>setCustomer({...customer,phone:e.target.value})}/><textarea required placeholder="Delivery address" value={customer.address} onChange={e=>setCustomer({...customer,address:e.target.value})}/><button className="primary-btn full" type="submit"><MessageCircle size={17}/> Send order on WhatsApp</button></form><small className="secure-note">Your order is not confirmed until the business replies.</small></aside></div>}
    </main>}

    {page === 'contact' && <main className="page-shell contact-page"><div className="page-intro"><div className="eyebrow">WE WOULD LOVE TO HEAR FROM YOU</div><h1>Let's make it <em>lovely.</em></h1><p>Questions about a product, an order or delivery? Get in touch.</p></div><div className="contact-card"><div className="contact-icon"><MessageCircle size={28}/></div><h2>Chat with Glownaturei</h2><p>Send us a WhatsApp message and we'll help you with your order.</p><a className="primary-btn link-btn" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hello Glownaturei! I would like to make an enquiry.')}`} target="_blank" rel="noreferrer">Message on WhatsApp <ArrowRight size={17}/></a><div className="contact-number">07033910268</div></div></main>}

    <footer className="footer"><div className="footer-top"><div className="footer-brand"><div className="brand footer-logo"><span className="brand-mark">G</span><span>glownaturei<small>BEAUTY · STYLE · YOU</small></span></div><p>Little luxuries. Everyday confidence.<br/>A little glow goes a long way.</p></div><div><h4>EXPLORE</h4><button onClick={()=>go('home')}>Home</button><button onClick={()=>go('shop')}>Shop collection</button><button onClick={()=>go('cart')}>Shopping bag</button></div><div><h4>NEED HELP?</h4><button onClick={()=>go('contact')}>Contact us</button><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">WhatsApp us</a><span>Nationwide delivery</span></div><div><h4>FOLLOW ALONG</h4><span className="social-line"><Instagram size={17}/> Instagram</span><span className="social-line"><Heart size={17}/> Made with care</span></div></div><div className="footer-bottom"><span>© 2026 Glownaturei. All rights reserved.</span><span>BEAUTY · FASHION · LIFESTYLE</span></div></footer>
    <a className="whatsapp-float" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hello Glownaturei!')}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={23}/></a>
    {toast && <div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
  </div>
}

function ProductGrid({items,addToCart}) {
  if (!items.length) return <div className="empty-results">No products found. Try another search.</div>
  return <div className="product-grid">{items.map(p=><article className="product-card" key={p.id}><div className="product-image-wrap"><img src={p.image} alt={p.name} loading="lazy"/><span className="product-tag">{p.tag}</span><button className="quick-add" onClick={()=>addToCart(p)} aria-label={`Add ${p.name} to bag`}><Plus size={18}/></button></div><div className="product-info"><span>{p.category}</span><h3>{p.name}</h3><p>{p.note}</p><div className="product-bottom"><strong>{money(p.price)}</strong><button onClick={()=>addToCart(p)}>Add to bag</button></div></div></article>)}</div>
}

createRoot(document.getElementById('root')).render(<App/>)
