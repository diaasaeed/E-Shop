import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ShopLayout from '../components/ShopLayout';
import { useShop } from '../context/ShopContext';

const INITIAL_ADDRESSES = [
  { id: 1, label: 'Home · Al Olaya, Riyadh', street: 'King Fahd Rd, Bldg 14, Apt 5', shipping: 25 },
  { id: 2, label: 'Office · KAFD, Riyadh', street: 'Tower 3, Floor 8', shipping: 35 },
];

const BRANCHES = [
  { name: 'Riyadh Park Mall Flagship', info: 'Northern Ring Rd · Ready in 2 hours' },
  { name: 'Olaya Towers Branch', info: 'Olaya St · Ready today' },
];

export default function CheckoutAddressPage() {
  const navigate = useNavigate();
  const { checkoutAddress, setCheckoutAddress } = useShop();

  const [fulfillment, setFulfillment] = useState(checkoutAddress.fulfillment || 'delivery');
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [selectedAddressId, setSelectedAddressId] = useState(1);
  const [selectedBranchIdx, setSelectedBranchIdx] = useState(0);
  const [notes, setNotes] = useState(checkoutAddress.notes || '');
  const [modalOpen, setModalOpen] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newStreet, setNewStreet] = useState('');

  useEffect(() => {
    document.title = 'Delivery & Address — E-Shop';
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  const handleSaveNewAddress = (e) => {
    e.preventDefault();
    const label = newLabel.trim() || 'New Address · Riyadh';
    const street = newStreet.trim() || 'Prince Sultan St, Bldg 9';
    const newId = Date.now();
    setAddresses((prev) => [...prev, { id: newId, label, street, shipping: 25 }]);
    setSelectedAddressId(newId);
    setNewLabel('');
    setNewStreet('');
    setModalOpen(false);
  };

  const handleNext = () => {
    const addr = addresses.find((a) => a.id === selectedAddressId) || addresses[0];
    const branch = BRANCHES[selectedBranchIdx] || BRANCHES[0];
    setCheckoutAddress({
      fulfillment,
      label: fulfillment === 'pickup' ? `Store Pickup · ${branch.name}` : addr.label,
      shipping: fulfillment === 'pickup' ? 0 : addr.shipping,
      notes: notes.trim(),
    });
    navigate('/checkout/payment');
  };

  return (
    <ShopLayout active="cart">
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-10 space-y-6 sm:space-y-8">
        {/* Title + Stepper */}
        <div className="space-y-4 sm:space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-on-surface">
              Delivery &amp; Address
            </h1>
            <span className="px-3 py-1.5 rounded-full bg-secondary/10 text-secondary text-xs font-bold shrink-0">
              Step 2 of 3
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
            <div className="h-0.5 flex-1 bg-secondary rounded-full" />
            <div className="flex items-center gap-2 shrink-0">
              <span className="w-7 h-7 rounded-full bg-secondary text-white text-xs font-bold flex items-center justify-center">
                2
              </span>
              <span className="text-xs sm:text-sm font-bold text-secondary">
                2. Delivery &amp; Address
              </span>
            </div>
            <div className="h-0.5 flex-1 bg-border rounded-full" />
            <div className="flex items-center gap-2 shrink-0">
              <span className="w-7 h-7 rounded-full bg-surface-container text-on-surface-variant text-xs font-bold flex items-center justify-center">
                3
              </span>
              <span className="hidden sm:inline text-sm font-medium text-on-surface-variant">
                3. Payment &amp; Summary
              </span>
            </div>
          </div>
        </div>

        {/* Fulfillment Type */}
        <section
          aria-label="Fulfillment Type"
          className="p-5 sm:p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-4"
        >
          <h2 className="text-base font-bold text-on-surface">Fulfillment Method</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 p-1.5 rounded-2xl bg-surface-container">
            <button
              type="button"
              onClick={() => setFulfillment('delivery')}
              className={`h-12 rounded-xl text-sm flex items-center justify-center gap-2 transition-all ${
                fulfillment === 'delivery'
                  ? 'bg-surface text-secondary font-bold shadow-sm'
                  : 'text-on-surface-variant font-semibold hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-rounded text-[20px]">local_shipping</span>
              <span>Delivery to Address</span>
            </button>
            <button
              type="button"
              onClick={() => setFulfillment('pickup')}
              className={`h-12 rounded-xl text-sm flex items-center justify-center gap-2 transition-all ${
                fulfillment === 'pickup'
                  ? 'bg-surface text-secondary font-bold shadow-sm'
                  : 'text-on-surface-variant font-semibold hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-rounded text-[20px]">storefront</span>
              <span>Pickup from Store</span>
            </button>
          </div>
        </section>

        {/* Saved Addresses */}
        {fulfillment === 'delivery' ? (
          <section
            aria-label="Saved Addresses"
            className="p-5 sm:p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-bold text-on-surface">Saved Addresses</h2>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="h-9 px-3.5 rounded-xl bg-secondary/10 text-secondary text-xs font-bold flex items-center gap-1.5 hover:bg-secondary/15 transition-colors"
              >
                <span className="material-symbols-rounded text-[16px]">add</span>
                <span>Add New Address</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addresses.map((a) => {
                const active = a.id === selectedAddressId;
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setSelectedAddressId(a.id)}
                    className={`text-left p-4 rounded-2xl flex items-start justify-between gap-3 transition-colors ${
                      active
                        ? 'border-2 border-secondary bg-neutral'
                        : 'border border-border bg-surface hover:border-secondary/40'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          active
                            ? 'bg-secondary text-white'
                            : 'bg-surface-container text-on-surface-variant'
                        }`}
                      >
                        <span className="material-symbols-rounded fill-1 text-[20px]">
                          location_on
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-on-surface">{a.label}</p>
                        <p className="text-xs text-on-surface-variant mt-0.5">{a.street}</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-secondary tabular-nums shrink-0">
                      SAR {a.shipping}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ) : (
          /* Pickup Branches */
          <section
            aria-label="Pickup Branches"
            className="p-5 sm:p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-4"
          >
            <h2 className="text-base font-bold text-on-surface">Select Store Branch</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BRANCHES.map((branch, idx) => {
                const active = idx === selectedBranchIdx;
                return (
                  <button
                    key={branch.name}
                    type="button"
                    onClick={() => setSelectedBranchIdx(idx)}
                    className={`text-left p-4 rounded-2xl flex items-start justify-between gap-3 transition-colors ${
                      active
                        ? 'border-2 border-secondary bg-neutral'
                        : 'border border-border bg-surface hover:border-secondary/40'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          active
                            ? 'bg-secondary text-white'
                            : 'bg-surface-container text-on-surface-variant'
                        }`}
                      >
                        <span className="material-symbols-rounded text-[20px]">store</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-on-surface">{branch.name}</p>
                        <p className="text-xs text-on-surface-variant mt-0.5">{branch.info}</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full shrink-0">
                      Free
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Delivery Notes */}
        <section
          aria-label="Delivery Notes"
          className="p-5 sm:p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-3"
        >
          <label htmlFor="delivery-notes" className="block text-base font-bold text-on-surface">
            Delivery Notes{' '}
            <span className="text-xs font-normal text-on-surface-variant">(Optional)</span>
          </label>
          <textarea
            id="delivery-notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add courier instructions (e.g., gate code, building reception, or call on arrival)..."
            className="w-full p-3.5 rounded-xl bg-surface-dim border border-border text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary resize-none"
          />
        </section>

        {/* Actions */}
        <div className="flex items-center justify-between gap-3">
          <Link
            to="/cart"
            className="h-12 px-4 sm:px-6 rounded-xl bg-surface border border-border text-sm font-semibold text-on-surface flex items-center gap-2 hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-rounded text-[18px]">arrow_back</span>
            <span>Back to Cart</span>
          </Link>
          <button
            type="button"
            onClick={handleNext}
            className="h-12 px-6 sm:px-8 rounded-xl bg-secondary text-white text-sm font-bold flex items-center gap-2 shadow-sm hover:opacity-95 transition-opacity"
          >
            <span>Next: Payment</span>
            <span className="material-symbols-rounded text-[18px]">arrow_forward</span>
          </button>
        </div>
      </main>

      {/* Add New Address Modal */}
      {modalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
          className="fixed inset-0 z-50 bg-on-surface/50 flex items-center justify-center p-4"
        >
          <form
            onSubmit={handleSaveNewAddress}
            className="w-full max-w-md bg-surface rounded-2xl p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-on-surface">Add New Address</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close"
                className="w-9 h-9 rounded-lg bg-surface-container text-on-surface-variant flex items-center justify-center hover:text-on-surface"
              >
                <span className="material-symbols-rounded text-[20px]">close</span>
              </button>
            </div>

            <div className="h-36 rounded-xl bg-surface-container border border-border relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:16px_16px]" />
              <div className="relative z-10 flex flex-col items-center">
                <span className="material-symbols-rounded fill-1 text-4xl text-secondary">
                  location_on
                </span>
                <span className="px-3 py-1 rounded-full bg-surface border border-border text-xs font-bold text-on-surface shadow-sm mt-1">
                  Pin: Riyadh, KSA
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label htmlFor="new-label" className="block text-xs font-bold text-on-surface mb-1">
                  Address Label
                </label>
                <input
                  id="new-label"
                  type="text"
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                  placeholder="e.g., Family Home"
                  className="w-full h-10 px-3 rounded-xl bg-surface-dim border border-border text-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                />
              </div>
              <div>
                <label
                  htmlFor="new-street"
                  className="block text-xs font-bold text-on-surface mb-1"
                >
                  Street &amp; Building Details
                </label>
                <input
                  id="new-street"
                  type="text"
                  value={newStreet}
                  onChange={(e) => setNewStreet(e.target.value)}
                  placeholder="e.g., Tahlia St, Bldg 22, Apt 4"
                  className="w-full h-10 px-3 rounded-xl bg-surface-dim border border-border text-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-11 rounded-xl bg-secondary text-white text-sm font-bold hover:opacity-95 transition-opacity"
            >
              Save Address
            </button>
          </form>
        </div>
      )}
    </ShopLayout>
  );
}
