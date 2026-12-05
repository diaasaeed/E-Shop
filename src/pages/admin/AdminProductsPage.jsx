import { useState, useEffect, useMemo } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { useAuthFlow } from '../../context/AuthFlowContext';

const CATEGORY_OPTIONS = [
  'Clothing & Apparel',
  'Electronics',
  'Specialty Coffee',
  'Footwear',
  'Kitchen & Espresso',
];

const IMAGE_OPTIONS = [
  { value: '/img/polo-shirt.jpg', label: 'Hoodie Photo' },
  { value: '/img/linen-shirt.jpg', label: 'Linen Shirt Photo' },
  { value: '/img/denim-jacket.jpg', label: 'Denim Jacket Photo' },
  { value: '/img/wireless-headphones.jpg', label: 'Headphones Photo' },
  { value: '/img/home-0.png', label: 'Smart Watch Photo' },
  { value: '/img/leather-sneakers.jpg', label: 'Leather Sneakers Photo' },
];

const INITIAL_PRODUCTS = [
  {
    id: 1,
    code: 'PRD-101',
    name: 'Tailored Sand Linen Shirt',
    category: 'Clothing & Apparel',
    price: 180,
    discountPrice: 145,
    stock: 28,
    visible: true,
    variants: 'Sand, White · S, M, L, XL',
    desc: 'Breathable 100% pure linen shirt tailored for everyday comfort.',
    img: '/img/linen-shirt.jpg',
  },
  {
    id: 2,
    code: 'PRD-102',
    name: 'Classic Denim Jacket',
    category: 'Clothing & Apparel',
    price: 265,
    discountPrice: null,
    stock: 15,
    visible: true,
    variants: 'Indigo Wash · M, L, XL',
    desc: 'Heavyweight cotton denim jacket with metal button closures.',
    img: '/img/denim-jacket.jpg',
  },
  {
    id: 3,
    code: 'PRD-103',
    name: 'Wireless Pro Headphones',
    category: 'Electronics',
    price: 290,
    discountPrice: 240,
    stock: 12,
    visible: true,
    variants: 'Matte Black, Silver',
    desc: 'Active noise-cancelling over-ear headphones with 35h battery.',
    img: '/img/wireless-headphones.jpg',
  },
  {
    id: 4,
    code: 'PRD-104',
    name: 'Classic Leather Sneakers',
    category: 'Footwear',
    price: 215,
    discountPrice: null,
    stock: 4,
    visible: false,
    variants: 'Cloud White · EU 40-44',
    desc: 'Minimalist full-grain leather sneakers with cushioned sole.',
    img: '/img/leather-sneakers.jpg',
  },
];

export default function AdminProductsPage() {
  const { showToast } = useAuthFlow();
  const [products, setProducts] = useState(INITIAL_PRODUCTS);

  // Add Product form state
  const [category, setCategory] = useState(CATEGORY_OPTIONS[0]);
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [discountPrice, setDiscountPrice] = useState('');
  const [stock, setStock] = useState('');
  const [variants, setVariants] = useState('');
  const [img, setImg] = useState(IMAGE_OPTIONS[0].value);
  const [visible, setVisible] = useState(true);

  // Filter / search / modal state
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedProductId, setSelectedProductId] = useState(null);

  useEffect(() => {
    document.title = 'Admin: Add Product — E-Shop';
  }, []);

  useEffect(() => {
    if (selectedProductId === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProductId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProductId]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCat = categoryFilter === 'all' || p.category === categoryFilter;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [products, searchQuery, categoryFilter]);

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === selectedProductId) || null,
    [products, selectedProductId]
  );

  const handleAddProduct = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      showToast('Please enter a product name', 'error');
      return;
    }

    const finalCode = code.trim() || `PRD-${105 + products.length}`;
    const parsedPrice = parseInt(price || '190', 10);
    const trimmedDiscount = discountPrice.trim();
    const parsedDiscount = trimmedDiscount ? parseInt(trimmedDiscount, 10) : null;
    const parsedStock = parseInt(stock || '25', 10);
    const finalVariants = variants.trim() || 'Standard';

    const newProduct = {
      id: Date.now(),
      code: finalCode,
      name: trimmedName,
      category,
      price: Number.isNaN(parsedPrice) ? 190 : parsedPrice,
      discountPrice:
        parsedDiscount !== null && !Number.isNaN(parsedDiscount) ? parsedDiscount : null,
      stock: Number.isNaN(parsedStock) ? 25 : parsedStock,
      visible,
      variants: finalVariants,
      desc: 'Added from Admin Console.',
      img,
    };

    setProducts((prev) => [newProduct, ...prev]);
    setCode('');
    setName('');
    setDiscountPrice('');
    showToast(`"${trimmedName}" (${finalCode}) added to ${category}`, 'check_circle');
  };

  const handleToggleVisibility = (id) => {
    const target = products.find((p) => p.id === id);
    if (!target) return;
    const nextVisible = !target.visible;
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, visible: nextVisible } : p))
    );
    showToast(
      `"${target.name}" is now ${nextVisible ? 'visible' : 'hidden'}`,
      'check_circle'
    );
  };

  const handleDeleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (selectedProductId === id) {
      setSelectedProductId(null);
    }
    showToast('Product removed', 'check_circle');
  };

  const modalHasDiscount =
    selectedProduct &&
    selectedProduct.discountPrice &&
    selectedProduct.discountPrice < selectedProduct.price;
  const modalDiscountPct = modalHasDiscount
    ? Math.round(
        ((selectedProduct.price - selectedProduct.discountPrice) / selectedProduct.price) *
          100
      )
    : 0;

  return (
    <AdminLayout
      active="products"
      title="Add & Manage Products"
      subtitle="Create products, assign them to a category, and set pricing & stock"
    >
      <main className="flex-1 p-4 sm:p-8 pb-24 max-w-6xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Add Product Form Linked to Category */}
          <section
            aria-label="Add New Product"
            className="lg:col-span-5 p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-4"
          >
            <h2 className="text-base font-bold text-on-surface">Add New Product</h2>

            <form onSubmit={handleAddProduct} className="space-y-4">
              <div>
                <label
                  htmlFor="prod-cat"
                  className="block text-xs font-bold text-on-surface mb-1.5"
                >
                  Select Category
                </label>
                <select
                  id="prod-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-surface-dim border border-border text-sm font-semibold text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                >
                  {CATEGORY_OPTIONS.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-5">
                  <label
                    htmlFor="prod-code"
                    className="block text-xs font-bold text-on-surface mb-1.5"
                  >
                    Product Code
                  </label>
                  <input
                    id="prod-code"
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="e.g., PRD-105"
                    className="w-full h-11 px-3.5 rounded-xl bg-surface-dim border border-border text-sm font-semibold text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                  />
                </div>
                <div className="sm:col-span-7">
                  <label
                    htmlFor="prod-name"
                    className="block text-xs font-bold text-on-surface mb-1.5"
                  >
                    Product Name
                  </label>
                  <input
                    id="prod-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Cotton Oversized Hoodie"
                    className="w-full h-11 px-3.5 rounded-xl bg-surface-dim border border-border text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor="prod-price"
                    className="block text-xs font-bold text-on-surface mb-1.5"
                  >
                    Price (SAR)
                  </label>
                  <input
                    id="prod-price"
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="190"
                    className="w-full h-11 px-3 rounded-xl bg-surface-dim border border-border text-sm text-on-surface tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="prod-discount-price"
                    className="block text-xs font-bold text-on-surface mb-1.5"
                  >
                    After Discount
                  </label>
                  <input
                    id="prod-discount-price"
                    type="number"
                    value={discountPrice}
                    onChange={(e) => setDiscountPrice(e.target.value)}
                    placeholder="Optional"
                    className="w-full h-11 px-3 rounded-xl bg-surface-dim border border-border text-sm text-on-surface tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="prod-stock"
                    className="block text-xs font-bold text-on-surface mb-1.5"
                  >
                    Stock Qty
                  </label>
                  <input
                    id="prod-stock"
                    type="number"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    placeholder="25"
                    className="w-full h-11 px-3 rounded-xl bg-surface-dim border border-border text-sm text-on-surface tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="prod-variants"
                  className="block text-xs font-bold text-on-surface mb-1.5"
                >
                  Colors / Sizes
                </label>
                <input
                  id="prod-variants"
                  type="text"
                  value={variants}
                  onChange={(e) => setVariants(e.target.value)}
                  placeholder="e.g., Sand, Navy · S, M, L, XL"
                  className="w-full h-11 px-3.5 rounded-xl bg-surface-dim border border-border text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                />
              </div>

              <div>
                <label
                  htmlFor="prod-img"
                  className="block text-xs font-bold text-on-surface mb-1.5"
                >
                  Product Image
                </label>
                <select
                  id="prod-img"
                  value={img}
                  onChange={(e) => setImg(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-surface-dim border border-border text-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                >
                  {IMAGE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex items-center justify-between p-3.5 rounded-xl bg-surface-dim border border-border cursor-pointer">
                <div>
                  <p className="text-sm font-bold text-on-surface">
                    Visible in Storefront
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    Show this product to customers
                  </p>
                </div>
                <input
                  id="prod-visible"
                  type="checkbox"
                  checked={visible}
                  onChange={(e) => setVisible(e.target.checked)}
                  className="w-5 h-5 rounded text-secondary focus-visible:ring-2 focus-visible:ring-primary"
                />
              </label>

              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-secondary text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:opacity-95 transition-opacity"
              >
                <span className="material-symbols-rounded text-[18px]">
                  add_shopping_cart
                </span>
                <span>Save Product to Category</span>
              </button>
            </form>
          </section>

          {/* Right: Products Linked to Categories */}
          <section
            aria-label="Catalog Products"
            className="lg:col-span-7 p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-bold text-on-surface">Catalog Products</h2>
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 flex-1 justify-end min-w-[220px]">
                <div className="relative flex-1 max-w-xs min-w-[160px]">
                  <span className="material-symbols-rounded text-[17px] text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2">
                    search
                  </span>
                  <input
                    id="prod-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name or code..."
                    className="w-full h-9 pl-9 pr-3 rounded-xl bg-surface-dim border border-border text-xs font-medium text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  aria-label="Filter products by category"
                  className="h-9 px-3 rounded-xl bg-surface-dim border border-border text-xs font-semibold text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <option value="all">All Categories</option>
                  {CATEGORY_OPTIONS.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <p className="py-8 text-center text-xs font-semibold text-on-surface-variant">
                No products match your search.
              </p>
            ) : (
              <div className="divide-y divide-border-subtle">
                {filteredProducts.map((p) => {
                  const hasDiscount = p.discountPrice && p.discountPrice < p.price;
                  return (
                    <div
                      key={p.id}
                      onClick={() => setSelectedProductId(p.id)}
                      className="py-3.5 px-2 -mx-2 rounded-xl hover:bg-surface-dim cursor-pointer flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 transition-colors"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <img
                          src={p.img}
                          alt={p.name}
                          className="w-14 h-14 rounded-xl object-cover bg-surface-container shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded-md bg-surface-container text-on-surface-variant text-[10px] font-extrabold tracking-wide tabular-nums shrink-0">
                              {p.code}
                            </span>
                            <p className="text-sm font-bold text-on-surface leading-snug truncate">
                              {p.name}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 mt-1 flex-wrap">
                            <span className="px-2 py-0.5 rounded-full bg-secondary/10 text-secondary text-[11px] font-bold">
                              {p.category}
                            </span>
                            {hasDiscount ? (
                              <>
                                <span className="text-xs font-extrabold text-secondary tabular-nums">
                                  SAR {p.discountPrice}
                                </span>
                                <span className="text-[11px] font-semibold text-on-surface-variant line-through tabular-nums">
                                  SAR {p.price}
                                </span>
                              </>
                            ) : (
                              <span className="text-xs font-bold text-on-surface tabular-nums">
                                SAR {p.price}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-bold tabular-nums ${
                            p.stock < 10
                              ? 'bg-red-50 text-red-700'
                              : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          {p.stock} left
                        </span>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleVisibility(p.id);
                          }}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-colors ${
                            p.visible
                              ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                              : 'bg-surface-container text-on-surface-variant hover:bg-border/70'
                          }`}
                        >
                          <span className="material-symbols-rounded text-[15px]">
                            {p.visible ? 'visibility' : 'visibility_off'}
                          </span>
                          <span>{p.visible ? 'Visible' : 'Hidden'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProductId(p.id);
                          }}
                          aria-label={`View details for ${p.name}`}
                          className="w-9 h-9 rounded-lg bg-surface-container text-on-surface-variant flex items-center justify-center hover:text-secondary transition-colors"
                        >
                          <span className="material-symbols-rounded text-[18px]">
                            info
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteProduct(p.id);
                          }}
                          aria-label={`Delete ${p.name}`}
                          className="w-9 h-9 rounded-lg bg-red-50 text-red-700 flex items-center justify-center hover:bg-red-100 transition-colors"
                        >
                          <span className="material-symbols-rounded text-[18px]">
                            delete
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Product Details Modal */}
      {selectedProduct && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProductId(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-label={`Product details for ${selectedProduct.name}`}
          className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-surface rounded-2xl border border-border shadow-xl w-full max-w-md overflow-hidden">
            <div className="relative h-52 bg-surface-container">
              <img
                src={selectedProduct.img}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProductId(null)}
                aria-label="Close details"
                className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-surface/90 text-on-surface flex items-center justify-center shadow-sm hover:bg-surface"
              >
                <span className="material-symbols-rounded text-[20px]">close</span>
              </button>
              <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-on-surface/85 text-white text-xs font-bold tabular-nums">
                {selectedProduct.code}
              </span>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary text-[11px] font-bold mb-1.5">
                    {selectedProduct.category}
                  </span>
                  <h3 className="text-lg font-extrabold text-on-surface">
                    {selectedProduct.name}
                  </h3>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-bold tabular-nums shrink-0 ${
                    selectedProduct.stock < 10
                      ? 'bg-red-50 text-red-700'
                      : 'bg-emerald-50 text-emerald-700'
                  }`}
                >
                  {selectedProduct.stock} in stock
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-surface-dim border border-border flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold text-on-surface-variant">
                    Selling Price
                  </p>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-xl font-extrabold text-secondary tabular-nums">
                      SAR{' '}
                      {modalHasDiscount
                        ? selectedProduct.discountPrice
                        : selectedProduct.price}
                    </span>
                    {modalHasDiscount && (
                      <span className="text-xs font-semibold text-on-surface-variant line-through tabular-nums">
                        SAR {selectedProduct.price}
                      </span>
                    )}
                  </div>
                </div>
                {modalHasDiscount && (
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold">
                    {modalDiscountPct}% OFF
                  </span>
                )}
              </div>

              <div className="space-y-1.5 text-xs">
                <p className="font-bold text-on-surface">
                  Variants:{' '}
                  <span className="font-medium text-on-surface-variant">
                    {selectedProduct.variants || 'Standard'}
                  </span>
                </p>
                <p className="text-on-surface-variant leading-relaxed">
                  {selectedProduct.desc || 'No additional description provided.'}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleToggleVisibility(selectedProduct.id)}
                  className={`flex-1 h-10 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                    selectedProduct.visible
                      ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      : 'bg-surface-container text-on-surface-variant hover:bg-border/70'
                  }`}
                >
                  <span className="material-symbols-rounded text-[16px]">
                    {selectedProduct.visible ? 'visibility' : 'visibility_off'}
                  </span>
                  <span>
                    {selectedProduct.visible
                      ? 'Visible in Storefront'
                      : 'Hidden from Storefront'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProductId(null)}
                  className="px-5 h-10 rounded-xl bg-surface-container text-on-surface text-xs font-bold hover:bg-border/70 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
