import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ShopLayout from '../components/ShopLayout';

const CATEGORIES = [
  {
    slug: 'electronics',
    name: 'Electronics & Audio',
    desc: 'Noise-cancelling headphones, wireless earbuds, and everyday tech',
    count: 24,
    img: '/img/wireless-headphones.jpg',
    alt: 'Electronics and Audio',
  },
  {
    slug: 'coffee',
    name: 'Coffee & Espresso',
    desc: 'Compact espresso machines, precision grinders, and pour-over kits',
    count: 18,
    img: '/img/espresso-maker.jpg',
    alt: 'Coffee and Espresso',
  },
  {
    slug: 'pantry',
    name: 'Pantry & Gourmet',
    desc: 'Cold-pressed extra virgin olive oil, organic honey, and pantry essentials',
    count: 32,
    img: '/img/olive-oil.jpg',
    alt: 'Pantry and Gourmet',
  },
  {
    slug: 'footwear',
    name: 'Footwear & Apparel',
    desc: 'Lightweight running sneakers, breathable trainers, and essentials',
    count: 29,
    img: '/img/leather-sneakers.jpg',
    alt: 'Footwear and Apparel',
  },
  {
    slug: 'watches',
    name: 'Watches & Accessories',
    desc: 'Minimalist steel chronographs, fitness watches, and leather straps',
    count: 15,
    img: '/img/categories-0.png',
    alt: 'Watches and Accessories',
  },
  {
    slug: 'specialty',
    name: 'Specialty Beans & Tea',
    desc: 'Freshly roasted single-origin coffee beans and loose-leaf teas',
    count: 21,
    img: '/img/coffee-beans.jpg',
    alt: 'Specialty Beans and Tea',
  },
];

export default function CategoriesPage() {
  useEffect(() => {
    document.title = 'E-Shop — Categories';
  }, []);

  return (
    <ShopLayout active="categories">
      <main className="max-w-5xl mx-auto px-4 sm:px-8 py-10">
        <div className="mb-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-on-surface-variant mb-3">
            <Link to="/home" className="hover:text-secondary transition-colors">Home</Link>
            <span className="material-symbols-rounded text-[16px]">chevron_right</span>
            <span className="text-on-surface font-semibold">Categories</span>
          </nav>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-on-surface">Shop by Category</h1>
              <p className="text-sm text-on-surface-variant mt-1">Explore our 6 main departments and browse curated products.</p>
            </div>
            <Link
              to="/categories/all"
              className="h-10 px-4 rounded-xl bg-surface border border-border text-sm font-semibold text-on-surface inline-flex items-center gap-2 hover:border-secondary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <span>View All Products</span>
              <span className="material-symbols-rounded text-[18px]">arrow_forward</span>
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              to={`/categories/${c.slug}`}
              className="group flex items-center justify-between gap-4 sm:gap-6 p-4 bg-surface border border-border rounded-2xl hover:border-secondary/60 hover:shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                <img src={c.img} alt={c.alt} className="w-20 h-20 sm:w-28 sm:h-24 rounded-xl object-cover shrink-0 bg-surface-container" />
                <div className="min-w-0">
                  <h2 className="text-lg font-bold text-on-surface group-hover:text-secondary transition-colors">{c.name}</h2>
                  <p className="text-sm text-on-surface-variant mt-0.5">{c.desc}</p>
                  <span className="inline-flex items-center mt-2.5 px-3 py-1 rounded-full text-xs font-semibold bg-surface-container text-on-surface-variant">{c.count} Products</span>
                </div>
              </div>
              <span className="h-10 px-4 rounded-xl bg-surface-container text-sm font-semibold text-on-surface group-hover:bg-secondary group-hover:text-white hidden sm:inline-flex items-center gap-1.5 shrink-0 transition-colors">
                <span>Browse</span>
                <span className="material-symbols-rounded text-[18px]">arrow_forward</span>
              </span>
            </Link>
          ))}
        </div>
      </main>
    </ShopLayout>
  );
}
