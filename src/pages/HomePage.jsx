import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ShopLayout from '../components/ShopLayout';
import { useShop } from '../context/ShopContext';

const IMG = {
  HERO: '/img/hero-banner.jpg',
  COFFEE: '/img/coffee-beans.jpg',
  OIL: '/img/olive-oil.jpg',
  HEADPHONES: '/img/wireless-headphones.jpg',
  ESPRESSO: '/img/espresso-maker.jpg',
  SNEAKERS: '/img/leather-sneakers.jpg',
  WATCH: '/img/home-0.png',
  ETHIOPIAN: '/img/coffee-beans.jpg',
  FIRSTPRESS: '/img/olive-oil.jpg',
  LINEN: '/img/linen-shirt.jpg',
  DENIM: '/img/denim-jacket.jpg',
};

const slides = [
  { badge: 'Exclusive Offer', title: 'Up to 50% Off Electronics', desc: 'Same-day express delivery on all orders with hassle-free returns' },
  { badge: 'New Arrivals', title: 'Specialty Coffee & Pantry Picks', desc: 'Order now for free shipping over 150 SAR' },
  { badge: 'Flash Event', title: 'E-Shop Weekend Festival', desc: 'Limited-time savings on our top sellers' },
];

const orderAgain = [
  { id: 'coffee-beans', name: 'Specialty Coffee Beans 250g', price: 65, img: IMG.COFFEE },
  { id: 'olive-oil', name: 'Organic Olive Oil 500ml', price: 84, img: IMG.OIL },
];

const deals = [
  { id: 'wireless-headphones', name: 'Wireless Pro Headphones', price: 240, old: 320, off: 25, img: IMG.HEADPHONES },
  { id: 'espresso-maker', name: 'Compact Espresso Maker', price: 450, old: 560, off: 20, img: IMG.ESPRESSO },
  { id: 'smart-watch', name: 'Smart Pulse Watch v4', price: 440, old: 520, off: 15, img: '/img/home-0.png' },
  { id: 'leather-sneakers', name: 'Classic Leather Sneakers', price: 215, old: 310, off: 30, img: IMG.SNEAKERS },
];

const bestSellers = [
  { id: 'smart-watch', name: 'Smart Pulse Watch v4', price: 520, rating: '4.9', badge: 'Top Rated', img: IMG.WATCH },
  { id: 'leather-sneakers', name: 'Classic Leather Sneakers', price: 310, rating: '4.8', img: IMG.SNEAKERS },
  { id: 'wireless-headphones', name: 'Wireless Pro Headphones', price: 240, rating: '4.9', img: IMG.HEADPHONES },
  { id: 'espresso-maker', name: 'Compact Espresso Maker', price: 450, rating: '5.0', img: IMG.ESPRESSO },
];

const newlyAdded = [
  { id: 'ethiopian-coffee', name: 'Ethiopian Roast Coffee', price: 75, img: IMG.ETHIOPIAN },
  { id: 'first-press-olive-oil', name: 'First Press Olive Oil', price: 92, img: IMG.FIRSTPRESS },
  { id: 'linen-shirt', name: 'Tailored Linen Shirt', price: 145, img: IMG.LINEN },
  { id: 'denim-jacket', name: 'Classic Denim Jacket', price: 265, img: IMG.DENIM },
];

const FILL = { fontVariationSettings: "'FILL' 1" };

function QuickAddButton({ product, className, children, label }) {
  const { addToCart } = useShop();
  const [done, setDone] = useState(false);
  const handle = () => {
    addToCart(product.name, 1);
    setDone(true);
    setTimeout(() => setDone(false), 700);
  };
  return (
    <button type="button" onClick={handle} aria-label={label} className={className}>
      {children(done)}
    </button>
  );
}

function SectionHeader({ icon, iconClass, title }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className={`material-symbols-outlined ${iconClass} text-2xl`} style={FILL}>{icon}</span>
        <h2 className="text-xl font-bold text-text-primary">{title}</h2>
      </div>
      <Link to="/categories" className="text-sm font-semibold text-secondary hover:underline">View All</Link>
    </div>
  );
}

function ProductCard({ p, variant }) {
  return (
    <article className="bg-surface rounded-xl p-3 sm:p-4 border border-border flex flex-col justify-between gap-2 sm:gap-3">
      <div>
        <Link to={`/product/${p.id}`} className="block">
          <div className="relative w-full h-32 sm:h-44 rounded-lg overflow-hidden bg-surface-container mb-2 sm:mb-3">
            <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
            {variant === 'deal' && (
              <span className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 px-2 sm:px-2.5 py-0.5 rounded bg-error text-white text-[10px] sm:text-xs font-bold tabular-nums">-{p.off}%</span>
            )}
            {variant === 'best' && p.badge && (
              <span className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 px-2 sm:px-2.5 py-0.5 rounded bg-neutral text-secondary text-[10px] sm:text-xs font-bold">{p.badge}</span>
            )}
            {variant === 'new' && (
              <span className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 px-2 sm:px-2.5 py-0.5 rounded bg-secondary text-white text-[10px] sm:text-xs font-bold">New</span>
            )}
          </div>
          <h3 className="text-xs sm:text-sm font-semibold text-text-primary line-clamp-1">{p.name}</h3>
        </Link>
        {variant === 'best' && (
          <div className="flex items-center gap-1 mt-1">
            <span className="material-symbols-outlined text-secondary text-sm" style={FILL}>star</span>
            <span className="text-xs font-semibold text-text-primary tabular-nums">{p.rating}</span>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-1.5 sm:gap-2 pt-1">
        {variant === 'deal' ? (
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2 min-w-0">
            <span className="text-sm sm:text-base font-bold text-secondary tabular-nums">{p.price} SAR</span>
            <span className="text-[11px] sm:text-xs text-text-secondary line-through tabular-nums">{p.old} SAR</span>
          </div>
        ) : (
          <span className="text-sm sm:text-base font-bold text-text-primary tabular-nums">{p.price} SAR</span>
        )}
        <QuickAddButton
          product={p}
          label="Quick Add"
          className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-secondary text-white flex items-center justify-center hover:opacity-90 shrink-0 transition-opacity"
        >
          {(done) => <span className="material-symbols-outlined text-lg sm:text-xl">{done ? 'check' : 'add'}</span>}
        </QuickAddButton>
      </div>
    </article>
  );
}

function ProductSection({ label, icon, iconClass, title, items, variant }) {
  return (
    <section aria-label={label} className="flex flex-col gap-3 sm:gap-4">
      <SectionHeader icon={icon} iconClass={iconClass} title={title} />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {items.map((p) => (
          <ProductCard key={p.id + p.name + p.price} p={p} variant={variant} />
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    document.title = 'E-Shop — Home';
  }, []);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [current]);

  const s = slides[current];
  const next = () => setCurrent((c) => (c + 1) % slides.length);
  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);

  return (
    <ShopLayout active="home">
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <section aria-label="Featured Offers" className="lg:col-span-8 relative rounded-xl overflow-hidden bg-secondary text-white shadow-sm flex flex-col justify-between min-h-72 p-5 sm:p-8">
            <img src={IMG.HERO} alt="End of season sale" className="absolute inset-0 w-full h-full object-cover opacity-35" />
            <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/85 to-secondary/40"></div>

            <div className="relative z-10 flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-surface text-secondary text-xs font-bold">{s.badge}</span>
              <div className="flex items-center gap-2">
                <button type="button" onClick={prev} aria-label="Previous" className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors">
                  <span className="material-symbols-outlined text-lg">chevron_left</span>
                </button>
                <button type="button" onClick={next} aria-label="Next" className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors">
                  <span className="material-symbols-outlined text-lg">chevron_right</span>
                </button>
              </div>
            </div>

            <div className="relative z-10 max-w-xl my-4">
              <h1 className="text-3xl font-bold leading-snug text-white">{s.title}</h1>
              <p className="text-sm text-white/90 mt-2">{s.desc}</p>
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <button type="button" onClick={() => navigate('/categories')} className="px-5 py-2.5 rounded-lg bg-white text-secondary text-sm font-bold hover:bg-neutral transition-colors flex items-center gap-2">
                <span>Shop Deals Now</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
              <div className="flex items-center gap-2">
                {slides.map((sl, i) => (
                  <button
                    key={sl.title}
                    type="button"
                    onClick={() => setCurrent(i)}
                    aria-label={`Slide ${i + 1}`}
                    className={i === current ? 'w-7 h-2 rounded-full bg-white transition-colors' : 'w-2 h-2 rounded-full bg-white/40 transition-colors'}
                  ></button>
                ))}
              </div>
            </div>
          </section>

          <section aria-label="Order Again" className="lg:col-span-4 bg-surface rounded-xl p-5 border border-border flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-xl" style={FILL}>replay</span>
                <h2 className="text-lg font-bold text-text-primary">Order Again</h2>
              </div>
              <span className="text-xs font-medium text-text-secondary">Recent purchases</span>
            </div>

            <div className="flex flex-col gap-3">
              {orderAgain.map((p) => (
                <div key={p.id} className="bg-surface-dim rounded-xl p-3 border border-border-subtle flex items-center justify-between gap-3">
                  <Link to={`/product/${p.id}`} className="flex items-center gap-3 min-w-0">
                    <img src={p.img} alt={p.name} className="w-14 h-14 rounded-lg object-cover bg-surface-container shrink-0" />
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-text-primary truncate">{p.name}</h3>
                      <span className="text-xs font-bold text-secondary tabular-nums">{p.price} SAR</span>
                    </div>
                  </Link>
                  <QuickAddButton
                    product={p}
                    className="px-3 py-2 rounded-lg bg-secondary text-white hover:opacity-90 text-xs font-bold flex items-center gap-1 shrink-0 transition-opacity"
                  >
                    {(done) => (
                      <>
                        <span className="material-symbols-outlined text-base">{done ? 'check' : 'add_shopping_cart'}</span>
                        <span>Add</span>
                      </>
                    )}
                  </QuickAddButton>
                </div>
              ))}
            </div>
          </section>
        </div>

        <ProductSection label="Offers & Deals" icon="local_offer" iconClass="text-error" title="Offers & Deals" items={deals} variant="deal" />
        <ProductSection label="Best Sellers" icon="trending_up" iconClass="text-secondary" title="Best Sellers" items={bestSellers} variant="best" />
        <ProductSection label="Newly Added" icon="new_releases" iconClass="text-secondary" title="Newly Added" items={newlyAdded} variant="new" />
      </main>
    </ShopLayout>
  );
}
