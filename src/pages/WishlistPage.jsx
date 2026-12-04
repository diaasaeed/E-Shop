import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ShopLayout from '../components/ShopLayout';
import { useShop } from '../context/ShopContext';

const INITIAL = [
  { id: 1, name: 'Tailored Sand Linen Shirt', price: 145, img: '/img/linen-shirt.jpg' },
  { id: 2, name: 'Smart Fitness Watch Series 5', price: 899, img: '/img/home-0.png' },
];

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState(INITIAL);
  const [added, setAdded] = useState({});
  const { addToCart } = useShop();

  useEffect(() => {
    document.title = 'E-Shop — Wishlist';
  }, []);

  const removeItem = (id) => setWishlist((list) => list.filter((w) => w.id !== id));

  const handleAdd = (w) => {
    addToCart(w.name, 1);
    setAdded((a) => ({ ...a, [w.id]: true }));
  };

  return (
    <ShopLayout active="profile">
      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-10 space-y-6">
        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-on-surface-variant mb-3">
            <Link to="/profile" className="hover:text-secondary">My Profile</Link>
            <span className="material-symbols-rounded text-[16px]">chevron_right</span>
            <span className="text-on-surface font-semibold">Wishlist</span>
          </nav>
          <div className="flex items-baseline justify-between">
            <h1 className="text-3xl font-extrabold tracking-tight text-on-surface">Wishlist</h1>
            <span className="text-sm font-semibold text-on-surface-variant">
              {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {wishlist.map((w) => (
            <div key={w.id} className="p-4 rounded-2xl bg-surface border border-border shadow-sm flex items-center gap-4">
              <Link to={`/product/${w.id}`} className="shrink-0">
                <img src={w.img} alt={w.name} className="w-20 h-20 rounded-xl object-cover shrink-0 bg-surface-container" />
              </Link>
              <Link to={`/product/${w.id}`} className="min-w-0 flex-1">
                <p className="text-sm font-bold text-on-surface leading-snug">{w.name}</p>
                <p className="text-base font-extrabold text-secondary mt-1">SAR {w.price}</p>
              </Link>
              <button
                type="button"
                onClick={() => handleAdd(w)}
                className={`h-10 px-4 rounded-xl text-white text-xs font-semibold shrink-0 ${added[w.id] ? 'bg-accent' : 'bg-secondary'}`}
              >
                {added[w.id] ? 'Added' : 'Add to Cart'}
              </button>
              <button
                type="button"
                onClick={() => removeItem(w.id)}
                aria-label="Remove"
                className="w-10 h-10 rounded-xl bg-surface-container text-on-surface-variant flex items-center justify-center shrink-0"
              >
                <span className="material-symbols-rounded text-[18px]">close</span>
              </button>
            </div>
          ))}
        </div>
      </main>
    </ShopLayout>
  );
}
