import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ShopLayout from '../components/ShopLayout';
import { useAuthFlow } from '../context/AuthFlowContext';

export default function AccountSecurityPage() {
  const navigate = useNavigate();
  const { signOut } = useAuthFlow();
  const [name, setName] = useState('Mohammed Al-Otaibi');
  const [phone, setPhone] = useState('+966 50 123 4567');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [saved, setSaved] = useState(false);
  const [passwordUpdated, setPasswordUpdated] = useState(false);
  const [modal, setModal] = useState(null); // 'logout' | 'delete' | null

  useEffect(() => {
    document.title = 'E-Shop — Account & Security';
  }, []);

  useEffect(() => {
    if (!modal) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setModal(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal]);

  const confirmSignOut = async () => {
    setModal(null);
    await signOut();
    navigate('/login');
  };

  return (
    <ShopLayout active="profile">
      <main className="max-w-3xl mx-auto px-4 sm:px-8 py-10 space-y-6">
        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-on-surface-variant mb-3">
            <Link to="/profile" className="hover:text-secondary">My Profile</Link>
            <span className="material-symbols-rounded text-[16px]">chevron_right</span>
            <span className="text-on-surface font-semibold">Account &amp; Security</span>
          </nav>
          <h1 className="text-3xl font-extrabold tracking-tight text-on-surface">Account &amp; Security</h1>
        </div>

        <section className="bg-surface border border-border rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-on-surface">Account Info</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="full-name" className="block text-xs font-semibold text-on-surface-variant mb-1">Full Name</label>
              <input
                id="full-name"
                type="text"
                value={name}
                onChange={(e) => { setName(e.target.value); setSaved(false); }}
                className="w-full h-10 px-3 rounded-xl border border-border text-sm"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-xs font-semibold text-on-surface-variant mb-1">Phone Number</label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => { setPhone(e.target.value); setSaved(false); }}
                className="w-full h-10 px-3 rounded-xl border border-border text-sm"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSaved(true)}
            className="h-10 px-5 rounded-xl bg-secondary text-white text-xs font-bold"
          >
            {saved ? 'Saved' : 'Save Changes'}
          </button>
        </section>

        <section className="bg-surface border border-border rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-on-surface">Change Password</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => { setCurrentPassword(e.target.value); setPasswordUpdated(false); }}
              placeholder="Current password"
              className="h-10 px-3 rounded-xl border border-border text-sm"
            />
            <input
              type="password"
              value={newPassword}
              onChange={(e) => { setNewPassword(e.target.value); setPasswordUpdated(false); }}
              placeholder="New password"
              className="h-10 px-3 rounded-xl border border-border text-sm"
            />
          </div>
          <button
            type="button"
            onClick={() => setPasswordUpdated(true)}
            className="h-10 px-5 rounded-xl bg-surface-container text-on-surface text-xs font-bold"
          >
            {passwordUpdated ? 'Password Updated' : 'Update Password'}
          </button>
        </section>

        <section className="bg-surface border border-border rounded-2xl divide-y divide-border-subtle overflow-hidden shadow-sm">
          <button
            type="button"
            onClick={() => setModal('logout')}
            className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-surface-dim"
          >
            <span className="flex items-center gap-3 text-sm font-semibold text-on-surface">
              <span className="material-symbols-rounded text-[20px]">logout</span>
              <span>Log Out</span>
            </span>
            <span className="material-symbols-rounded text-[20px] text-on-surface-variant">chevron_right</span>
          </button>
          <button
            type="button"
            onClick={() => setModal('delete')}
            className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-red-50/50"
          >
            <span className="flex items-center gap-3 text-sm font-semibold text-red-700">
              <span className="material-symbols-rounded text-[20px]">delete_forever</span>
              <span>Delete Account</span>
            </span>
            <span className="material-symbols-rounded text-[20px] text-red-700">chevron_right</span>
          </button>
        </section>
      </main>

      {modal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModal(null);
          }}
        >
          {modal === 'logout' ? (
            <div className="w-full max-w-md bg-surface rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-bold text-on-surface">Log Out?</h3>
              <p className="text-sm text-on-surface-variant mt-1.5">You will need to sign in again to access your account.</p>
              <div className="mt-5 flex justify-end gap-2">
                <button type="button" onClick={() => setModal(null)} className="h-10 px-4 rounded-xl bg-surface-container text-xs font-semibold">Cancel</button>
                <button type="button" onClick={confirmSignOut} className="h-10 px-4 rounded-xl bg-secondary text-white text-xs font-semibold inline-flex items-center">Log Out</button>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-md bg-surface rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-bold text-on-surface">Delete Account Permanently?</h3>
              <p className="text-sm text-on-surface-variant mt-1.5">This action cannot be undone. All your data will be permanently deleted.</p>
              <div className="mt-5 flex justify-end gap-2">
                <button type="button" onClick={() => setModal(null)} className="h-10 px-4 rounded-xl bg-surface-container text-xs font-semibold">Cancel</button>
                <button type="button" onClick={confirmSignOut} className="h-10 px-4 rounded-xl bg-red-700 text-white text-xs font-semibold">Delete Account</button>
              </div>
            </div>
          )}
        </div>
      )}
    </ShopLayout>
  );
}
