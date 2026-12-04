import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ShopLayout from '../components/ShopLayout';
import { useShop } from '../context/ShopContext';

const CHIPS = [
  { slug: 'all', name: 'All Categories' },
  { slug: 'electronics', name: 'Electronics & Audio' },
  { slug: 'coffee', name: 'Coffee & Espresso' },
  { slug: 'pantry', name: 'Pantry & Gourmet' },
  { slug: 'footwear', name: 'Footwear & Apparel' },
  { slug: 'watches', name: 'Watches & Accessories' },
];

const SORTS = [
  { key: 'latest', label: 'Latest' },
  { key: 'price-asc', label: 'Price: Low to High' },
  { key: 'price-desc', label: 'Price: High to Low' },
];

const PRODUCTS = [
  { id: 1, name: 'Studio ANC Wireless Headphones', category: 'Electronics & Audio', price: 649, oldPrice: 799, order: 1,
    img: '/img/wireless-headphones.jpg' },
  { id: 2, name: 'Pro Wireless Earbuds', category: 'Electronics & Audio', price: 420, oldPrice: null, order: 2,
    img: '/img/wireless-headphones.jpg' },
  { id: 3, name: 'Smart Fitness Watch Series 5', category: 'Watches & Accessories', price: 899, oldPrice: 1050, order: 3,
    img: '/img/home-0.png' },
  { id: 4, name: 'Minimalist Steel Chronograph', category: 'Watches & Accessories', price: 540, oldPrice: null, order: 4,
    img: '/img/home-0.png' },
  { id: 5, name: 'Barista Compact Espresso Machine', category: 'Coffee & Espresso', price: 1290, oldPrice: 1490, order: 5,
    img: '/img/espresso-maker.jpg' },
  { id: 6, name: 'Ethiopian Single-Origin Beans 500g', category: 'Coffee & Espresso', price: 78, oldPrice: null, order: 6,
    img: '/img/coffee-beans.jpg' },
  { id: 7, name: 'Cold-Pressed Organic Olive Oil 750ml', category: 'Pantry & Gourmet', price: 64, oldPrice: 79, order: 7,
    img: '/img/olive-oil.jpg' },
  { id: 8, name: 'Artisan Cloud Runner Sneakers', category: 'Footwear & Apparel', price: 385, oldPrice: 450, order: 8,
    img: '/img/leather-sneakers.jpg' },
  { id: 9, name: 'Tailored Sand Linen Shirt', category: 'Footwear & Apparel', price: 145, oldPrice: 185, order: 9,
    img: '/img/linen-shirt.jpg' },
  { id: 10, name: 'Classic Indigo Denim Jacket', category: 'Footwear & Apparel', price: 265, oldPrice: null, order: 10,
    img: '/img/denim-jacket.jpg' },
  { id: 11, name: 'Heavyweight Charcoal Hoodie', category: 'Footwear & Apparel', price: 195, oldPrice: 240, order: 11,
    img: '/img/polo-shirt.jpg' },
];

const titleFromSlug = (slug) =>
  slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

export default function CategoryProductsPage() {
  const { slug = 'all' } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useShop();

  const [sortBy, setSortBy] = useState('latest');
  const [sortOpen, setSortOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [addedId, setAddedId] = useState(null);

  useEffect(() => {
    document.title = 'E-Shop — Category Products';
  }, []);

  useEffect(() => {
    if (!sortOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setSortOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [sortOpen]);

  const chip = CHIPS.find((c) => c.slug === slug);
  const activeName = chip ? chip.name : titleFromSlug(slug);
  const activeCat = chip && chip.slug === 'all' ? 'All' : chip ? chip.name : null;
  const q = searchQuery.trim().toLowerCase();

  const list = PRODUCTS.filter((p) => {
    const matchCat = activeCat === 'All' || p.category === activeCat;
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    return matchCat && matchSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return a.order - b.order;
  });

  const handleAdd = (p) => {
    addToCart(p.name, 1);
    setAddedId(p.id);
    setTimeout(() => setAddedId((cur) => (cur === p.id ? null : cur)), 900);
  };

  const sortLabel = SORTS.find((s) => s.key === sortBy).label;

  return (
    <ShopLayout active="categories">
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        <div className="mb-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-medium text-on-surface-variant mb-2">
            <Link to="/home" className="hover:text-secondary transition-colors">Home</Link>
            <span className="material-symbols-rounded text-[16px]">chevron_right</span>
            <Link to="/categories" className="hover:text-secondary transition-colors">Categories</Link>
            <span className="material-symbols-rounded text-[16px]">chevron_right</span>
            <span className="text-on-surface font-semibold">{activeName}</span>
          </nav>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h1 className="text-3xl font-extrabold tracking-tight text-on-surface">{activeName}</h1>
            <p className="text-sm font-medium text-on-surface-variant">
              Showing {list.length} {list.length === 1 ? 'product' : 'products'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pb-5 border-b border-border">
          {CHIPS.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => navigate(`/categories/${c.slug}`)}
              className={`h-9 px-4 rounded-full text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                c.slug === slug
                  ? 'bg-secondary text-white'
                  : 'bg-surface border border-border text-on-surface-variant hover:border-secondary/50'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="py-5 flex flex-wrap items-center justify-between gap-4 relative z-20">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <span className="material-symbols-rounded text-[20px] text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">search</span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by product name in category or store..."
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-surface border border-border text-sm text-on-surface placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-secondary"
            />
          </div>

          <div className="relative">
            <button
              type="button"
              aria-expanded={sortOpen}
              aria-haspopup="true"
              onClick={() => setSortOpen((o) => !o)}
              className="h-11 px-4 rounded-xl bg-surface border border-border text-sm font-semibold text-on-surface flex items-center gap-2 hover:border-secondary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <span className="material-symbols-rounded text-[18px] text-secondary">swap_vert</span>
              <span className="text-on-surface-variant font-medium">Sort:</span>
              <span>{sortLabel}</span>
              <span className="material-symbols-rounded text-[18px] text-on-surface-variant">expand_more</span>
            </button>

            {sortOpen && (
              <>
                <div className="fixed inset-0 z-20" onClick={() => setSortOpen(false)} />
                <div className="absolute right-0 mt-2 w-56 bg-surface border border-border rounded-xl shadow-lg py-1.5 z-30" role="menu">
                  {SORTS.map((s) => {
                    const on = s.key === sortBy;
                    return (
                      <button
                        key={s.key}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setSortBy(s.key);
                          setSortOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between ${
                          on
                            ? 'font-semibold text-secondary bg-secondary/5'
                            : 'font-medium text-on-surface hover:bg-surface-container'
                        }`}
                      >
                        <span>{s.label}</span>
                        {on && <span className="material-symbols-rounded text-[18px]">check</span>}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>

        {list.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {list.map((p) => (
              <article key={p.id} className="bg-surface border border-border rounded-2xl p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                <div>
                  <Link to={`/product/${p.id}`} className="block">
                    <div className="relative aspect-square rounded-xl overflow-hidden bg-surface-container mb-3.5">
                      <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                      {p.oldPrice && (
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-error text-white text-xs font-bold">Sale</span>
                      )}
                    </div>
                    <p className="text-[11px] font-semibold text-secondary uppercase tracking-wide">{p.category}</p>
                    <h2 className="text-sm font-bold text-on-surface mt-1 line-clamp-2 min-h-[40px]">{p.name}</h2>
                  </Link>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-base font-extrabold text-on-surface">SAR {p.price}</span>
                    {p.oldPrice && (
                      <span className="text-xs text-on-surface-variant line-through">SAR {p.oldPrice}</span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleAdd(p)}
                  className={`mt-4 w-full h-10 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                    addedId === p.id ? 'bg-accent' : 'bg-secondary hover:bg-secondary/90'
                  }`}
                >
                  {addedId === p.id ? (
                    <>
                      <span className="material-symbols-rounded text-[18px]">check</span>
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-rounded text-[18px]">add_shopping_cart</span>
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center bg-surface border border-border rounded-2xl">
            <span className="material-symbols-rounded text-5xl text-text-muted">search_off</span>
            <p className="text-base font-bold text-on-surface mt-3">No matching products found</p>
            <p className="text-sm text-on-surface-variant mt-1">Try a different keyword or select another category chip above.</p>
          </div>
        )}
      </main>
    </ShopLayout>
  );
}
