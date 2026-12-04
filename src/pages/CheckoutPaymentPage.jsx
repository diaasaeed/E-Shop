import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ShopLayout from '../components/ShopLayout';
import { useShop } from '../context/ShopContext';

export default function CheckoutPaymentPage() {
  const { subtotal, discount, checkoutAddress, clearCart } = useShop();

  const [method, setMethod] = useState('cod'); // 'cod' | 'card' | 'wallet'
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [walletId, setWalletId] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    document.title = 'Payment & Summary — E-Shop';
  }, []);

  const shipping = checkoutAddress?.shipping ?? 25;
  const destLabel = checkoutAddress?.label || 'Home · Al Olaya, Riyadh';
  const total = Math.max(0, subtotal + shipping - discount);

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    clearCart();
  };

  const paymentOptions = [
    {
      id: 'cod',
      icon: 'payments',
      title: 'Cash on Delivery',
      desc: 'Pay in cash or POS terminal upon delivery',
    },
    {
      id: 'card',
      icon: 'credit_card',
      title: 'Bank Card (Visa / Mastercard)',
      desc: 'Encrypted card payment',
    },
    {
      id: 'wallet',
      icon: 'account_balance_wallet',
      title: 'E-Wallet / InstaPay',
      desc: 'Instant mobile wallet transfer',
    },
  ];

  return (
    <ShopLayout active="cart">
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-10 space-y-6 sm:space-y-8">
        {/* Title + Stepper */}
        <div className="space-y-4 sm:space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-on-surface">
              Payment &amp; Summary
            </h1>
            <span className="px-3 py-1.5 rounded-full bg-secondary/10 text-secondary text-xs font-bold shrink-0">
              Step 3 of 3
            </span>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-surface border border-border flex items-center justify-between gap-2 sm:gap-4">
            <Link to="/cart" className="flex items-center gap-2 shrink-0">
              <span className="w-7 h-7 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">
                <span className="material-symbols-rounded text-[16px]">check</span>
              </span>
              <span className="hidden sm:inline text-sm font-semibold text-on-surface-variant">
                1. Shopping Cart
              </span>
            </Link>
            <div className="h-0.5 flex-1 bg-emerald-600 rounded-full" />
            <Link to="/checkout/address" className="flex items-center gap-2 shrink-0">
              <span className="w-7 h-7 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">
                <span className="material-symbols-rounded text-[16px]">check</span>
              </span>
              <span className="hidden sm:inline text-sm font-semibold text-on-surface-variant">
                2. Delivery &amp; Address
              </span>
            </Link>
            <div className="h-0.5 flex-1 bg-secondary rounded-full" />
            <div className="flex items-center gap-2 shrink-0">
              <span className="w-7 h-7 rounded-full bg-secondary text-white text-xs font-bold flex items-center justify-center">
                3
              </span>
              <span className="text-xs sm:text-sm font-bold text-secondary">
                3. Payment &amp; Summary
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left: Payment Methods */}
          <section
            aria-label="Payment Method"
            className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-4"
          >
            <h2 className="text-base font-bold text-on-surface">Select Payment Method</h2>
            <div className="space-y-3">
              {paymentOptions.map((opt) => {
                const active = method === opt.id;
                return (
                  <div key={opt.id} className="space-y-3">
                    <button
                      type="button"
                      onClick={() => setMethod(opt.id)}
                      className={`w-full text-left p-4 rounded-2xl flex items-center justify-between gap-3 transition-colors ${
                        active
                          ? 'border-2 border-secondary bg-neutral'
                          : 'border border-border bg-surface hover:border-secondary/40'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                            active
                              ? 'bg-secondary text-white'
                              : 'bg-surface-container text-on-surface-variant'
                          }`}
                        >
                          <span className="material-symbols-rounded text-[22px]">{opt.icon}</span>
                        </div>
                        <div>
                          <p className="text-sm font-bold text-on-surface">{opt.title}</p>
                          <p className="text-xs text-on-surface-variant mt-0.5">{opt.desc}</p>
                        </div>
                      </div>
                      <span
                        className={`material-symbols-rounded text-[22px] shrink-0 ${
                          active ? 'fill-1 text-secondary' : 'text-on-surface-variant'
                        }`}
                      >
                        {active ? 'radio_button_checked' : 'radio_button_unchecked'}
                      </span>
                    </button>

                    {opt.id === 'card' && active && (
                      <div className="p-4 rounded-2xl bg-surface-dim border border-border space-y-3">
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="Card Number (•••• •••• •••• 4242)"
                          className="w-full h-11 px-3.5 rounded-xl bg-surface border border-border text-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                        />
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            placeholder="MM / YY"
                            className="w-full h-11 px-3.5 rounded-xl bg-surface border border-border text-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                          />
                          <input
                            type="text"
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                            placeholder="CVV"
                            className="w-full h-11 px-3.5 rounded-xl bg-surface border border-border text-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                          />
                        </div>
                      </div>
                    )}

                    {opt.id === 'wallet' && active && (
                      <div className="p-4 rounded-2xl bg-surface-dim border border-border">
                        <input
                          type="text"
                          value={walletId}
                          onChange={(e) => setWalletId(e.target.value)}
                          placeholder="InstaPay IPA or Wallet Phone (+966 50...)"
                          className="w-full h-11 px-3.5 rounded-xl bg-surface border border-border text-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Right: Final Order Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <div className="p-5 sm:p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-on-surface shrink-0">Order Summary</h2>
                <span className="text-xs font-semibold text-on-surface-variant truncate">
                  {destLabel}
                </span>
              </div>

              <div className="space-y-3 text-sm pt-2 border-t border-border">
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-variant">Items Subtotal</span>
                  <span className="font-bold text-on-surface tabular-nums">SAR {subtotal}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-variant">Shipping Fee</span>
                  <span className="font-bold text-on-surface tabular-nums">
                    {shipping === 0 ? 'Free' : `SAR ${shipping}`}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-variant">Promo Discount</span>
                  <span className="font-bold text-emerald-700 tabular-nums">- SAR {discount}</span>
                </div>
                <div className="pt-3 border-t border-border flex items-center justify-between">
                  <span className="text-base font-bold text-on-surface">Total to Pay</span>
                  <span className="text-2xl font-extrabold text-secondary tabular-nums">
                    SAR {total}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handlePlaceOrder}
                className="w-full h-12 rounded-xl bg-secondary text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:opacity-95 transition-opacity"
              >
                <span>Place Order</span>
                <span className="material-symbols-rounded text-[18px]">check_circle</span>
              </button>

              <Link
                to="/checkout/address"
                className="w-full h-11 rounded-xl bg-surface-container text-on-surface text-sm font-semibold flex items-center justify-center gap-2 hover:bg-border/60 transition-colors"
              >
                <span className="material-symbols-rounded text-[18px]">arrow_back</span>
                <span>Back to Address</span>
              </Link>
            </div>
          </aside>
        </div>
      </main>

      {/* Order Success Modal */}
      {orderPlaced && (
        <div className="fixed inset-0 z-50 bg-on-surface/50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-surface rounded-2xl p-6 sm:p-8 text-center space-y-5 shadow-xl">
            <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
              <span className="material-symbols-rounded fill-1 text-5xl">check_circle</span>
            </div>
            <div className="space-y-1.5">
              <h3 className="text-xl font-extrabold text-on-surface">
                Order Placed Successfully!
              </h3>
              <p className="text-sm text-on-surface-variant">
                Your order <span className="font-bold text-on-surface">#ES-1084</span> has been
                confirmed and is being prepared.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <Link
                to="/orders"
                className="h-11 rounded-xl bg-secondary text-white text-sm font-bold flex items-center justify-center hover:opacity-95 transition-opacity"
              >
                View My Orders
              </Link>
              <Link
                to="/home"
                className="h-11 rounded-xl bg-surface-container text-on-surface text-sm font-semibold flex items-center justify-center hover:bg-border/60 transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      )}
    </ShopLayout>
  );
}
