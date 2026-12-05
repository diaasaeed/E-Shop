import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { useAuthFlow } from '../../context/AuthFlowContext';

const SLIDE_IMAGE_OPTIONS = [
  { value: '/img/hero-banner.jpg', label: 'Main Sale Banner' },
  { value: '/img/wireless-headphones.jpg', label: 'Headphones Promo' },
  { value: '/img/linen-shirt.jpg', label: 'Linen Collection Banner' },
  { value: '/img/espresso-maker.jpg', label: 'Espresso Maker Banner' },
];

const CATALOG_PRODUCTS = [
  {
    code: 'PRD-103',
    name: 'Wireless Pro Headphones',
    category: 'Electronics',
    price: 240,
    img: '/img/wireless-headphones.jpg',
  },
  {
    code: 'PRD-101',
    name: 'Tailored Sand Linen Shirt',
    category: 'Clothing & Apparel',
    price: 145,
    img: '/img/linen-shirt.jpg',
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
  {
    code: 'PRD-102',
    name: 'Classic Denim Jacket',
    category: 'Clothing & Apparel',
    price: 265,
    img: '/img/denim-jacket.jpg',
  },
  {
    code: 'PRD-104',
    name: 'Classic Leather Sneakers',
    category: 'Footwear',
    price: 215,
    img: '/img/leather-sneakers.jpg',
  },
];

const INITIAL_SLIDES = [
  {
    id: 1,
    title: 'Up to 50% Off Electronics',
    subtitle: 'Same-day express delivery on all orders',
    target: 'Product: Wireless Pro Headphones (PRD-103)',
    img: '/img/hero-banner.jpg',
    visible: true,
  },
  {
    id: 2,
    title: 'Specialty Coffee & Pantry Picks',
    subtitle: 'Free shipping over SAR 150',
    target: 'URL: /categories/coffee',
    img: '/img/espresso-maker.jpg',
    visible: true,
  },
  {
    id: 3,
    title: 'New Clothing Arrivals',
    subtitle: 'Tailored linen & denim essentials',
    target: 'Product: Tailored Sand Linen Shirt (PRD-101)',
    img: '/img/linen-shirt.jpg',
    visible: false,
  },
];

export default function AdminHomeSliderPage() {
  const { showToast } = useAuthFlow();

  const [slides, setSlides] = useState(INITIAL_SLIDES);
  const [slideImg, setSlideImg] = useState(SLIDE_IMAGE_OPTIONS[0].value);
  const [slideTitle, setSlideTitle] = useState('');
  const [slideSubtitle, setSlideSubtitle] = useState('');
  const [linkType, setLinkType] = useState('product');
  const [selectedProductCode, setSelectedProductCode] = useState('PRD-103');
  const [productSearch, setProductSearch] = useState('');
  const [slideUrl, setSlideUrl] = useState('');
  const [slideVisible, setSlideVisible] = useState(true);

  useEffect(() => {
    document.title = 'Admin: Home Page Builder — E-Shop';
  }, []);

  const query = productSearch.trim().toLowerCase();
  const filteredProducts = CATALOG_PRODUCTS.filter(
    (p) =>
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.code.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
  ).slice(0, 4);

  const visibleCount = slides.filter((s) => s.visible).length;

  const handleAddSlide = () => {
    const title = slideTitle.trim();
    if (!title) {
      showToast('Please enter a slide headline', 'info');
      return;
    }

    const subtitle = slideSubtitle.trim() || 'Limited-time store offer';
    const prod =
      CATALOG_PRODUCTS.find((p) => p.code === selectedProductCode) || CATALOG_PRODUCTS[0];
    const target =
      linkType === 'product'
        ? `Product: ${prod.name} (${prod.code})`
        : `URL: ${slideUrl.trim() || '/offers'}`;

    setSlides((prev) => [
      {
        id: Date.now(),
        title,
        subtitle,
        target,
        img: slideImg,
        visible: slideVisible,
      },
      ...prev,
    ]);
    setSlideTitle('');
    setSlideSubtitle('');
    showToast('New slide added to Home Slider');
  };

  const handleToggleSlide = (id) => {
    setSlides((prev) =>
      prev.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s))
    );
    showToast('Slide visibility updated');
  };

  const handleDeleteSlide = (id) => {
    setSlides((prev) => prev.filter((s) => s.id !== id));
    showToast('Slide removed');
  };

  const headerActions = (
    <button
      type="button"
      onClick={() => showToast('Home slider published to Mobile & Web')}
      className="h-10 px-4 sm:px-5 rounded-xl bg-secondary text-white text-xs font-bold flex items-center gap-2 shadow-sm hover:opacity-95"
    >
      <span className="material-symbols-rounded text-[18px]">publish</span>
      <span>Publish Slider</span>
    </button>
  );

  return (
    <AdminLayout
      active="home-slider"
      title="Home Slider Manager"
      subtitle="Add slider images, headlines, and link each slide to a product or custom URL"
      headerActions={headerActions}
    >
      <main className="flex-1 p-4 sm:p-8 pb-24 max-w-6xl w-full space-y-8">
        <section
          aria-label="Home Slider Manager"
          className="p-4 sm:p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border-subtle">
            <div>
              <h2 className="text-base font-bold text-on-surface">Home Slider Banners</h2>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Each slide includes an image, headline text, and a linked product or URL
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold tabular-nums">
                {visibleCount} visible
              </span>
              <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant text-xs font-bold tabular-nums">
                {slides.length} slides
              </span>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-6 items-start">
            {/* Add Slide Form */}
            <div className="col-span-12 lg:col-span-5 p-4 sm:p-5 rounded-2xl bg-surface-dim border border-border space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-on-surface">Add New Slide</h3>
                <span className="text-[11px] font-semibold text-on-surface-variant">
                  Step-by-step
                </span>
              </div>

              {/* Step 1: Banner & Copy */}
              <div className="p-3.5 rounded-xl bg-surface border border-border space-y-3">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-on-surface-variant">
                  1. Banner &amp; Copy
                </p>

                <div>
                  <label
                    htmlFor="slide-img"
                    className="block text-xs font-bold text-on-surface mb-1"
                  >
                    Slide Image
                  </label>
                  <select
                    id="slide-img"
                    value={slideImg}
                    onChange={(e) => setSlideImg(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-surface-dim border border-border text-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                  >
                    {SLIDE_IMAGE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="slide-title"
                    className="block text-xs font-bold text-on-surface mb-1"
                  >
                    Slide Headline
                  </label>
                  <input
                    id="slide-title"
                    type="text"
                    value={slideTitle}
                    onChange={(e) => setSlideTitle(e.target.value)}
                    placeholder="e.g., Up to 50% Off Electronics"
                    className="w-full h-10 px-3 rounded-xl bg-surface-dim border border-border text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="slide-subtitle"
                    className="block text-xs font-bold text-on-surface mb-1"
                  >
                    Slide Subtitle
                  </label>
                  <input
                    id="slide-subtitle"
                    type="text"
                    value={slideSubtitle}
                    onChange={(e) => setSlideSubtitle(e.target.value)}
                    placeholder="e.g., Express same-day delivery on all orders"
                    className="w-full h-10 px-3 rounded-xl bg-surface-dim border border-border text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                  />
                </div>
              </div>

              {/* Step 2: Click Action & Product Search */}
              <div className="p-3.5 rounded-xl bg-surface border border-border space-y-3">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-on-surface-variant">
                  2. Click Action
                </p>

                <div>
                  <label
                    htmlFor="slide-link-type"
                    className="block text-xs font-bold text-on-surface mb-1"
                  >
                    Link Destination
                  </label>
                  <select
                    id="slide-link-type"
                    value={linkType}
                    onChange={(e) => setLinkType(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-surface-dim border border-border text-sm font-semibold text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                  >
                    <option value="product">Link to a Product</option>
                    <option value="url">Go to Custom URL / Page</option>
                  </select>
                </div>

                {linkType === 'product' ? (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="slide-product-search"
                        className="block text-xs font-bold text-on-surface"
                      >
                        Search &amp; Pick Product
                      </label>
                      <span className="text-[11px] font-bold text-secondary">
                        {selectedProductCode} selected
                      </span>
                    </div>

                    <div className="relative">
                      <span className="material-symbols-rounded text-[17px] text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2">
                        search
                      </span>
                      <input
                        id="slide-product-search"
                        type="search"
                        value={productSearch}
                        onChange={(e) => setProductSearch(e.target.value)}
                        placeholder="Search by product name, code, or category..."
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
                          const isSelected = p.code === selectedProductCode;
                          return (
                            <button
                              key={p.code}
                              type="button"
                              onClick={() => setSelectedProductCode(p.code)}
                              className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between gap-2.5 transition-colors ${
                                isSelected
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
                                  isSelected
                                    ? 'text-secondary fill-1'
                                    : 'text-on-surface-variant'
                                }`}
                              >
                                {isSelected ? 'check_circle' : 'radio_button_unchecked'}
                              </span>
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                ) : (
                  <div>
                    <label
                      htmlFor="slide-url"
                      className="block text-xs font-bold text-on-surface mb-1"
                    >
                      Destination URL
                    </label>
                    <input
                      id="slide-url"
                      type="text"
                      value={slideUrl}
                      onChange={(e) => setSlideUrl(e.target.value)}
                      placeholder="https://eshop.sa/offers"
                      className="w-full h-10 px-3 rounded-xl bg-surface-dim border border-border text-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                    />
                  </div>
                )}
              </div>

              <label className="flex items-center justify-between p-3 rounded-xl bg-surface border border-border cursor-pointer">
                <div>
                  <p className="text-xs font-bold text-on-surface">Visible in Slider</p>
                  <p className="text-[11px] text-on-surface-variant">
                    Show this slide immediately on Home
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={slideVisible}
                  onChange={(e) => setSlideVisible(e.target.checked)}
                  className="w-4 h-4 rounded text-secondary focus-visible:ring-2 focus-visible:ring-primary"
                />
              </label>

              <button
                type="button"
                onClick={handleAddSlide}
                className="w-full h-11 rounded-xl bg-secondary text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm hover:opacity-95"
              >
                <span className="material-symbols-rounded text-[18px]">
                  add_photo_alternate
                </span>
                <span>Add Slide to Slider</span>
              </button>
            </div>

            {/* Existing Slides List */}
            <div className="col-span-12 lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-sm font-bold text-on-surface">Current Slider Order</h3>
                <span className="text-xs text-on-surface-variant">
                  Click status to show or hide
                </span>
              </div>

              <div className="space-y-3">
                {slides.length === 0 ? (
                  <p className="py-8 text-center text-xs font-semibold text-on-surface-variant bg-surface-dim rounded-2xl border border-border">
                    No slides added yet.
                  </p>
                ) : (
                  slides.map((s, idx) => (
                    <div
                      key={s.id}
                      className="p-4 rounded-2xl bg-surface-dim border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="w-7 h-7 rounded-lg bg-surface border border-border text-xs font-extrabold text-on-surface-variant flex items-center justify-center shrink-0 tabular-nums">
                          {idx + 1}
                        </span>
                        <img
                          src={s.img}
                          alt={s.title}
                          className="w-20 h-14 rounded-xl object-cover bg-surface-container shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-on-surface leading-snug truncate">
                            {s.title}
                          </p>
                          <p className="text-xs text-on-surface-variant mt-0.5 truncate">
                            {s.subtitle}
                          </p>
                          <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary text-[11px] font-bold max-w-full truncate">
                            {s.target}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleToggleSlide(s.id)}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                            s.visible
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-surface-container text-on-surface-variant'
                          }`}
                        >
                          <span className="material-symbols-rounded text-[15px]">
                            {s.visible ? 'visibility' : 'visibility_off'}
                          </span>
                          <span>{s.visible ? 'Visible' : 'Hidden'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSlide(s.id)}
                          aria-label="Remove slide"
                          className="w-9 h-9 rounded-lg bg-red-50 text-red-700 flex items-center justify-center hover:bg-red-100"
                        >
                          <span className="material-symbols-rounded text-[18px]">delete</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
    </AdminLayout>
  );
}
