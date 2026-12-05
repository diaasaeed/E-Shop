import { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import { useAuthFlow } from '../../context/AuthFlowContext';

const STAGES = [
  {
    key: 'processing',
    label: 'New / In Store',
    short: 'New',
    next: 'pending',
    nextLabel: 'Mark Ready (Pending)',
    icon: 'storefront',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    dotClass: 'bg-amber-500',
  },
  {
    key: 'pending',
    label: 'Pending / Ready',
    short: 'Pending',
    next: 'on_the_way',
    nextLabel: 'Send to Delivery',
    icon: 'inventory_2',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    dotClass: 'bg-blue-500',
  },
  {
    key: 'on_the_way',
    label: 'On the Way',
    short: 'On the Way',
    next: 'delivered',
    nextLabel: 'Mark Delivered',
    icon: 'local_shipping',
    badgeClass: 'bg-indigo-50 text-secondary border-indigo-200',
    dotClass: 'bg-secondary',
  },
  {
    key: 'delivered',
    label: 'Delivered',
    short: 'Delivered',
    next: null,
    nextLabel: null,
    icon: 'check_circle',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotClass: 'bg-emerald-600',
  },
  {
    key: 'cancelled',
    label: 'Cancelled',
    short: 'Cancelled',
    next: null,
    nextLabel: null,
    icon: 'cancel',
    badgeClass: 'bg-red-50 text-red-700 border-red-200',
    dotClass: 'bg-red-600',
  },
];

const INITIAL_ORDERS = [
  {
    id: 'ORD-9842',
    date: 'Today, 11:24 AM',
    stage: 'processing',
    customer: { name: 'Mohammed Al-Harbi', phone: '+966 50 482 1930', email: 'm.alharbi@email.com' },
    deliveryType: 'Home Delivery',
    address: 'Riyadh, Al Olaya District, King Fahd Rd, Bldg 42, Apt 8',
    notes: 'Please call 10 minutes before arrival.',
    payment: { method: 'Visa •••• 4242', status: 'Paid', subtotal: 940, shipping: 25, discount: 75, promo: 'WELCOME10', total: 890 },
    items: [
      { name: 'Wireless Studio Headphones', variant: 'Matte Black', qty: 1, price: 650, img: '/img/wireless-headphones.jpg' },
      { name: 'Classic Linen Shirt', variant: 'Sand · Size L', qty: 1, price: 290, img: '/img/linen-shirt.jpg' },
    ],
  },
  {
    id: 'ORD-9841',
    date: 'Today, 10:48 AM',
    stage: 'processing',
    customer: { name: 'Sara Al-Qahtani', phone: '+966 55 910 3421', email: 'sara.q@email.com' },
    deliveryType: 'Home Delivery',
    address: 'Jeddah, Al Rawdah District, Prince Saud Al Faisal St, Villa 19',
    notes: 'Leave with building security if no answer.',
    payment: { method: 'Apple Pay', status: 'Paid', subtotal: 420, shipping: 0, discount: 0, promo: null, total: 420 },
    items: [
      { name: 'Minimalist Leather Watch', variant: 'Tan Strap · 40mm', qty: 1, price: 420, img: '/img/home-0.png' },
    ],
  },
  {
    id: 'ORD-9840',
    date: 'Today, 09:15 AM',
    stage: 'processing',
    customer: { name: 'Khalid Al-Dosari', phone: '+966 54 331 7782', email: 'khalid.d@email.com' },
    deliveryType: 'Store Pickup',
    address: 'Riyadh Park Mall — Branch #02 (Customer Pickup)',
    notes: 'Customer will pick up after 5:00 PM.',
    payment: { method: 'Mada •••• 8814', status: 'Paid', subtotal: 340, shipping: 0, discount: 0, promo: null, total: 340 },
    items: [
      { name: 'Specialty Coffee Beans (1kg)', variant: 'Medium Roast', qty: 2, price: 170, img: '/img/coffee-beans.jpg' },
    ],
  },
  {
    id: 'ORD-9839',
    date: 'Yesterday, 08:40 PM',
    stage: 'pending',
    customer: { name: 'Noura Al-Otaibi', phone: '+966 56 772 0914', email: 'noura.o@email.com' },
    deliveryType: 'Home Delivery',
    address: 'Dammam, Al Shati District, Corniche Rd, Bldg 11, Floor 3',
    notes: 'Ring doorbell twice.',
    payment: { method: 'Cash on Delivery', status: 'Collect SAR 515', subtotal: 490, shipping: 25, discount: 0, promo: null, total: 515 },
    items: [
      { name: 'Urban Running Sneakers', variant: 'Cloud White · EU 39', qty: 1, price: 490, img: '/img/leather-sneakers.jpg' },
    ],
  },
  {
    id: 'ORD-9838',
    date: 'Yesterday, 06:12 PM',
    stage: 'pending',
    customer: { name: 'Fahad Al-Zahrani', phone: '+966 53 118 4509', email: 'fahad.z@email.com' },
    deliveryType: 'Home Delivery',
    address: 'Riyadh, Al Yasmin District, Anas Ibn Malik Rd, House 74',
    notes: 'Fragile item — handle with care.',
    payment: { method: 'Visa •••• 1903', status: 'Paid', subtotal: 1290, shipping: 0, discount: 100, promo: 'VIP100', total: 1190 },
    items: [
      { name: 'Compact Espresso Maker', variant: 'Brushed Steel', qty: 1, price: 1290, img: '/img/espresso-maker.jpg' },
    ],
  },
  {
    id: 'ORD-9836',
    date: 'Yesterday, 02:30 PM',
    stage: 'on_the_way',
    customer: { name: 'Reem Al-Subaie', phone: '+966 50 643 2218', email: 'reem.s@email.com' },
    deliveryType: 'Home Delivery',
    address: 'Khobar, Al Aqrabiyah, 10th Street, Apt 14',
    notes: 'Courier: Aramex Express #ARX-4410',
    payment: { method: 'Mada •••• 5501', status: 'Paid', subtotal: 380, shipping: 25, discount: 0, promo: null, total: 405 },
    items: [
      { name: 'Heavyweight Cotton Hoodie', variant: 'Slate Grey · Size M', qty: 1, price: 380, img: '/img/polo-shirt.jpg' },
    ],
  },
  {
    id: 'ORD-9835',
    date: 'Yesterday, 11:05 AM',
    stage: 'on_the_way',
    customer: { name: 'Omar Al-Mutairi', phone: '+966 59 802 6641', email: 'omar.m@email.com' },
    deliveryType: 'Home Delivery',
    address: 'Riyadh, Al Malqa District, Al Khair Rd, Villa 8',
    notes: 'Courier: SMSA #SM-9921',
    payment: { method: 'Apple Pay', status: 'Paid', subtotal: 540, shipping: 0, discount: 0, promo: null, total: 540 },
    items: [
      { name: 'Classic Denim Jacket', variant: 'Indigo Wash · Size L', qty: 1, price: 420, img: '/img/denim-jacket.jpg' },
      { name: 'Extra Virgin Olive Oil', variant: '500ml Bottle', qty: 1, price: 120, img: '/img/olive-oil.jpg' },
    ],
  },
  {
    id: 'ORD-9832',
    date: '2 days ago',
    stage: 'delivered',
    customer: { name: 'Lama Al-Ghamdi', phone: '+966 55 204 8871', email: 'lama.g@email.com' },
    deliveryType: 'Home Delivery',
    address: 'Jeddah, Al Hamra District, Palestine St, Bldg 30',
    notes: 'Signed by recipient at front desk.',
    payment: { method: 'Visa •••• 7731', status: 'Paid', subtotal: 650, shipping: 0, discount: 0, promo: null, total: 650 },
    items: [
      { name: 'Wireless Studio Headphones', variant: 'Matte Black', qty: 1, price: 650, img: '/img/wireless-headphones.jpg' },
    ],
  },
  {
    id: 'ORD-9829',
    date: '3 days ago',
    stage: 'cancelled',
    customer: { name: 'Tariq Al-Shammari', phone: '+966 54 901 3340', email: 'tariq.s@email.com' },
    deliveryType: 'Home Delivery',
    address: 'Riyadh, Al Narjis District, Street 12',
    notes: 'Cancelled by customer before dispatch.',
    payment: { method: 'Mada •••• 3120', status: 'Refunded', subtotal: 290, shipping: 25, discount: 0, promo: null, total: 315 },
    items: [
      { name: 'Classic Linen Shirt', variant: 'White · Size M', qty: 1, price: 290, img: '/img/linen-shirt.jpg' },
    ],
  },
];

const CATALOG = [
  { id: 'p1', name: 'Wireless Studio Headphones', variant: 'Matte Black', price: 650, img: '/img/wireless-headphones.jpg' },
  { id: 'p2', name: 'Classic Linen Shirt', variant: 'Sand · Size L', price: 290, img: '/img/linen-shirt.jpg' },
  { id: 'p3', name: 'Minimalist Leather Watch', variant: 'Tan Strap · 40mm', price: 420, img: '/img/home-0.png' },
  { id: 'p4', name: 'Specialty Coffee Beans (1kg)', variant: 'Medium Roast', price: 170, img: '/img/coffee-beans.jpg' },
  { id: 'p5', name: 'Urban Running Sneakers', variant: 'Cloud White · EU 42', price: 490, img: '/img/leather-sneakers.jpg' },
  { id: 'p6', name: 'Compact Espresso Maker', variant: 'Brushed Steel', price: 1290, img: '/img/espresso-maker.jpg' },
];

const INITIAL_DRAFT_FORM = {
  name: '',
  phone: '',
  email: '',
  deliveryType: 'Home Delivery',
  address: '',
  paymentMethod: 'Cash on Delivery',
  notes: '',
};

function getStageMeta(key) {
  return STAGES.find((s) => s.key === key) || STAGES[0];
}

export default function AdminOrdersPage() {
  const { showToast } = useAuthFlow();
  const [searchParams, setSearchParams] = useSearchParams();

  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [activeStage, setActiveStage] = useState('processing');
  const [selectedOrderId, setSelectedOrderId] = useState('ORD-9842');
  const [searchQuery, setSearchQuery] = useState('');

  // Quick Create Order Modal state
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [draftForm, setDraftForm] = useState(INITIAL_DRAFT_FORM);
  const [selectedCatalogId, setSelectedCatalogId] = useState('p1');
  const [draftItems, setDraftItems] = useState([{ ...CATALOG[0], qty: 1 }]);

  useEffect(() => {
    document.title = 'Admin Orders Management — E-Shop';
  }, []);

  useEffect(() => {
    if (searchParams.get('action') === 'create') {
      setCreateModalOpen(true);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!createModalOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeCreateOrderModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [createModalOpen]);

  const stageCounts = useMemo(() => {
    const counts = {};
    STAGES.forEach((s) => {
      counts[s.key] = 0;
    });
    orders.forEach((o) => {
      if (counts[o.stage] !== undefined) counts[o.stage] += 1;
    });
    return counts;
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((o) => {
      const matchesStage = o.stage === activeStage;
      const matchesQuery =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.customer.name.toLowerCase().includes(q) ||
        o.customer.phone.toLowerCase().includes(q);
      return matchesStage && matchesQuery;
    });
  }, [orders, activeStage, searchQuery]);

  const selectedOrder = useMemo(() => {
    return (
      orders.find((o) => o.id === selectedOrderId) ||
      orders.find((o) => o.stage === activeStage) ||
      null
    );
  }, [orders, selectedOrderId, activeStage]);

  const selectStage = (key) => {
    setActiveStage(key);
    const firstInStage = orders.find((o) => o.stage === key);
    if (firstInStage) {
      setSelectedOrderId(firstInStage.id);
    }
  };

  const advanceOrderStage = (id) => {
    const target = orders.find((o) => o.id === id);
    if (!target) return;
    const stageMeta = getStageMeta(target.stage);
    if (!stageMeta.next) return;
    const nextMeta = getStageMeta(stageMeta.next);

    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, stage: nextMeta.key } : o))
    );
    setActiveStage(nextMeta.key);
    setSelectedOrderId(id);
    showToast(`Order ${id} moved to "${nextMeta.label}"`, 'check_circle');
  };

  const cancelOrder = (id) => {
    const target = orders.find((o) => o.id === id);
    if (!target || target.stage === 'cancelled' || target.stage === 'delivered') return;

    setOrders((prev) =>
      prev.map((o) =>
        o.id === id
          ? {
              ...o,
              stage: 'cancelled',
              payment: {
                ...o.payment,
                status: o.payment.status === 'Paid' ? 'Refund Pending' : o.payment.status,
              },
            }
          : o
      )
    );
    setActiveStage('cancelled');
    setSelectedOrderId(id);
    showToast(`Order ${id} moved to Cancelled`, 'check_circle');
  };

  const closeCreateOrderModal = () => {
    setCreateModalOpen(false);
    if (searchParams.get('action') === 'create') {
      const next = new URLSearchParams(searchParams);
      next.delete('action');
      setSearchParams(next, { replace: true });
    }
  };

  const addProductToDraft = () => {
    const prod = CATALOG.find((p) => p.id === selectedCatalogId);
    if (!prod) return;
    setDraftItems((prev) => {
      const existing = prev.find((i) => i.id === prod.id);
      if (existing) {
        return prev.map((i) => (i.id === prod.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...prod, qty: 1 }];
    });
  };

  const changeDraftQty = (id, delta) => {
    setDraftItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const draftSubtotal = draftItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const draftShipping =
    draftForm.deliveryType === 'Store Pickup' || draftSubtotal === 0 ? 0 : 25;
  const draftTotal = draftSubtotal + draftShipping;

  const submitCreateOrder = (e) => {
    e.preventDefault();
    if (draftItems.length === 0) {
      showToast('Please add at least one product', 'error');
      return;
    }

    const subtotal = draftItems.reduce((sum, i) => sum + i.price * i.qty, 0);
    const shipping = draftForm.deliveryType === 'Store Pickup' ? 0 : 25;
    const total = subtotal + shipping;
    const newId = `ORD-${9843 + orders.length}`;

    const newOrder = {
      id: newId,
      date: 'Just now',
      stage: 'processing',
      customer: {
        name: draftForm.name.trim(),
        phone: draftForm.phone.trim(),
        email: draftForm.email.trim() || 'customer@email.com',
      },
      deliveryType: draftForm.deliveryType,
      address: draftForm.address.trim(),
      notes: draftForm.notes.trim(),
      payment: {
        method: draftForm.paymentMethod,
        status:
          draftForm.paymentMethod === 'Cash on Delivery'
            ? `Collect SAR ${total}`
            : 'Paid',
        subtotal,
        shipping,
        discount: 0,
        promo: null,
        total,
      },
      items: draftItems.map((i) => ({
        name: i.name,
        variant: i.variant,
        qty: i.qty,
        price: i.price,
        img: i.img,
      })),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setActiveStage('processing');
    setSelectedOrderId(newId);
    setDraftForm(INITIAL_DRAFT_FORM);
    setDraftItems([{ ...CATALOG[0], qty: 1 }]);
    closeCreateOrderModal();
    showToast(`Order ${newId} created successfully`, 'check_circle');
  };

  const selectedStageMeta = selectedOrder ? getStageMeta(selectedOrder.stage) : null;
  const selectedNextMeta =
    selectedStageMeta && selectedStageMeta.next
      ? getStageMeta(selectedStageMeta.next)
      : null;

  return (
    <AdminLayout
      active="orders"
      title="Orders Management"
      subtitle="Track order stages and inspect customer & payment details"
      headerActions={
        <>
          <div className="relative hidden sm:block w-52 md:w-64">
            <span className="material-symbols-rounded text-[18px] text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2">
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search order ID, customer, or phone..."
              className="w-full h-10 pl-9 pr-3 rounded-xl bg-surface-dim border border-border text-xs font-medium text-on-surface placeholder:text-text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
          </div>
          <Link
            to="/admin/create-order"
            className="h-10 px-3 sm:px-4 rounded-xl bg-secondary text-white text-xs font-bold flex items-center gap-1.5 shadow-sm hover:opacity-95 shrink-0"
          >
            <span className="material-symbols-rounded text-[18px]">add</span>
            <span>Create Order</span>
          </Link>
        </>
      }
    >
      <main className="flex-1 p-4 sm:p-8 pb-24 space-y-6 max-w-7xl w-full">
        {/* Mobile Search Bar */}
        <div className="relative sm:hidden">
          <span className="material-symbols-rounded text-[18px] text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2">
            search
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search order ID, customer, or phone..."
            className="w-full h-10 pl-9 pr-3 rounded-xl bg-surface border border-border text-xs font-medium text-on-surface placeholder:text-text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
        </div>

        {/* Stage Summary Cards (Clickable Stage Filters) */}
        <section
          aria-label="Order Stage Counts"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
        >
          {STAGES.map((s) => {
            const count = stageCounts[s.key] || 0;
            const isActive = activeStage === s.key;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => selectStage(s.key)}
                className={`text-left p-4 rounded-2xl bg-surface border ${
                  isActive
                    ? 'border-secondary ring-2 ring-secondary/15'
                    : 'border-border hover:border-secondary/50'
                } shadow-sm transition-all space-y-2`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-on-surface-variant">
                    {s.label}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-lg ${
                      isActive
                        ? 'bg-secondary text-white'
                        : 'bg-surface-container text-on-surface-variant'
                    } flex items-center justify-center shrink-0`}
                  >
                    <span className="material-symbols-rounded text-[18px]">
                      {s.icon}
                    </span>
                  </span>
                </div>
                <p className="text-2xl font-extrabold text-on-surface tabular-nums">
                  {count}
                </p>
              </button>
            );
          })}
        </section>

        {/* Stage Tabs + Split View */}
        <section className="grid grid-cols-12 gap-6 items-start">
          {/* Left: Orders List (7 cols) */}
          <div className="col-span-12 lg:col-span-7 bg-surface rounded-2xl border border-border shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {STAGES.map((s) => {
                  const count = stageCounts[s.key] || 0;
                  const isActive = activeStage === s.key;
                  return (
                    <button
                      key={s.key}
                      type="button"
                      onClick={() => selectStage(s.key)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors ${
                        isActive
                          ? 'bg-secondary text-white shadow-sm'
                          : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      <span>{s.short}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] tabular-nums ${
                          isActive
                            ? 'bg-white text-secondary'
                            : 'bg-surface text-on-surface'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
              <span className="text-xs font-semibold text-on-surface-variant tabular-nums">
                {filteredOrders.length} order{filteredOrders.length === 1 ? '' : 's'}
              </span>
            </div>

            <div className="divide-y divide-border">
              {filteredOrders.length === 0 ? (
                <div className="p-10 text-center space-y-2">
                  <span className="material-symbols-rounded text-[36px] text-text-muted">
                    inbox
                  </span>
                  <p className="text-sm font-bold text-on-surface">
                    No orders in this stage
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    Orders moved into this stage will appear here automatically.
                  </p>
                </div>
              ) : (
                filteredOrders.map((o) => {
                  const isSelected = o.id === selectedOrder?.id;
                  const totalItems = o.items.reduce((acc, item) => acc + item.qty, 0);
                  return (
                    <div
                      key={o.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedOrderId(o.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedOrderId(o.id);
                        }
                      }}
                      className={`p-5 cursor-pointer transition-colors ${
                        isSelected ? 'bg-indigo-50/60' : 'hover:bg-surface-dim'
                      } flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
                    >
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span className="text-sm font-extrabold text-on-surface tabular-nums">
                            {o.id}
                          </span>
                          <span className="text-[11px] font-medium text-on-surface-variant">
                            {o.date}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-on-surface-variant flex-wrap">
                          <span className="font-bold text-on-surface">
                            {o.customer.name}
                          </span>
                          <span>•</span>
                          <span className="tabular-nums">{o.customer.phone}</span>
                          <span>•</span>
                          <span>
                            {totalItems} item{totalItems > 1 ? 's' : ''}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-on-surface-variant">
                          <span className="material-symbols-rounded text-[14px]">
                            {o.deliveryType === 'Store Pickup'
                              ? 'store'
                              : 'local_shipping'}
                          </span>
                          <span className="truncate max-w-md">
                            {o.deliveryType}: {o.address}
                          </span>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                        <div className="sm:text-right">
                          <p className="text-sm font-extrabold text-secondary tabular-nums">
                            SAR {o.payment.total}
                          </p>
                          <p className="text-[11px] font-semibold text-on-surface-variant">
                            {o.payment.method}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right: Order Details Panel (5 cols) */}
          <aside
            aria-label="Order Details"
            className="col-span-12 lg:col-span-5 bg-surface rounded-2xl border border-border shadow-sm p-6 lg:sticky lg:top-24 space-y-5"
          >
            {!selectedOrder ? (
              <div className="py-12 text-center space-y-2">
                <span className="material-symbols-rounded text-[40px] text-text-muted">
                  receipt_long
                </span>
                <p className="text-sm font-bold text-on-surface">Select an order</p>
                <p className="text-xs text-on-surface-variant">
                  Click any order from the list to inspect full address, payment, and
                  customer contact details.
                </p>
              </div>
            ) : (
              <>
                {/* Header & Stage Actions */}
                <div className="pb-4 border-b border-border space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="text-lg font-extrabold text-on-surface tabular-nums">
                          {selectedOrder.id}
                        </h2>
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${selectedStageMeta.badgeClass}`}
                        >
                          {selectedStageMeta.label}
                        </span>
                      </div>
                      <p className="text-xs text-on-surface-variant mt-0.5">
                        Placed {selectedOrder.date}
                      </p>
                    </div>
                    <p className="text-lg font-extrabold text-secondary tabular-nums shrink-0">
                      SAR {selectedOrder.payment.total}
                    </p>
                  </div>

                  {selectedNextMeta && (
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => advanceOrderStage(selectedOrder.id)}
                        className="flex-1 h-10 px-4 rounded-xl bg-secondary text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm hover:opacity-95"
                      >
                        <span>Move to {selectedNextMeta.label}</span>
                        <span className="material-symbols-rounded text-[16px]">
                          arrow_forward
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => cancelOrder(selectedOrder.id)}
                        className="h-10 px-3 rounded-xl border border-red-200 bg-red-50 text-red-700 text-xs font-bold hover:bg-red-100"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>

                {/* Customer Contact Info */}
                <div className="space-y-2">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-on-surface-variant">
                    Customer Contact
                  </h3>
                  <div className="p-3.5 rounded-xl bg-surface-dim border border-border space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-on-surface-variant flex items-center gap-1.5">
                        <span className="material-symbols-rounded text-[16px]">
                          person
                        </span>{' '}
                        Name
                      </span>
                      <span className="font-bold text-on-surface">
                        {selectedOrder.customer.name}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-on-surface-variant flex items-center gap-1.5">
                        <span className="material-symbols-rounded text-[16px]">
                          call
                        </span>{' '}
                        Phone
                      </span>
                      <span className="font-bold text-secondary tabular-nums">
                        {selectedOrder.customer.phone}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-on-surface-variant flex items-center gap-1.5">
                        <span className="material-symbols-rounded text-[16px]">
                          mail
                        </span>{' '}
                        Email
                      </span>
                      <span className="font-semibold text-on-surface truncate">
                        {selectedOrder.customer.email}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Delivery & Address */}
                <div className="space-y-2">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-on-surface-variant">
                    Delivery &amp; Address
                  </h3>
                  <div className="p-3.5 rounded-xl bg-surface-dim border border-border space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-on-surface-variant">Method</span>
                      <span className="font-bold text-on-surface">
                        {selectedOrder.deliveryType}
                      </span>
                    </div>
                    <p className="text-on-surface font-medium leading-relaxed">
                      {selectedOrder.address}
                    </p>
                    {selectedOrder.notes && (
                      <div className="pt-1.5 border-t border-border/70 flex items-start gap-1.5 text-on-surface-variant">
                        <span className="material-symbols-rounded text-[15px] shrink-0 mt-0.5">
                          sticky_note_2
                        </span>
                        <span>{selectedOrder.notes}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Ordered Items */}
                <div className="space-y-2">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-on-surface-variant">
                    Ordered Items ({selectedOrder.items.length})
                  </h3>
                  <div className="space-y-2">
                    {selectedOrder.items.map((item, idx) => (
                      <div
                        key={`${item.name}-${idx}`}
                        className="p-2.5 rounded-xl bg-surface-dim border border-border flex items-center gap-3"
                      >
                        <img
                          src={item.img}
                          alt={item.name}
                          className="w-11 h-11 rounded-lg object-cover bg-surface-container shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-on-surface truncate">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-on-surface-variant">
                            {item.variant} · Qty {item.qty}
                          </p>
                        </div>
                        <span className="text-xs font-extrabold text-on-surface tabular-nums shrink-0">
                          SAR {item.price * item.qty}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Payment & Invoice */}
                <div className="space-y-2">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-on-surface-variant">
                    Payment &amp; Summary
                  </h3>
                  <div className="p-3.5 rounded-xl bg-surface-dim border border-border space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-on-surface-variant">Payment Method</span>
                      <span className="font-bold text-on-surface">
                        {selectedOrder.payment.method}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-on-surface-variant">Payment Status</span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[11px]">
                        {selectedOrder.payment.status}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-border space-y-1.5">
                      <div className="flex justify-between text-on-surface-variant">
                        <span>Subtotal</span>
                        <span className="tabular-nums font-semibold text-on-surface">
                          SAR {selectedOrder.payment.subtotal}
                        </span>
                      </div>
                      <div className="flex justify-between text-on-surface-variant">
                        <span>Shipping</span>
                        <span className="tabular-nums font-semibold text-on-surface">
                          {selectedOrder.payment.shipping === 0
                            ? 'Free'
                            : `SAR ${selectedOrder.payment.shipping}`}
                        </span>
                      </div>
                      {selectedOrder.payment.discount > 0 && (
                        <div className="flex justify-between text-emerald-700 font-semibold">
                          <span>Discount ({selectedOrder.payment.promo})</span>
                          <span className="tabular-nums">
                            - SAR {selectedOrder.payment.discount}
                          </span>
                        </div>
                      )}
                      <div className="pt-1.5 border-t border-border flex justify-between text-sm font-extrabold text-on-surface">
                        <span>Total</span>
                        <span className="text-secondary tabular-nums">
                          SAR {selectedOrder.payment.total}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </aside>
        </section>
      </main>

      {/* Quick Create Order Modal (opened via ?action=create) */}
      {createModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) closeCreateOrderModal();
          }}
          className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-surface rounded-2xl border border-border shadow-xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <h2 className="text-lg font-extrabold text-on-surface">
                  Create New Order
                </h2>
                <p className="text-xs text-on-surface-variant">
                  Add customer, delivery, and products directly from the dashboard
                </p>
              </div>
              <button
                type="button"
                onClick={closeCreateOrderModal}
                className="w-8 h-8 rounded-lg bg-surface-container text-on-surface-variant hover:text-on-surface flex items-center justify-center"
                aria-label="Close modal"
              >
                <span className="material-symbols-rounded text-[18px]">close</span>
              </button>
            </div>

            <form onSubmit={submitCreateOrder} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="co-name"
                    className="block text-xs font-bold text-on-surface mb-1"
                  >
                    Customer Name
                  </label>
                  <input
                    id="co-name"
                    type="text"
                    required
                    value={draftForm.name}
                    onChange={(e) =>
                      setDraftForm((f) => ({ ...f, name: e.target.value }))
                    }
                    placeholder="e.g. Abdullah Al-Mansoor"
                    className="w-full h-10 px-3 rounded-xl bg-surface-dim border border-border text-xs font-medium text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="co-phone"
                    className="block text-xs font-bold text-on-surface mb-1"
                  >
                    Phone Number
                  </label>
                  <input
                    id="co-phone"
                    type="tel"
                    required
                    value={draftForm.phone}
                    onChange={(e) =>
                      setDraftForm((f) => ({ ...f, phone: e.target.value }))
                    }
                    placeholder="+966 50 000 0000"
                    className="w-full h-10 px-3 rounded-xl bg-surface-dim border border-border text-xs font-medium text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="co-email"
                    className="block text-xs font-bold text-on-surface mb-1"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="co-email"
                    type="email"
                    value={draftForm.email}
                    onChange={(e) =>
                      setDraftForm((f) => ({ ...f, email: e.target.value }))
                    }
                    placeholder="customer@email.com"
                    className="w-full h-10 px-3 rounded-xl bg-surface-dim border border-border text-xs font-medium text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="co-delivery-type"
                    className="block text-xs font-bold text-on-surface mb-1"
                  >
                    Delivery Method
                  </label>
                  <select
                    id="co-delivery-type"
                    value={draftForm.deliveryType}
                    onChange={(e) =>
                      setDraftForm((f) => ({ ...f, deliveryType: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-xl bg-surface-dim border border-border text-xs font-semibold text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <option value="Home Delivery">Home Delivery (SAR 25)</option>
                    <option value="Store Pickup">Store Pickup (Free)</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="co-address"
                  className="block text-xs font-bold text-on-surface mb-1"
                >
                  Delivery Address / Branch
                </label>
                <input
                  id="co-address"
                  type="text"
                  required
                  value={draftForm.address}
                  onChange={(e) =>
                    setDraftForm((f) => ({ ...f, address: e.target.value }))
                  }
                  placeholder="City, District, Street, Building..."
                  className="w-full h-10 px-3 rounded-xl bg-surface-dim border border-border text-xs font-medium text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
              </div>

              {/* Products Picker */}
              <div className="space-y-2">
                <label
                  htmlFor="co-product-select"
                  className="block text-xs font-bold text-on-surface"
                >
                  Products
                </label>
                <div className="flex items-center gap-2">
                  <select
                    id="co-product-select"
                    value={selectedCatalogId}
                    onChange={(e) => setSelectedCatalogId(e.target.value)}
                    className="flex-1 h-10 px-3 rounded-xl bg-surface-dim border border-border text-xs font-semibold text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {CATALOG.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} — SAR {p.price.toLocaleString()}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={addProductToDraft}
                    className="h-10 px-3.5 rounded-xl bg-surface-container text-on-surface text-xs font-bold hover:bg-border/70 shrink-0"
                  >
                    + Add
                  </button>
                </div>

                <div className="space-y-2 pt-1">
                  {draftItems.length === 0 ? (
                    <p className="text-xs text-on-surface-variant text-center py-3">
                      No products added yet. Choose a product above.
                    </p>
                  ) : (
                    draftItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-surface-dim border border-border"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={item.img}
                            alt={item.name}
                            className="w-9 h-9 rounded-lg object-cover bg-surface-container shrink-0"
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
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => changeDraftQty(item.id, -1)}
                            className="w-7 h-7 rounded-lg bg-surface border border-border text-xs font-bold text-on-surface hover:bg-surface-container"
                          >
                            -
                          </button>
                          <span className="w-6 text-center text-xs font-bold tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => changeDraftQty(item.id, 1)}
                            className="w-7 h-7 rounded-lg bg-surface border border-border text-xs font-bold text-on-surface hover:bg-surface-container"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="co-payment"
                    className="block text-xs font-bold text-on-surface mb-1"
                  >
                    Payment Method
                  </label>
                  <select
                    id="co-payment"
                    value={draftForm.paymentMethod}
                    onChange={(e) =>
                      setDraftForm((f) => ({ ...f, paymentMethod: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-xl bg-surface-dim border border-border text-xs font-semibold text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <option value="Cash on Delivery">Cash on Delivery</option>
                    <option value="Visa •••• 4242">Visa Card</option>
                    <option value="Mada">Mada</option>
                    <option value="Apple Pay">Apple Pay</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="co-notes"
                    className="block text-xs font-bold text-on-surface mb-1"
                  >
                    Order Notes (Optional)
                  </label>
                  <input
                    id="co-notes"
                    type="text"
                    value={draftForm.notes}
                    onChange={(e) =>
                      setDraftForm((f) => ({ ...f, notes: e.target.value }))
                    }
                    placeholder="Courier instructions..."
                    className="w-full h-10 px-3 rounded-xl bg-surface-dim border border-border text-xs font-medium text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>
              </div>

              {/* Totals Summary */}
              <div className="p-3.5 rounded-xl bg-surface-dim border border-border space-y-1.5 text-xs">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Subtotal</span>
                  <span className="font-bold text-on-surface tabular-nums">
                    SAR {draftSubtotal}
                  </span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Shipping</span>
                  <span className="font-bold text-on-surface tabular-nums">
                    {draftShipping === 0 ? 'Free' : `SAR ${draftShipping}`}
                  </span>
                </div>
                <div className="pt-1.5 border-t border-border flex justify-between text-sm font-extrabold text-on-surface">
                  <span>Total</span>
                  <span className="text-secondary tabular-nums">
                    SAR {draftTotal}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={closeCreateOrderModal}
                  className="h-10 px-4 rounded-xl bg-surface-container text-on-surface text-xs font-bold hover:bg-border/70"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 px-5 rounded-xl bg-secondary text-white text-xs font-bold shadow-sm hover:opacity-95"
                >
                  Create Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
