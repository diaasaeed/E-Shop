import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import { useAuthFlow } from '../../context/AuthFlowContext';

const CATALOG = [
  {
    id: 'p1',
    sku: 'EL-101',
    name: 'Wireless Studio Headphones',
    category: 'Electronics',
    price: 650,
    img: '/img/wireless-headphones.jpg',
  },
  {
    id: 'p2',
    sku: 'CL-204',
    name: 'Classic Linen Shirt',
    category: 'Clothing',
    price: 290,
    img: '/img/linen-shirt.jpg',
  },
  {
    id: 'p3',
    sku: 'AC-309',
    name: 'Minimalist Leather Watch',
    category: 'Accessories',
    price: 420,
    img: '/img/home-0.png',
  },
  {
    id: 'p4',
    sku: 'CF-412',
    name: 'Specialty Coffee Beans (1kg)',
    category: 'Coffee',
    price: 170,
    img: '/img/coffee-beans.jpg',
  },
  {
    id: 'p5',
    sku: 'SH-518',
    name: 'Urban Running Sneakers',
    category: 'Footwear',
    price: 490,
    img: '/img/leather-sneakers.jpg',
  },
  {
    id: 'p6',
    sku: 'EL-122',
    name: 'Compact Espresso Maker',
    category: 'Appliances',
    price: 1290,
    img: '/img/espresso-maker.jpg',
  },
  {
    id: 'p7',
    sku: 'CL-215',
    name: 'Classic Denim Jacket',
    category: 'Clothing',
    price: 420,
    img: '/img/denim-jacket.jpg',
  },
  {
    id: 'p8',
    sku: 'CL-230',
    name: 'Heavyweight Cotton Hoodie',
    category: 'Clothing',
    price: 380,
    img: '/img/polo-shirt.jpg',
  },
  {
    id: 'p9',
    sku: 'GR-601',
    name: 'Extra Virgin Olive Oil',
    category: 'Grocery',
    price: 120,
    img: '/img/olive-oil.jpg',
  },
];

export default function AdminCreateOrderPage() {
  const { showToast } = useAuthFlow();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [productQuery, setProductQuery] = useState('');
  const [orderItems, setOrderItems] = useState([{ ...CATALOG[0], qty: 1 }]);

  useEffect(() => {
    document.title = 'Create Order — E-Shop Admin';
  }, []);

  const searchResults = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    return CATALOG.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
    );
  }, [productQuery]);

  const addProductById = (id) => {
    const prod = CATALOG.find((p) => p.id === id);
    if (!prod) return;
    setOrderItems((prev) => {
      const existing = prev.find((i) => i.id === prod.id);
      if (existing) {
        return prev.map((i) => (i.id === prod.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...prod, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setOrderItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const totalQty = orderItems.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = orderItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal > 0 ? 25 : 0;
  const total = subtotal + shipping;

  const handleCreateOrder = (e) => {
    e.preventDefault();
    if (orderItems.length === 0) {
      showToast('Please add at least one product', 'error');
      return;
    }

    const name = customerName.trim();
    showToast(`Cash order created for ${name}`, 'check_circle');
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
    setProductQuery('');
    setOrderItems([{ ...CATALOG[0], qty: 1 }]);
  };

  return (
    <AdminLayout
      active="create-order"
      title="Create Order"
      subtitle="Quickly place a cash-on-delivery order for a customer"
      headerActions={
        <Link
          to="/admin/orders"
          className="h-10 px-3 sm:px-4 rounded-xl bg-surface-container text-on-surface text-xs font-bold flex items-center gap-1.5 hover:bg-border/70 transition-colors shrink-0"
        >
          <span className="material-symbols-rounded text-[18px]">arrow_back</span>
          <span className="hidden sm:inline">Back to Orders</span>
        </Link>
      }
    >
      <main className="flex-1 p-4 sm:p-8 pb-24 max-w-6xl w-full">
        <form
          onSubmit={handleCreateOrder}
          className="grid grid-cols-12 gap-6 items-start"
        >
          {/* Left Column (7 cols): Customer Info & Products */}
          <div className="col-span-12 lg:col-span-7 space-y-6">
            {/* Customer & Address Card */}
            <section className="p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-4">
              <h2 className="text-base font-bold text-on-surface">
                Customer &amp; Delivery Address
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cust-name"
                    className="block text-xs font-bold text-on-surface mb-1.5"
                  >
                    Customer Name
                  </label>
                  <input
                    id="cust-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Abdullah Al-Mansoor"
                    className="w-full h-11 px-3.5 rounded-xl bg-surface-dim border border-border text-sm font-medium text-on-surface placeholder:text-text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cust-phone"
                    className="block text-xs font-bold text-on-surface mb-1.5"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="cust-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+966 50 000 0000"
                    className="w-full h-11 px-3.5 rounded-xl bg-surface-dim border border-border text-sm font-medium text-on-surface placeholder:text-text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="cust-address"
                  className="block text-xs font-bold text-on-surface mb-1.5"
                >
                  Address
                </label>
                <textarea
                  id="cust-address"
                  rows={3}
                  required
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="Write full delivery address (City, District, Street, Building)..."
                  className="w-full p-3.5 rounded-xl bg-surface-dim border border-border text-sm font-medium text-on-surface placeholder:text-text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary resize-none"
                />
              </div>
            </section>

            {/* Products Card */}
            <section className="p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-on-surface">
                  Order Products
                </h2>
                <span className="text-xs font-semibold text-on-surface-variant tabular-nums">
                  {totalQty} item{totalQty === 1 ? '' : 's'}
                </span>
              </div>

              {/* Live Product Search */}
              <div className="space-y-2.5">
                <div className="relative">
                  <span className="material-symbols-rounded text-[18px] text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2">
                    search
                  </span>
                  <input
                    type="search"
                    value={productQuery}
                    onChange={(e) => setProductQuery(e.target.value)}
                    placeholder="Search products by name, category, or SKU..."
                    className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-surface-dim border border-border text-sm font-medium text-on-surface placeholder:text-text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>

                {/* Search Results */}
                <div className="max-h-48 overflow-y-auto rounded-xl border border-border divide-y divide-border bg-surface-dim/50">
                  {searchResults.length === 0 ? (
                    <p className="text-xs text-on-surface-variant text-center py-4">
                      No matching products found.
                    </p>
                  ) : (
                    searchResults.map((p) => {
                      const inOrder = orderItems.find((i) => i.id === p.id);
                      return (
                        <div
                          key={p.id}
                          className="px-3.5 py-2.5 flex items-center justify-between gap-3 bg-surface hover:bg-surface-dim transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={p.img}
                              alt={p.name}
                              className="w-9 h-9 rounded-lg object-cover bg-surface-container shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-on-surface truncate">
                                {p.name}
                              </p>
                              <p className="text-[11px] text-on-surface-variant">
                                {p.category} · {p.sku} ·{' '}
                                <strong className="text-on-surface tabular-nums">
                                  SAR {p.price}
                                </strong>
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => addProductById(p.id)}
                            className={`h-8 px-3 rounded-lg ${
                              inOrder
                                ? 'bg-indigo-50 text-secondary border border-indigo-200'
                                : 'bg-secondary text-white'
                            } text-[11px] font-bold flex items-center gap-1 shrink-0 hover:opacity-95`}
                          >
                            <span className="material-symbols-rounded text-[15px]">
                              add
                            </span>
                            <span>{inOrder ? `Add (${inOrder.qty})` : 'Add'}</span>
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Added Items */}
              <div className="pt-2 border-t border-border space-y-2">
                <p className="text-xs font-extrabold uppercase tracking-wider text-on-surface-variant">
                  Added to Order
                </p>
                <div className="space-y-2.5">
                  {orderItems.length === 0 ? (
                    <p className="text-xs text-on-surface-variant text-center py-6 bg-surface-dim rounded-xl border border-border">
                      No products added yet. Search and click Add above.
                    </p>
                  ) : (
                    orderItems.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 rounded-xl bg-surface-dim border border-border flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={item.img}
                            alt={item.name}
                            className="w-11 h-11 rounded-lg object-cover bg-surface-container shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-on-surface truncate">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-on-surface-variant tabular-nums">
                              SAR {item.price} each
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, -1)}
                              className="w-7 h-7 rounded-lg bg-surface border border-border text-xs font-bold text-on-surface hover:bg-surface-container"
                            >
                              -
                            </button>
                            <span className="w-6 text-center text-xs font-bold tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, 1)}
                              className="w-7 h-7 rounded-lg bg-surface border border-border text-xs font-bold text-on-surface hover:bg-surface-container"
                            >
                              +
                            </button>
                          </div>
                          <span className="w-16 sm:w-20 text-right text-xs font-extrabold text-on-surface tabular-nums">
                            SAR {item.price * item.qty}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Right Column (5 cols): Cash Summary & Submit */}
          <aside className="col-span-12 lg:col-span-5 p-6 rounded-2xl bg-surface border border-border shadow-sm lg:sticky lg:top-24 space-y-5">
            <h2 className="text-base font-bold text-on-surface">Order Summary</h2>

            {/* Fixed Cash Payment */}
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white text-emerald-700 flex items-center justify-center border border-emerald-200 shrink-0">
                  <span className="material-symbols-rounded fill-1 text-[20px]">
                    payments
                  </span>
                </div>
                <div>
                  <p className="text-xs font-extrabold text-emerald-800">
                    Payment Method
                  </p>
                  <p className="text-sm font-bold text-on-surface">
                    Cash on Delivery
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-white text-emerald-700 border border-emerald-200 text-[11px] font-bold shrink-0">
                Cash Only
              </span>
            </div>

            {/* Totals */}
            <div className="p-4 rounded-xl bg-surface-dim border border-border space-y-2.5 text-sm">
              <div className="flex items-center justify-between text-on-surface-variant">
                <span>Subtotal</span>
                <span className="font-bold text-on-surface tabular-nums">
                  SAR {subtotal}
                </span>
              </div>
              <div className="flex items-center justify-between text-on-surface-variant">
                <span>Delivery Fee</span>
                <span className="font-bold text-on-surface tabular-nums">
                  {shipping === 0 ? 'SAR 0' : `SAR ${shipping}`}
                </span>
              </div>
              <div className="pt-2.5 border-t border-border flex items-center justify-between text-base font-extrabold text-on-surface">
                <span>Total to Collect</span>
                <span className="text-secondary tabular-nums">SAR {total}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-secondary text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:opacity-95"
            >
              <span className="material-symbols-rounded text-[20px]">
                check_circle
              </span>
              <span>Create Order</span>
            </button>

            <Link
              to="/admin/orders"
              className="w-full h-10 rounded-xl bg-surface-container text-on-surface text-xs font-bold flex items-center justify-center hover:bg-border/70 transition-colors"
            >
              Cancel &amp; Back to Orders
            </Link>
          </aside>
        </form>
      </main>
    </AdminLayout>
  );
}
