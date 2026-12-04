import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ShopLayout from '../components/ShopLayout';
import { useShop } from '../context/ShopContext';

export default function CartPage() {
  const {
    cartItems,
    cartCount,
    subtotal,
    discount,
    promoCode,
    setPromoCode,
    setDiscountRate,
    updateCartQty,
    removeCartItem,
  } = useShop();

  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoFeedback, setPromoFeedback] = useState(null); // { text, isError }

  useEffect(() => {
    document.title = 'Shopping Cart — E-Shop';
  }, []);

  const total = Math.max(0, subtotal - discount);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setDiscountRate(0);
      setPromoCode('');
      setPromoFeedback({ text: 'Enter a promo code to apply a discount.', isError: true });
      return;
    }
    setPromoCode(code);
    if (code === 'SAVE20' || code === 'ESHOP20') {
      setDiscountRate(0.2);
      setPromoFeedback({ text: 'Code applied: 20% off your subtotal.', isError: false });
    } else {
      setDiscountRate(0.1);
      setPromoFeedback({
        text: `Code "${code}" applied: 10% off your subtotal.`,
        isError: false,
      });
    }
  };

  return (
    <ShopLayout active="cart">
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-10 space-y-6 sm:space-y-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-on-surface">
              Shopping Cart
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              {cartCount} {cartCount === 1 ? 'item' : 'items'} ready for checkout
            </p>
          </div>
          <span className="px-3 py-1.5 rounded-full bg-secondary/10 text-secondary text-xs font-bold shrink-0">
            Step 1 of 3
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left: Cart Items */}
          <section aria-label="Cart Items" className="lg:col-span-8 space-y-4">
            {cartItems.length === 0 ? (
              <div className="p-8 sm:p-10 rounded-2xl bg-surface border border-border text-center space-y-3">
                <span className="material-symbols-rounded text-4xl text-on-surface-variant">
                  shopping_bag
                </span>
                <p className="text-base font-bold text-on-surface">Your cart is empty</p>
                <p className="text-sm text-on-surface-variant">Browse the store to add items.</p>
                <div className="pt-2">
                  <Link
                    to="/home"
                    className="inline-flex items-center gap-2 h-10 px-5 rounded-xl bg-secondary text-white text-sm font-bold hover:opacity-95 transition-opacity"
                  >
                    <span>Continue Shopping</span>
                    <span className="material-symbols-rounded text-[18px]">arrow_forward</span>
                  </Link>
                </div>
              </div>
            ) : (
              cartItems.map((item) => (
                <article
                  key={item.id}
                  className="p-4 sm:p-5 rounded-2xl bg-surface border border-border shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <Link to={`/product/${item.id}`} className="shrink-0">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover bg-surface-container"
                      />
                    </Link>
                    <div className="min-w-0">
                      <Link
                        to={`/product/${item.id}`}
                        className="text-sm sm:text-base font-bold text-on-surface leading-snug hover:text-secondary transition-colors block truncate"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-on-surface-variant mt-1">{item.variant}</p>
                      <p className="text-sm font-extrabold text-secondary mt-2 tabular-nums">
                        SAR {item.price * item.qty}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-border">
                    <div className="flex items-center gap-1.5 bg-surface-container rounded-xl p-1">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, -1)}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 rounded-lg bg-surface text-on-surface font-bold flex items-center justify-center shadow-sm hover:bg-neutral transition-colors"
                      >
                        <span className="material-symbols-rounded text-[18px]">remove</span>
                      </button>
                      <span className="w-8 text-center text-sm font-bold text-on-surface tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 rounded-lg bg-surface text-on-surface font-bold flex items-center justify-center shadow-sm hover:bg-neutral transition-colors"
                      >
                        <span className="material-symbols-rounded text-[18px]">add</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeCartItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="w-10 h-10 rounded-xl bg-red-50 text-red-700 flex items-center justify-center hover:bg-red-100 transition-colors"
                    >
                      <span className="material-symbols-rounded text-[20px]">delete</span>
                    </button>
                  </div>
                </article>
              ))
            )}
          </section>

          {/* Right: Promo Code & Summary */}
          <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
            <div className="p-5 sm:p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-5">
              <h2 className="text-base font-bold text-on-surface">Order Summary</h2>

              {/* Promo Code */}
              <form onSubmit={handleApplyPromo} className="space-y-2">
                <label htmlFor="promo-input" className="block text-xs font-bold text-on-surface">
                  Promo Code
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="promo-input"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Enter code (try SAVE20)"
                    className="flex-1 min-w-0 h-10 px-3 rounded-xl bg-surface-dim border border-border text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                  />
                  <button
                    type="submit"
                    className="h-10 px-4 rounded-xl bg-secondary text-white text-xs font-bold hover:opacity-95 shrink-0 transition-opacity"
                  >
                    Apply
                  </button>
                </div>
                {promoFeedback && (
                  <p
                    className={`text-xs font-semibold ${
                      promoFeedback.isError ? 'text-red-700' : 'text-emerald-700'
                    }`}
                  >
                    {promoFeedback.text}
                  </p>
                )}
              </form>

              <div className="space-y-2.5 pt-2 border-t border-border text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-variant">Subtotal</span>
                  <span className="font-bold text-on-surface tabular-nums">SAR {subtotal}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-variant">Promo Discount</span>
                  <span className="font-bold text-emerald-700 tabular-nums">- SAR {discount}</span>
                </div>
                <div className="pt-3 border-t border-border flex items-center justify-between">
                  <span className="font-bold text-on-surface">Estimated Total</span>
                  <span className="text-xl font-extrabold text-secondary tabular-nums">
                    SAR {total}
                  </span>
                </div>
              </div>

              {cartItems.length > 0 ? (
                <Link
                  to="/checkout/address"
                  className="w-full h-12 rounded-xl bg-secondary text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:opacity-95 transition-opacity"
                >
                  <span>Next: Address</span>
                  <span className="material-symbols-rounded text-[18px]">arrow_forward</span>
                </Link>
              ) : (
                <button
                  type="button"
                  disabled
                  className="w-full h-12 rounded-xl bg-secondary/40 text-white text-sm font-bold flex items-center justify-center gap-2 cursor-not-allowed"
                >
                  <span>Next: Address</span>
                  <span className="material-symbols-rounded text-[18px]">arrow_forward</span>
                </button>
              )}
            </div>
          </aside>
        </div>
      </main>
    </ShopLayout>
  );
}
