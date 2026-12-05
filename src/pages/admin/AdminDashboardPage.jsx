import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import { useAuthFlow } from '../../context/AuthFlowContext';

const WEEK_DATA = [
  { label: 'Sat', val: 14200, h: '52%' },
  { label: 'Sun', val: 16800, h: '64%' },
  { label: 'Mon', val: 13400, h: '48%' },
  { label: 'Tue', val: 19500, h: '76%' },
  { label: 'Wed', val: 22100, h: '88%' },
  { label: 'Thu', val: 24800, h: '98%' },
  { label: 'Fri', val: 17650, h: '68%' },
];

const MONTH_DATA = [
  { label: 'Wk 1', val: 26400, h: '62%' },
  { label: 'Wk 2', val: 31200, h: '76%' },
  { label: 'Wk 3', val: 29800, h: '72%' },
  { label: 'Wk 4', val: 41050, h: '98%' },
];

const INITIAL_ORDERS = [
  { id: '#ES-1084', customer: 'Mohammed Al-Otaibi', total: 625, payment: 'Cash on Delivery', status: 'Processing' },
  { id: '#ES-1083', customer: 'Sara Al-Harbi', total: 440, payment: 'Visa •• 4242', status: 'On the Way' },
  { id: '#ES-1082', customer: 'Khalid Al-Dosari', total: 215, payment: 'InstaPay', status: 'Delivered' },
  { id: '#ES-1081', customer: 'Noura Al-Qahtani', total: 899, payment: 'Visa •• 8810', status: 'Delivered' },
];

const INITIAL_PRODUCTS = [
  { id: 1, name: 'Tailored Sand Linen Shirt', category: 'Clothing', price: 145, stock: 28, active: true, img: '/img/linen-shirt.jpg' },
  { id: 2, name: 'Wireless Pro Headphones', category: 'Electronics', price: 240, stock: 12, active: true, img: '/img/wireless-headphones.jpg' },
  { id: 3, name: 'Classic Leather Sneakers', category: 'Footwear', price: 215, stock: 4, active: true, img: '/img/leather-sneakers.jpg' },
  { id: 4, name: 'Smart Pulse Watch v4', category: 'Electronics', price: 440, stock: 19, active: true, img: '/img/home-0.png' },
];

const TAB_TITLES = {
  overview: 'Reports & Overview',
  orders: 'Orders Control',
  products: 'Products & Stock',
  controls: 'App Controls',
};

const DASHBOARD_TABS = [
  { key: 'overview', label: 'Overview & Reports', icon: 'analytics' },
  { key: 'orders', label: 'Orders', icon: 'receipt_long' },
  { key: 'products', label: 'Products & Stock', icon: 'inventory_2' },
  { key: 'controls', label: 'App Controls', icon: 'tune' },
];

export default function AdminDashboardPage() {
  const { showToast } = useAuthFlow();
  const chartRef = useRef(null);

  const [activeTab, setActiveTab] = useState('overview');
  const [reportRange, setReportRange] = useState('week');
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [orderFilter, setOrderFilter] = useState('all');
  const [products, setProducts] = useState(INITIAL_PRODUCTS);

  const [appOnline, setAppOnline] = useState(true);
  const [guestCheckout, setGuestCheckout] = useState(true);
  const [codEnabled, setCodEnabled] = useState(true);
  const [stdShipping, setStdShipping] = useState('25');
  const [activePromo, setActivePromo] = useState('SAVE20');

  useEffect(() => {
    document.title = 'Admin Dashboard & Reports — E-Shop';
  }, []);

  const chartData = reportRange === 'week' ? WEEK_DATA : MONTH_DATA;
  const filteredOrders =
    orderFilter === 'all' ? orders : orders.filter((o) => o.status === orderFilter);

  const handleUpdateOrderStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    showToast(`Order ${id} marked as ${status}`, 'check_circle');
  };

  const handleToggleProductVisible = (id, name) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p))
    );
    showToast(`${name} visibility updated`, 'check_circle');
  };

  const handleToggleStoreOnline = (checked) => {
    setAppOnline(checked);
    showToast(
      checked ? 'Storefront is now online' : 'Maintenance mode enabled',
      'check_circle'
    );
  };

  const scrollToChart = () => {
    chartRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AdminLayout
      active="dashboard"
      title={TAB_TITLES[activeTab]}
      subtitle="Monitor sales performance and control your mobile & web app"
      appOnline={appOnline}
      headerActions={
        <>
          <Link
            to="/admin/create-order"
            className="h-10 px-3 sm:px-4 rounded-xl bg-surface-container text-on-surface text-xs font-bold flex items-center gap-1.5 hover:bg-border/70 transition-colors"
          >
            <span className="material-symbols-rounded text-[18px]">add</span>
            <span className="hidden sm:inline">Create Order</span>
          </Link>
          <button
            type="button"
            onClick={() => showToast('Sales report summary generated', 'check_circle')}
            className="h-10 px-3 sm:px-4 rounded-xl bg-secondary text-white text-xs font-bold flex items-center gap-2 shadow-sm hover:opacity-95"
          >
            <span className="material-symbols-rounded text-[18px]">assessment</span>
            <span className="hidden sm:inline">Generate Report</span>
          </button>
        </>
      }
    >
      <main className="flex-1 p-4 sm:p-8 pb-24 space-y-6 max-w-6xl w-full">
        {/* Dashboard Section Tabs */}
        <div
          role="tablist"
          aria-label="Dashboard sections"
          className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-surface border border-border shadow-sm overflow-x-auto"
        >
          {DASHBOARD_TABS.map((tab) => {
            const isSelected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.key)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-secondary text-white shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                <span className={`material-symbols-rounded text-[18px] ${isSelected ? 'fill-1' : ''}`}>
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW & REPORTS */}
        {activeTab === 'overview' && (
          <section id="tab-overview" className="space-y-6">
            {/* 5 Main Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <Link
                to="/admin/orders"
                className="block text-left p-6 rounded-2xl bg-surface border border-border shadow-sm hover:border-secondary/60 transition-colors space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-on-surface-variant">Orders</span>
                  <span className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                    <span className="material-symbols-rounded fill-1 text-[20px]">receipt_long</span>
                  </span>
                </div>
                <p className="text-3xl font-extrabold text-on-surface tabular-nums">1,084</p>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-xs font-bold">
                    18 new
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-secondary text-xs font-bold">
                    12 on the way
                  </span>
                </div>
              </Link>

              <button
                type="button"
                onClick={() => setActiveTab('products')}
                className="text-left p-6 rounded-2xl bg-surface border border-border shadow-sm hover:border-secondary/60 transition-colors space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-on-surface-variant">Products</span>
                  <span className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                    <span className="material-symbols-rounded fill-1 text-[20px]">inventory_2</span>
                  </span>
                </div>
                <p className="text-3xl font-extrabold text-on-surface tabular-nums">42</p>
                <span className="inline-flex px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                  39 active · 3 hidden
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('products')}
                className="text-left p-6 rounded-2xl bg-surface border border-border shadow-sm hover:border-secondary/60 transition-colors space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-on-surface-variant">Categories</span>
                  <span className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                    <span className="material-symbols-rounded fill-1 text-[20px]">grid_view</span>
                  </span>
                </div>
                <p className="text-3xl font-extrabold text-on-surface tabular-nums">6</p>
                <span className="inline-flex px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-xs font-semibold">
                  Electronics, Clothing, Coffee &amp; more
                </span>
              </button>

              <button
                type="button"
                onClick={() => showToast('3,420 registered app users', 'check_circle')}
                className="text-left p-6 rounded-2xl bg-surface border border-border shadow-sm hover:border-secondary/60 transition-colors space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-on-surface-variant">Users</span>
                  <span className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                    <span className="material-symbols-rounded fill-1 text-[20px]">group</span>
                  </span>
                </div>
                <p className="text-3xl font-extrabold text-on-surface tabular-nums">3,420</p>
                <span className="inline-flex px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                  +124 new this week
                </span>
              </button>

              <button
                type="button"
                onClick={scrollToChart}
                className="text-left p-6 rounded-2xl bg-surface border border-border shadow-sm hover:border-secondary/60 transition-colors space-y-3 sm:col-span-2 lg:col-span-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-on-surface-variant">Reports</span>
                  <span className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                    <span className="material-symbols-rounded fill-1 text-[20px]">analytics</span>
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4 flex-wrap">
                  <p className="text-3xl font-extrabold text-secondary tabular-nums">SAR 128,450</p>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                    +14.2% this month
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant">
                  Daily &amp; monthly sales, top categories, and order performance
                </p>
              </button>
            </div>

            {/* Sales Report Chart */}
            <div className="grid grid-cols-12 gap-6 items-stretch">
              <div className="col-span-12 p-6 rounded-2xl bg-surface border border-border shadow-sm flex flex-col justify-between gap-5">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <h2 className="text-base font-bold text-on-surface">Sales Report</h2>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      {reportRange === 'week'
                        ? 'Daily revenue across Mobile & Web'
                        : 'Weekly revenue across Mobile & Web'}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 p-1 rounded-xl bg-surface-container">
                    <button
                      type="button"
                      onClick={() => setReportRange('week')}
                      className={
                        reportRange === 'week'
                          ? 'px-3 py-1.5 rounded-lg bg-surface text-secondary text-xs font-bold shadow-sm'
                          : 'px-3 py-1.5 rounded-lg text-on-surface-variant text-xs font-semibold'
                      }
                    >
                      7 Days
                    </button>
                    <button
                      type="button"
                      onClick={() => setReportRange('month')}
                      className={
                        reportRange === 'month'
                          ? 'px-3 py-1.5 rounded-lg bg-surface text-secondary text-xs font-bold shadow-sm'
                          : 'px-3 py-1.5 rounded-lg text-on-surface-variant text-xs font-semibold'
                      }
                    >
                      30 Days
                    </button>
                  </div>
                </div>

                <div
                  ref={chartRef}
                  id="chart-bars"
                  className="h-48 flex items-end justify-between gap-3 pt-4 border-b border-border pb-2"
                >
                  {chartData.map((d) => (
                    <div
                      key={d.label}
                      className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
                    >
                      <span className="text-[11px] font-bold text-on-surface-variant tabular-nums">
                        {(d.val / 1000).toFixed(1)}k
                      </span>
                      <div
                        className="w-full max-w-[44px] rounded-t-xl bg-secondary/90 hover:bg-secondary transition-colors"
                        style={{ height: d.h }}
                      />
                      <span className="text-xs font-semibold text-on-surface-variant">
                        {d.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-4 flex-wrap text-xs text-on-surface-variant">
                  <span>
                    Top Category: <strong className="text-on-surface">Electronics (44%)</strong>
                  </span>
                  <span>
                    Avg. Order Value:{' '}
                    <strong className="text-secondary tabular-nums">SAR 318</strong>
                  </span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TAB 2: ORDERS CONTROL */}
        {activeTab === 'orders' && (
          <section id="tab-orders" className="space-y-5">
            <div className="p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <h2 className="text-base font-bold text-on-surface">All Orders</h2>
                <select
                  value={orderFilter}
                  onChange={(e) => setOrderFilter(e.target.value)}
                  aria-label="Filter orders by status"
                  className="h-10 px-3 rounded-xl bg-surface-dim border border-border text-xs font-semibold text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <option value="all">All Statuses</option>
                  <option value="Processing">Processing</option>
                  <option value="On the Way">On the Way</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-border text-xs text-on-surface-variant">
                      <th className="pb-3 font-semibold">Order ID</th>
                      <th className="pb-3 font-semibold">Customer</th>
                      <th className="pb-3 font-semibold">Total</th>
                      <th className="pb-3 font-semibold">Payment</th>
                      <th className="pb-3 font-semibold">Update Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle">
                    {filteredOrders.map((o) => (
                      <tr key={o.id}>
                        <td className="py-3.5 font-bold text-on-surface tabular-nums">{o.id}</td>
                        <td className="py-3.5 text-on-surface">{o.customer}</td>
                        <td className="py-3.5 font-bold text-secondary tabular-nums">
                          SAR {o.total}
                        </td>
                        <td className="py-3.5 text-on-surface-variant text-xs">{o.payment}</td>
                        <td className="py-3.5">
                          <select
                            value={o.status}
                            onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                            aria-label={`Status for ${o.id}`}
                            className="h-9 px-2.5 rounded-lg bg-surface-dim border border-border text-xs font-bold text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          >
                            <option value="Processing">Processing</option>
                            <option value="On the Way">On the Way</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* TAB 3: PRODUCTS & STOCK */}
        {activeTab === 'products' && (
          <section id="tab-products" className="space-y-5">
            <div className="p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <h2 className="text-base font-bold text-on-surface">Products &amp; Inventory</h2>
                <button
                  type="button"
                  onClick={() => showToast('New product draft created', 'check_circle')}
                  className="h-10 px-4 rounded-xl bg-secondary text-white text-xs font-bold flex items-center gap-1.5 hover:opacity-95"
                >
                  <span className="material-symbols-rounded text-[16px]">add</span>
                  <span>Add Product</span>
                </button>
              </div>
              <div className="divide-y divide-border-subtle">
                {products.map((p) => (
                  <div
                    key={p.id}
                    className="py-3.5 flex items-center justify-between gap-4 flex-wrap"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={p.img}
                        alt={p.name}
                        className="w-12 h-12 rounded-xl object-cover bg-surface-container shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-on-surface truncate">{p.name}</p>
                        <p className="text-xs text-on-surface-variant">
                          {p.category} · <span className="tabular-nums">SAR {p.price}</span>
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold tabular-nums ${
                          p.stock < 10
                            ? 'bg-red-50 text-red-700'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {p.stock} in stock
                      </span>
                      <label className="flex items-center gap-2 text-xs font-semibold text-on-surface cursor-pointer">
                        <input
                          type="checkbox"
                          checked={p.active}
                          onChange={() => handleToggleProductVisible(p.id, p.name)}
                          className="w-4 h-4 rounded text-secondary focus-visible:ring-2 focus-visible:ring-primary"
                        />
                        <span>Visible</span>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* TAB 4: APP CONTROLS */}
        {activeTab === 'controls' && (
          <section id="tab-controls" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-4">
              <h2 className="text-base font-bold text-on-surface">Storefront &amp; Checkout</h2>
              <div className="space-y-3">
                <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-surface-dim border border-border cursor-pointer">
                  <div>
                    <p className="text-sm font-bold text-on-surface">Storefront Online</p>
                    <p className="text-xs text-on-surface-variant">
                      Turn off to show maintenance notice
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={appOnline}
                    onChange={(e) => handleToggleStoreOnline(e.target.checked)}
                    className="w-5 h-5 rounded text-secondary focus-visible:ring-2 focus-visible:ring-primary shrink-0"
                  />
                </label>

                <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-surface-dim border border-border cursor-pointer">
                  <div>
                    <p className="text-sm font-bold text-on-surface">Guest Checkout</p>
                    <p className="text-xs text-on-surface-variant">
                      Allow ordering without signing in
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={guestCheckout}
                    onChange={(e) => {
                      setGuestCheckout(e.target.checked);
                      showToast('Guest checkout updated', 'check_circle');
                    }}
                    className="w-5 h-5 rounded text-secondary focus-visible:ring-2 focus-visible:ring-primary shrink-0"
                  />
                </label>

                <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-surface-dim border border-border cursor-pointer">
                  <div>
                    <p className="text-sm font-bold text-on-surface">Cash on Delivery (COD)</p>
                    <p className="text-xs text-on-surface-variant">
                      Enable COD option at payment step
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={codEnabled}
                    onChange={(e) => {
                      setCodEnabled(e.target.checked);
                      showToast('COD setting updated', 'check_circle');
                    }}
                    className="w-5 h-5 rounded text-secondary focus-visible:ring-2 focus-visible:ring-primary shrink-0"
                  />
                </label>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-4">
              <h2 className="text-base font-bold text-on-surface">Delivery &amp; Promotions</h2>
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="std-ship"
                    className="block text-xs font-bold text-on-surface mb-1"
                  >
                    Standard Shipping Fee (SAR)
                  </label>
                  <input
                    id="std-ship"
                    type="number"
                    value={stdShipping}
                    onChange={(e) => setStdShipping(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-surface-dim border border-border text-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="active-promo"
                    className="block text-xs font-bold text-on-surface mb-1"
                  >
                    Active Promo Code
                  </label>
                  <input
                    id="active-promo"
                    type="text"
                    value={activePromo}
                    onChange={(e) => setActivePromo(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-surface-dim border border-border text-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => showToast('App settings saved & published', 'check_circle')}
                  className="w-full h-11 rounded-xl bg-secondary text-white text-sm font-bold hover:opacity-95"
                >
                  Save &amp; Publish Changes
                </button>
              </div>
            </div>
          </section>
        )}
      </main>
    </AdminLayout>
  );
}
