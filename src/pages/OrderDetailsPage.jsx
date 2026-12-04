import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ShopLayout from '../components/ShopLayout';
import { useShop } from '../context/ShopContext';

const SHIRT = {
  name: 'Tailored Sand Linen Shirt',
  meta: 'Color: Sand Beige • Size: M • Qty: 1',
  price: 145,
  img: '/img/linen-shirt.jpg',
};
const JACKET = {
  name: 'Classic Indigo Denim Jacket',
  meta: 'Color: Indigo • Size: L • Qty: 1',
  price: 265,
  img: '/img/denim-jacket.jpg',
};

const STATUS = {
  onway: { label: 'On the Way', badge: 'bg-secondary/10 text-secondary' },
  preparing: { label: 'Preparing', badge: 'bg-amber-50 text-amber-800 border border-amber-200' },
  delivered: { label: 'Delivered', badge: 'bg-emerald-50 text-emerald-800 border border-emerald-200' },
  cancelled: { label: 'Cancelled', badge: 'bg-red-50 text-red-700 border border-red-200' },
};

const ORDERS = {
  1048: { status: 'onway', date: 'Dec 2, 2026 • 4:15 PM', items: [SHIRT, JACKET], delivery: 39 },
  1045: { status: 'preparing', date: 'Dec 2, 2026 • 2:40 PM', items: [SHIRT, JACKET], delivery: 39 },
  1039: { status: 'delivered', date: 'Nov 28, 2026 • 7:20 PM', items: [SHIRT, JACKET], delivery: 39 },
  1032: { status: 'cancelled', date: 'Nov 21, 2026 • 11:05 AM', items: [SHIRT, JACKET], delivery: 39 },
};

export default function OrderDetailsPage() {
  const { id } = useParams();
  const [added, setAdded] = useState(false);
  const { addToCart } = useShop();

  useEffect(() => {
    document.title = 'E-Shop — Order Details';
  }, []);

  useEffect(() => {
    setAdded(false);
  }, [id]);

  const order = ORDERS[id] || ORDERS[1039];
  const st = STATUS[order.status];
  const subtotal = order.items.reduce((s, i) => s + i.price, 0);
  const total = subtotal + order.delivery;

  const reorder = () => {
    order.items.forEach((i) => addToCart(i.name, 1));
    setAdded(true);
  };

  return (
    <ShopLayout active="orders">
      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-10 space-y-6">
        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-on-surface-variant mb-3">
            <Link to="/home" className="hover:text-secondary transition-colors">Home</Link>
            <span className="material-symbols-rounded text-[16px]">chevron_right</span>
            <Link to="/orders" className="hover:text-secondary transition-colors">My Orders</Link>
            <span className="material-symbols-rounded text-[16px]">chevron_right</span>
            <span className="text-on-surface font-semibold">Order #{id}</span>
          </nav>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-extrabold tracking-tight text-on-surface">Order #{id}</h1>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${st.badge}`}>{st.label}</span>
            </div>
            <span className="text-sm text-on-surface-variant">{order.date}</span>
          </div>
        </div>

        <section className="bg-surface border border-border rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-on-surface">Order Products</h2>
            <span className="text-xs font-semibold text-on-surface-variant">{order.items.length} items</span>
          </div>
          <div className="divide-y divide-border-subtle">
            {order.items.map((i) => (
              <div key={i.name} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <img src={i.img} alt={i.name} className="w-16 h-16 rounded-xl object-cover bg-surface-container shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-on-surface truncate">{i.name}</p>
                    <p className="text-xs text-on-surface-variant mt-1">{i.meta}</p>
                  </div>
                </div>
                <span className="text-base font-extrabold text-on-surface tabular-nums shrink-0">SAR {i.price}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 text-sm sm:min-w-[220px]">
            <div className="flex items-center justify-between gap-8 text-on-surface-variant">
              <span>Subtotal</span>
              <span className="font-semibold text-on-surface tabular-nums">SAR {subtotal}</span>
            </div>
            <div className="flex items-center justify-between gap-8 text-on-surface-variant">
              <span>Delivery</span>
              <span className="font-semibold text-on-surface tabular-nums">SAR {order.delivery}</span>
            </div>
            <div className="pt-2 border-t border-border-subtle flex items-center justify-between gap-8 text-base font-extrabold text-on-surface">
              <span>Total</span>
              <span className="tabular-nums">SAR {total}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={reorder}
              className={
                'h-11 px-6 rounded-xl text-white text-sm font-bold inline-flex items-center gap-2 hover:bg-secondary/90 transition-colors ' +
                (added ? 'bg-accent' : 'bg-secondary')
              }
            >
              <span className="material-symbols-rounded text-[18px]">{added ? 'check' : 'replay'}</span>
              <span>{added ? 'Added to Cart' : 'Reorder'}</span>
            </button>
            <a
              href="tel:+966800123456"
              className="h-11 px-5 rounded-xl bg-surface-container border border-border text-sm font-semibold text-on-surface inline-flex items-center gap-2 hover:bg-border/60 transition-colors"
            >
              <span className="material-symbols-rounded text-[18px] text-secondary">support_agent</span>
              <span>Support</span>
            </a>
          </div>
        </section>
      </main>
    </ShopLayout>
  );
}
