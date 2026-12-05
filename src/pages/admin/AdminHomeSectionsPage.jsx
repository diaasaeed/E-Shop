import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { useAuthFlow } from '../../context/AuthFlowContext';

const CATALOG_PRODUCTS = [
  {
    code: 'PRD-101',
    name: 'Tailored Sand Linen Shirt',
    category: 'Clothing & Apparel',
    price: 145,
    img: '/img/linen-shirt.jpg',
  },
  {
    code: 'PRD-102',
    name: 'Classic Denim Jacket',
    category: 'Clothing & Apparel',
    price: 265,
    img: '/img/denim-jacket.jpg',
  },
  {
    code: 'PRD-103',
    name: 'Wireless Pro Headphones',
    category: 'Electronics',
    price: 240,
    img: '/img/wireless-headphones.jpg',
  },
  {
    code: 'PRD-104',
    name: 'Classic Leather Sneakers',
    category: 'Footwear',
    price: 215,
    img: '/img/leather-sneakers.jpg',
  },
  {
    code: 'PRD-105',
    name: 'Compact Espresso Maker',
    category: 'Kitchen & Espresso',
    price: 1290,
    img: '/img/espresso-maker.jpg',
  },
  {
    code: 'PRD-106',
    name: 'Smart Pulse Watch v4',
    category: 'Electronics',
    price: 440,
    img: '/img/home-0.png',
  },
];

const INITIAL_SECTIONS = [
  {
    id: 1,
    order: 1,
    name: 'Offers & Deals',
    visible: true,
    products: [
      {
        code: 'PRD-103',
        name: 'Wireless Pro Headphones',
        price: 240,
        img: '/img/wireless-headphones.jpg',
        visible: true,
      },
      {
        code: 'PRD-105',
        name: 'Compact Espresso Maker',
        price: 1290,
        img: '/img/espresso-maker.jpg',
        visible: true,
      },
      {
        code: 'PRD-104',
        name: 'Classic Leather Sneakers',
        price: 215,
        img: '/img/leather-sneakers.jpg',
        visible: false,
      },
    ],
  },
  {
    id: 2,
    order: 2,
    name: 'Best Sellers',
    visible: true,
    products: [
      {
        code: 'PRD-106',
        name: 'Smart Pulse Watch v4',
        price: 440,
        img: '/img/home-0.png',
        visible: true,
      },
      {
        code: 'PRD-101',
        name: 'Tailored Sand Linen Shirt',
        price: 145,
        img: '/img/linen-shirt.jpg',
        visible: true,
      },
    ],
  },
  {
    id: 3,
    order: 3,
    name: 'Winter Outerwear',
    visible: false,
    products: [
      {
        code: 'PRD-102',
        name: 'Classic Denim Jacket',
        price: 265,
        img: '/img/denim-jacket.jpg',
        visible: true,
      },
    ],
  },
];

export default function AdminHomeSectionsPage() {
  const { showToast } = useAuthFlow();

  const [sections, setSections] = useState(INITIAL_SECTIONS);
  const [secName, setSecName] = useState('');
  const [secOrder, setSecOrder] = useState('4');
  const [secVisible, setSecVisible] = useState(true);
  const [productSearch, setProductSearch] = useState('');
  const [selectedProductCodes, setSelectedProductCodes] = useState(['PRD-101', 'PRD-102']);

  useEffect(() => {
    document.title = 'Admin: Home Sections Manager — E-Shop';
  }, []);

  const query = productSearch.trim().toLowerCase();
  const filteredProducts = CATALOG_PRODUCTS.filter(
    (p) =>
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.code.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
  ).slice(0, 4);

  const sortedSections = [...sections].sort((a, b) => a.order - b.order);
  const visibleCount = sections.filter((s) => s.visible).length;

  const handleTogglePickerProduct = (code) => {
    setSelectedProductCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const handleSaveNewSection = () => {
    const name = secName.trim();
    const order = parseInt(secOrder || `${sections.length + 1}`, 10);

    if (!name) {
      showToast('Please enter a section name', 'info');
      return;
    }

    const picked = CATALOG_PRODUCTS.filter((p) =>
      selectedProductCodes.includes(p.code)
    ).map((p) => ({
      code: p.code,
      name: p.name,
      price: p.price,
      img: p.img,
      visible: true,
    }));

    if (picked.length === 0) {
      showToast('Please select at least one product', 'info');
      return;
    }

    const nextCount = sections.length + 1;
    setSections((prev) => [
      ...prev,
      {
        id: Date.now(),
        order: Number.isNaN(order) ? nextCount : order,
        name,
        visible: secVisible,
        products: picked,
      },
    ]);
    setSecName('');
    setSecOrder(String(nextCount + 1));
    showToast(`Section "${name}" (#${Number.isNaN(order) ? nextCount : order}) added`);
  };

  const handleToggleSection = (id) => {
    setSections((prev) =>
      prev.map((sec) => (sec.id === id ? { ...sec, visible: !sec.visible } : sec))
    );
    showToast('Section visibility updated');
  };

  const handleDeleteSection = (id) => {
    setSections((prev) => prev.filter((sec) => sec.id !== id));
    showToast('Section removed');
  };

  const handleToggleSectionProduct = (secId, code) => {
    setSections((prev) =>
      prev.map((sec) => {
        if (sec.id !== secId) return sec;
        return {
          ...sec,
          products: sec.products.map((p) =>
            p.code === code ? { ...p, visible: !p.visible } : p
          ),
        };
      })
    );
    showToast('Product visibility in section updated');
  };

  const handleRemoveSectionProduct = (secId, code) => {
    setSections((prev) =>
      prev.map((sec) => {
        if (sec.id !== secId) return sec;
        return {
          ...sec,
          products: sec.products.filter((p) => p.code !== code),
        };
      })
    );
    showToast('Product removed from section');
  };

  const headerActions = (
    <button
      type="button"
      onClick={() => showToast('Home sections published to Mobile & Web')}
      className="h-10 px-4 sm:px-5 rounded-xl bg-secondary text-white text-xs font-bold flex items-center gap-2 shadow-sm hover:opacity-95"
    >
      <span className="material-symbols-rounded text-[18px]">publish</span>
      <span>Publish Sections</span>
    </button>
  );

  return (
    <AdminLayout
      active="home-sections"
      title="Home Sections Manager"
      subtitle="Create custom Home sections, pick products for each section, and toggle visibility"
      headerActions={headerActions}
    >
      <main className="flex-1 p-4 sm:p-8 pb-24 max-w-6xl w-full">
        <div className="grid grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left: Add New Section Form */}
          <section
            aria-label="Add New Home Section"
            className="col-span-12 lg:col-span-5 p-4 sm:p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-5"
          >
            <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
              <div>
                <h2 className="text-base font-bold text-on-surface">Add New Section</h2>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Set name, display order, and search products
                </p>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-8">
                <label
                  htmlFor="sec-name"
                  className="block text-xs font-bold text-on-surface mb-1.5"
                >
                  Section Name
                </label>
                <input
                  id="sec-name"
                  type="text"
                  value={secName}
                  onChange={(e) => setSecName(e.target.value)}
                  placeholder="e.g., Summer Linen Collection"
                  className="w-full h-11 px-3.5 rounded-xl bg-surface-dim border border-border text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                />
              </div>
              <div className="col-span-4">
                <label
                  htmlFor="sec-order"
                  className="block text-xs font-bold text-on-surface mb-1.5"
                >
                  Order
                </label>
                <input
                  id="sec-order"
                  type="number"
                  min="1"
                  value={secOrder}
                  onChange={(e) => setSecOrder(e.target.value)}
                  placeholder="1"
                  className="w-full h-11 px-3 rounded-xl bg-surface-dim border border-border text-sm font-bold text-on-surface tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="sec-prod-search"
                  className="block text-xs font-bold text-on-surface"
                >
                  Search &amp; Add Products
                </label>
                <span className="px-2 py-0.5 rounded-full bg-secondary/10 text-secondary text-[11px] font-bold tabular-nums">
                  {selectedProductCodes.length} selected
                </span>
              </div>

              <div className="relative">
                <span className="material-symbols-rounded text-[17px] text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2">
                  search
                </span>
                <input
                  id="sec-prod-search"
                  type="search"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Search product by name, code, or category..."
                  className="w-full h-10 pl-9 pr-3 rounded-xl bg-surface-dim border border-border text-xs font-medium text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                />
              </div>

              <div className="space-y-1.5">
                {filteredProducts.length === 0 ? (
                  <p className="py-3 text-center text-xs font-medium text-on-surface-variant bg-surface-dim rounded-xl border border-border">
                    No matching products found.
                  </p>
                ) : (
                  filteredProducts.map((p) => {
                    const isPicked = selectedProductCodes.includes(p.code);
                    return (
                      <button
                        key={p.code}
                        type="button"
                        onClick={() => handleTogglePickerProduct(p.code)}
                        className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between gap-2.5 transition-colors ${
                          isPicked
                            ? 'bg-secondary/5 border-secondary'
                            : 'bg-surface-dim border-border hover:border-secondary/40'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={p.img}
                            alt={p.name}
                            className="w-9 h-9 rounded-lg object-cover bg-surface-container shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant text-[10px] font-extrabold tabular-nums">
                                {p.code}
                              </span>
                              <p className="text-xs font-bold text-on-surface truncate">
                                {p.name}
                              </p>
                            </div>
                            <p className="text-[11px] text-on-surface-variant truncate">
                              {p.category} · SAR {p.price}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`material-symbols-rounded text-[18px] shrink-0 ${
                            isPicked
                              ? 'text-secondary fill-1'
                              : 'text-on-surface-variant'
                          }`}
                        >
                          {isPicked ? 'check_box' : 'check_box_outline_blank'}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            <label className="flex items-center justify-between p-3.5 rounded-xl bg-surface-dim border border-border cursor-pointer">
              <div>
                <p className="text-sm font-bold text-on-surface">Visible on Home Page</p>
                <p className="text-xs text-on-surface-variant">
                  Show this section immediately
                </p>
              </div>
              <input
                type="checkbox"
                checked={secVisible}
                onChange={(e) => setSecVisible(e.target.checked)}
                className="w-5 h-5 rounded text-secondary focus-visible:ring-2 focus-visible:ring-primary"
              />
            </label>

            <button
              type="button"
              onClick={handleSaveNewSection}
              className="w-full h-12 rounded-xl bg-secondary text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:opacity-95"
            >
              <span className="material-symbols-rounded text-[18px]">add_circle</span>
              <span>Add Section to Home</span>
            </button>
          </section>

          {/* Right: Sections with Products Underneath */}
          <section
            aria-label="All Home Sections"
            className="col-span-12 lg:col-span-7 p-4 sm:p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border-subtle">
              <div>
                <h2 className="text-base font-bold text-on-surface">
                  Home Sections &amp; Products
                </h2>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Ordered by section number · Hide or remove any section or product
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold tabular-nums">
                  {visibleCount} visible
                </span>
                <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant text-xs font-bold tabular-nums">
                  {sections.length} sections
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {sortedSections.length === 0 ? (
                <p className="py-8 text-center text-xs font-semibold text-on-surface-variant">
                  No sections added yet.
                </p>
              ) : (
                sortedSections.map((sec) => (
                  <div
                    key={sec.id}
                    className="rounded-2xl border border-border overflow-hidden bg-surface"
                  >
                    {/* Section Header */}
                    <div className="px-4 py-3.5 bg-surface-dim border-b border-border flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="px-2.5 py-1 rounded-lg bg-secondary/10 text-secondary text-xs font-extrabold tabular-nums shrink-0">
                          #{sec.order}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-extrabold text-on-surface truncate">
                            {sec.name}
                          </p>
                          <p className="text-[11px] font-semibold text-on-surface-variant tabular-nums">
                            {sec.products.length} products in section
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleToggleSection(sec.id)}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                            sec.visible
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-surface-container text-on-surface-variant'
                          }`}
                        >
                          <span className="material-symbols-rounded text-[15px]">
                            {sec.visible ? 'visibility' : 'visibility_off'}
                          </span>
                          <span>{sec.visible ? 'Visible' : 'Hidden'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSection(sec.id)}
                          aria-label={`Delete section ${sec.name}`}
                          className="w-8 h-8 rounded-lg bg-red-50 text-red-700 flex items-center justify-center hover:bg-red-100"
                        >
                          <span className="material-symbols-rounded text-[17px]">
                            delete
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Products Underneath This Section */}
                    <div className="divide-y divide-border-subtle">
                      {sec.products.length === 0 ? (
                        <p className="px-4 py-4 text-xs font-medium text-on-surface-variant text-center">
                          No products in this section.
                        </p>
                      ) : (
                        sec.products.map((p) => (
                          <div
                            key={p.code}
                            className="px-4 py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 hover:bg-surface-dim/60 transition-colors"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={p.img}
                                alt={p.name}
                                className="w-10 h-10 rounded-lg object-cover bg-surface-container shrink-0"
                              />
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant text-[10px] font-extrabold tabular-nums">
                                    {p.code}
                                  </span>
                                  <p className="text-xs font-bold text-on-surface truncate">
                                    {p.name}
                                  </p>
                                </div>
                                <p className="text-[11px] font-semibold text-secondary tabular-nums mt-0.5">
                                  SAR {p.price}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0 ml-auto sm:ml-0">
                              <button
                                type="button"
                                onClick={() => handleToggleSectionProduct(sec.id, p.code)}
                                className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 ${
                                  p.visible
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-surface-container text-on-surface-variant'
                                }`}
                              >
                                <span className="material-symbols-rounded text-[14px]">
                                  {p.visible ? 'visibility' : 'visibility_off'}
                                </span>
                                <span>{p.visible ? 'Visible' : 'Hidden'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRemoveSectionProduct(sec.id, p.code)}
                                aria-label={`Remove ${p.name} from ${sec.name}`}
                                className="w-8 h-8 rounded-lg bg-red-50 text-red-700 flex items-center justify-center hover:bg-red-100"
                              >
                                <span className="material-symbols-rounded text-[16px]">
                                  delete
                                </span>
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </main>
    </AdminLayout>
  );
}
