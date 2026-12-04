import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ShopLayout from '../components/ShopLayout';
import { useAuthFlow } from '../context/AuthFlowContext';
import { useShop } from '../context/ShopContext';

const IMAGES = [
  '/img/linen-shirt.jpg',
  '/img/denim-jacket.jpg',
  '/img/polo-shirt.jpg',
];

const THUMB_ALTS = ['Sand Beige view', 'Indigo Navy view', 'Charcoal view'];

const COLORS = [
  { name: 'Sand Beige', cls: 'bg-stone-300' },
  { name: 'Indigo Navy', cls: 'bg-indigo-900' },
  { name: 'Charcoal', cls: 'bg-slate-700' },
];

const SIZES = ['S', 'M', 'L', 'XL'];

const RELATED = [
  {
    name: 'Classic Indigo Denim Jacket',
    price: 'SAR 265',
    img: '/img/denim-jacket.jpg',
  },
  {
    name: 'Heavyweight Charcoal Hoodie',
    price: 'SAR 195',
    img: '/img/polo-shirt.jpg',
  },
  {
    name: 'Artisan Cloud Runner Sneakers',
    price: 'SAR 385',
    img: '/img/leather-sneakers.jpg',
  },
  {
    name: 'Minimalist Steel Chronograph',
    price: 'SAR 540',
    img: '/img/product_details-0.png',
  },
];

const PRODUCT_NAME = 'Tailored Sand Linen Shirt';
const UNIT_PRICE = 145;

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { showToast } = useAuthFlow();
  const { addToCart } = useShop();

  const [imgIdx, setImgIdx] = useState(0);
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState('M');
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('desc');
  const [lightbox, setLightbox] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [wished, setWished] = useState(false);

  useEffect(() => {
    document.title = 'E-Shop — Product Details';
  }, []);

  const closeLightbox = () => {
    setLightbox(false);
    setZoomed(false);
  };

  useEffect(() => {
    if (!lightbox) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setLightbox(false);
        setZoomed(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const setImage = (idx) => setImgIdx((idx + IMAGES.length) % IMAGES.length);

  const pickColor = (idx) => {
    setColorIdx(idx);
    setImage(idx);
  };

  const toggleWish = () => {
    const next = !wished;
    setWished(next);
    showToast(next ? 'Saved to wishlist' : 'Removed from wishlist', 'favorite');
  };

  return (
    <ShopLayout active="categories">
      <main className="max-w-6xl mx-auto px-4 sm:px-8 py-8 space-y-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-medium text-on-surface-variant">
          <Link to="/home" className="hover:text-secondary transition-colors">Home</Link>
          <span className="material-symbols-rounded text-[16px]">chevron_right</span>
          <Link to="/categories" className="hover:text-secondary transition-colors">Footwear &amp; Apparel</Link>
          <span className="material-symbols-rounded text-[16px]">chevron_right</span>
          <span className="text-on-surface font-semibold">{PRODUCT_NAME}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-surface border border-border shadow-sm">
              <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
                <button type="button" aria-label="Toggle Wishlist" onClick={toggleWish} className="w-10 h-10 rounded-full bg-surface/95 shadow-sm flex items-center justify-center hover:bg-surface">
                  <span className={`material-symbols-rounded text-[20px] ${wished ? 'fill-1 text-error' : ''}`}>favorite</span>
                </button>
                <button type="button" aria-label="Share Product" onClick={() => showToast('Product link copied', 'link')} className="w-10 h-10 rounded-full bg-surface/95 shadow-sm flex items-center justify-center hover:bg-surface">
                  <span className="material-symbols-rounded text-[20px]">share</span>
                </button>
              </div>

              <button type="button" onClick={() => setLightbox(true)} className="w-full h-full block focus-visible:outline-none">
                <img src={IMAGES[imgIdx]} alt={PRODUCT_NAME} className="w-full h-full object-cover" />
              </button>

              <button type="button" onClick={() => setImage(imgIdx - 1)} aria-label="Previous image" className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-surface/90 shadow flex items-center justify-center">
                <span className="material-symbols-rounded text-[20px]">chevron_left</span>
              </button>
              <button type="button" onClick={() => setImage(imgIdx + 1)} aria-label="Next image" className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-surface/90 shadow flex items-center justify-center">
                <span className="material-symbols-rounded text-[20px]">chevron_right</span>
              </button>

              <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-surface/95 text-xs font-semibold text-on-surface flex items-center gap-1 shadow-sm pointer-events-none">
                <span className="material-symbols-rounded text-[15px]">zoom_in</span>
                <span>Click to zoom</span>
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {IMAGES.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setImage(i)}
                  className={`aspect-square rounded-xl overflow-hidden bg-surface ${
                    i === imgIdx ? 'border-2 border-secondary' : 'border border-border opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={src} alt={THUMB_ALTS[i]} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-6 space-y-6 bg-surface border border-border rounded-2xl p-5 sm:p-7 shadow-sm">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-secondary">Footwear &amp; Apparel</span>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-rounded fill-1 text-[18px] text-amber-500">star</span>
                  <span className="text-sm font-bold text-on-surface">4.8</span>
                  <span className="text-sm text-on-surface-variant">(120 Reviews)</span>
                </div>
              </div>

              <h1 className="text-3xl font-extrabold text-on-surface tracking-tight mt-2">{PRODUCT_NAME}</h1>

              <div className="mt-3 flex items-center gap-3">
                <span className="text-3xl font-extrabold text-on-surface tabular-nums">SAR 145</span>
                <span className="text-base font-medium text-on-surface-variant line-through tabular-nums">SAR 185</span>
                <span className="px-2.5 py-0.5 rounded-full bg-error text-white text-xs font-bold">-22%</span>
              </div>

              <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
                <span className="material-symbols-rounded text-[16px]">inventory_2</span>
                <span>Only 3 left in stock</span>
              </div>
            </div>

            <div className="space-y-5 pt-4 border-t border-border-subtle">
              <div>
                <span className="block text-xs font-bold text-on-surface mb-2.5">
                  Color: <span className="text-secondary">{COLORS[colorIdx].name}</span>
                </span>
                <div className="flex items-center gap-3">
                  {COLORS.map((c, i) => (
                    <button
                      key={c.name}
                      type="button"
                      aria-label={c.name}
                      onClick={() => pickColor(i)}
                      className={`w-9 h-9 rounded-full ${c.cls} transition-all ${
                        i === colorIdx ? 'ring-2 ring-secondary ring-offset-2' : 'ring-1 ring-border hover:ring-secondary'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-bold text-on-surface">
                    Size: <span className="text-secondary">{size}</span>
                  </span>
                  <span className="text-xs font-semibold text-on-surface-variant">Regular Fit</span>
                </div>
                <div className="grid grid-cols-5 gap-2.5">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`h-10 rounded-xl text-xs font-bold transition-colors ${
                        s === size
                          ? 'border-2 border-secondary bg-secondary/10 text-secondary'
                          : 'border border-border bg-surface text-on-surface hover:border-secondary/60'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                  <button type="button" disabled aria-disabled="true" className="h-10 rounded-xl border border-dashed border-border bg-surface-container text-xs font-semibold text-on-surface-variant line-through cursor-not-allowed">XXL</button>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border-subtle flex items-center gap-3">
              <div className="h-12 px-3 rounded-xl bg-surface-container border border-border flex items-center gap-3 shrink-0">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => (q > 1 ? q - 1 : q))} className="w-8 h-8 rounded-lg bg-surface text-on-surface font-bold flex items-center justify-center hover:bg-border/50">-</button>
                <span className="w-5 text-center text-sm font-extrabold tabular-nums">{qty}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => (q < 3 ? q + 1 : q))} className="w-8 h-8 rounded-lg bg-surface text-on-surface font-bold flex items-center justify-center hover:bg-border/50">+</button>
              </div>

              <button type="button" onClick={() => addToCart(PRODUCT_NAME, qty)} className="flex-1 h-12 rounded-xl bg-secondary text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:bg-secondary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary">
                <span className="material-symbols-rounded text-[18px]">shopping_bag</span>
                <span>Add to Cart • SAR {qty * UNIT_PRICE}</span>
              </button>
            </div>

            <div className="pt-4 border-t border-border-subtle">
              <div className="grid grid-cols-2 p-1 rounded-xl bg-surface-container border border-border">
                <button
                  type="button"
                  onClick={() => setTab('desc')}
                  className={`h-9 rounded-lg text-xs transition-all ${
                    tab === 'desc' ? 'font-bold bg-surface text-on-surface shadow-sm' : 'font-semibold text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Description
                </button>
                <button
                  type="button"
                  onClick={() => setTab('rev')}
                  className={`h-9 rounded-lg text-xs transition-all ${
                    tab === 'rev' ? 'font-bold bg-surface text-on-surface shadow-sm' : 'font-semibold text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Reviews (120)
                </button>
              </div>

              {tab === 'desc' ? (
                <div className="mt-4 text-sm text-on-surface-variant space-y-2.5 leading-relaxed">
                  <p>Breathable, lightweight 100% European flax linen tailored for warm-weather comfort and effortless layering.</p>
                  <ul className="space-y-1.5 list-disc pl-5 text-on-surface text-xs">
                    <li>100% natural pre-washed linen fabric</li>
                    <li>Structured collar with mother-of-pearl buttons</li>
                    <li>Machine washable cold, hang dry</li>
                  </ul>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  <div className="p-3.5 rounded-xl bg-surface-dim border border-border-subtle">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-on-surface">Khalid A.</span>
                      <span className="text-xs font-bold text-amber-700">5.0 ★</span>
                    </div>
                    <p className="text-xs text-on-surface-variant mt-1">Super comfortable fabric and clean stitching. Fits true to size.</p>
                  </div>
                  <Link to={`/product/${id ?? 1}/reviews`} className="w-full h-10 rounded-xl bg-secondary/10 text-secondary text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-secondary/20 transition-colors">
                    <span>View All 120 Reviews</span>
                    <span className="material-symbols-rounded text-[16px]">arrow_forward</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related */}
        <section className="space-y-5">
          <h2 className="text-xl font-extrabold text-on-surface">Related Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
            {RELATED.map((p) => (
              <Link key={p.name} to="/product/1" className="bg-surface border border-border rounded-2xl p-4 hover:shadow-md transition-shadow">
                <img src={p.img} alt={p.name} className="w-full aspect-square rounded-xl object-cover bg-surface-container mb-3" />
                <p className="text-sm font-bold text-on-surface truncate">{p.name}</p>
                <p className="text-sm font-extrabold text-secondary mt-1">{p.price}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-6" onClick={closeLightbox}>
          <div className="absolute top-5 inset-x-6 flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setZoomed((z) => !z)} className="h-10 px-4 rounded-full bg-white/15 text-white text-xs font-semibold flex items-center gap-1.5">
              <span className="material-symbols-rounded text-[18px]">zoom_in</span>
              <span>{zoomed ? 'Reset Zoom' : 'Zoom In'}</span>
            </button>
            <button type="button" onClick={closeLightbox} aria-label="Close" className="w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center">
              <span className="material-symbols-rounded">close</span>
            </button>
          </div>
          <img
            src={IMAGES[imgIdx]}
            alt="Zoomed product"
            onClick={(e) => e.stopPropagation()}
            style={{ transform: zoomed ? 'scale(1.6)' : 'scale(1)' }}
            className="max-w-full max-h-[80vh] rounded-xl object-contain transition-transform duration-200"
          />
        </div>
      )}
    </ShopLayout>
  );
}
