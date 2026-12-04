import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ShopLayout from '../components/ShopLayout';

const ORDERS = [
  { id: 1048, status: 'active', label: 'On the Way', badge: 'bg-secondary/10 text-secondary', date: 'Dec 2, 2026 • 4:15 PM', total: 'SAR 649' },
  { id: 1045, status: 'active', label: 'Preparing', badge: 'bg-amber-50 text-amber-800 border border-amber-200', date: 'Dec 2, 2026 • 2:40 PM', total: 'SAR 1,368' },
  { id: 1039, status: 'delivered', label: 'Delivered', badge: 'bg-emerald-50 text-emerald-800 border border-emerald-200', date: 'Nov 28, 2026 • 7:20 PM', total: 'SAR 449' },
  { id: 1032, status: 'cancelled', label: 'Cancelled', badge: 'bg-red-50 text-red-700 border border-red-200', date: 'Nov 21, 2026 • 11:05 AM', total: 'SAR 540' },
];

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'delivered', label: 'Delivered' },
  { key: 'cancelled', label: 'Cancelled' },
];

export default function OrdersPage() {
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    document.title = 'E-Shop — Orders';
  }, []);

  const count = (key) => (key === 'all' ? ORDERS.length : ORDERS.filter((o) => o.status === key).length);
  const visible = ORDERS.filter((o) => filter === 'all' || o.status === filter);

  return (
    <ShopLayout active="orders">
      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-10">
        <div className="mb-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-on-surface-variant mb-3">
            <Link to="/home" className="hover:text-secondary transition-colors">Home</Link>
            <span className="material-symbols-rounded text-[16px]">chevron_right</span>
            <span className="text-on-surface font-semibold">My Orders</span>
          </nav>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-on-surface">My Orders</h1>
              <p className="text-sm text-on-surface-variant mt-1">Select an order to view full product details, reorder, or contact support.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={
                    'h-9 px-4 rounded-full text-xs font-semibold transition-colors ' +
                    (filter === f.key
                      ? 'bg-secondary text-white'
                      : 'bg-surface border border-border text-on-surface-variant hover:border-secondary/50')
                  }
                >
                  {f.label} ({count(f.key)})
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-3.5">
          {visible.map((o) => (
            <Link
              key={o.id}
              to={`/orders/${o.id}`}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface border border-border rounded-2xl p-5 shadow-sm hover:border-secondary/60 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="text-lg font-extrabold text-on-surface">Order #{o.id}</span>
                  <span className={`px-3 py-0.5 rounded-full text-xs font-bold ${o.badge}`}>{o.label}</span>
                </div>
                <p className="text-sm text-on-surface-variant">{o.date}</p>
              </div>
              <div className="flex items-center justify-between sm:justify-start gap-5">
                <span className="text-xl font-extrabold text-on-surface tabular-nums">{o.total}</span>
                <span className="h-9 px-3.5 rounded-xl bg-surface-container text-xs font-semibold text-on-surface inline-flex items-center gap-1">
                  <span>View Details</span>
                  <span className="material-symbols-rounded text-[16px]">chevron_right</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </ShopLayout>
  );
}
