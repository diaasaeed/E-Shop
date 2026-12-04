import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ShopLayout from '../components/ShopLayout';

const INITIAL_ADDRESSES = [
  { id: 1, label: 'Home', detail: 'Al Olaya, King Fahd Rd, Bldg 14, Riyadh' },
  { id: 2, label: 'Office', detail: 'KAFD Tower 3, Floor 12, Riyadh' },
];

export default function SavedAddressesPage() {
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [label, setLabel] = useState('');
  const [detail, setDetail] = useState('');

  useEffect(() => {
    document.title = 'E-Shop — Saved Addresses';
  }, []);

  const closeModal = () => setModalOpen(false);

  useEffect(() => {
    if (!modalOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  const openAddressModal = (id = null) => {
    const addr = addresses.find((a) => a.id === id);
    setEditingId(id);
    setLabel(addr ? addr.label : '');
    setDetail(addr ? addr.detail : '');
    setModalOpen(true);
  };

  const saveAddress = () => {
    const l = label.trim();
    const d = detail.trim();
    if (!l || !d) return;
    if (editingId) {
      setAddresses((list) => list.map((a) => (a.id === editingId ? { ...a, label: l, detail: d } : a)));
    } else {
      setAddresses((list) => [...list, { id: Date.now(), label: l, detail: d }]);
    }
    closeModal();
  };

  const deleteAddress = (id) => setAddresses((list) => list.filter((a) => a.id !== id));

  return (
    <ShopLayout active="profile">
      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-10 space-y-6">
        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-on-surface-variant mb-3">
            <Link to="/profile" className="hover:text-secondary">My Profile</Link>
            <span className="material-symbols-rounded text-[16px]">chevron_right</span>
            <span className="text-on-surface font-semibold">Saved Addresses</span>
          </nav>
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-3xl font-extrabold tracking-tight text-on-surface">Saved Addresses</h1>
            <button
              type="button"
              onClick={() => openAddressModal()}
              className="h-10 px-4 rounded-xl bg-secondary text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <span className="material-symbols-rounded text-[18px]">add</span>
              <span>Add Address</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((a) => (
            <div key={a.id} className="p-5 rounded-2xl bg-surface border border-border shadow-sm flex items-start justify-between gap-3">
              <div className="min-w-0">
                <span className="text-base font-bold text-on-surface">{a.label}</span>
                <p className="text-sm text-on-surface-variant mt-1">{a.detail}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => openAddressModal(a.id)}
                  aria-label="Edit address"
                  className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center"
                >
                  <span className="material-symbols-rounded text-[18px]">edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => deleteAddress(a.id)}
                  aria-label="Delete address"
                  className="w-9 h-9 rounded-lg bg-red-50 text-red-700 flex items-center justify-center"
                >
                  <span className="material-symbols-rounded text-[18px]">delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="w-full max-w-md bg-surface rounded-2xl p-6 shadow-xl space-y-3">
            <h2 className="text-lg font-bold text-on-surface">{editingId ? 'Edit Address' : 'Add Address'}</h2>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="Label (Home, Office)"
              className="w-full h-10 px-3 rounded-xl border border-border text-sm"
            />
            <input
              type="text"
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
              placeholder="Street & District"
              className="w-full h-10 px-3 rounded-xl border border-border text-sm"
            />
            <div className="pt-2 flex justify-end gap-2">
              <button type="button" onClick={closeModal} className="h-10 px-4 rounded-xl bg-surface-container text-xs font-semibold">
                Cancel
              </button>
              <button type="button" onClick={saveAddress} className="h-10 px-4 rounded-xl bg-secondary text-white text-xs font-semibold">
                Save Address
              </button>
            </div>
          </div>
        </div>
      )}
    </ShopLayout>
  );
}
