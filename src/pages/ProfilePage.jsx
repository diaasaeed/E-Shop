import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ShopLayout from '../components/ShopLayout';

const rowCls = 'px-4 sm:px-6 py-4 flex items-center justify-between hover:bg-surface-dim transition-colors';

const MENU = [
  { to: '/profile/addresses', icon: 'location_on', iconBox: 'bg-secondary/10 text-secondary', title: 'Saved Addresses', sub: 'Add, edit, or delete delivery addresses' },
  { to: '/profile/wishlist', icon: 'favorite', fill: true, iconBox: 'bg-red-50 text-error', title: 'Wishlist', sub: '2 saved items' },
  { to: '/profile/security', icon: 'shield_lock', iconBox: 'bg-surface-container text-on-surface', title: 'Account & Security', sub: 'Edit profile, change password, logout & delete account' },
  { to: '/profile/settings', icon: 'tune', iconBox: 'bg-surface-container text-on-surface', title: 'Settings & Legal', sub: 'Language switch, Terms of Use & Privacy Policy' },
  { to: '/profile/settings', icon: 'support_agent', iconBox: 'bg-emerald-50 text-emerald-700', title: 'Support & Help', sub: 'Contact via WhatsApp or direct call' },
];

export default function ProfilePage() {
  useEffect(() => {
    document.title = 'E-Shop — Profile';
  }, []);

  return (
    <ShopLayout active="profile">
      <main className="max-w-3xl mx-auto px-4 sm:px-8 py-10 space-y-6">
        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-on-surface-variant mb-3">
            <Link to="/home" className="hover:text-secondary transition-colors">Home</Link>
            <span className="material-symbols-rounded text-[16px]">chevron_right</span>
            <span className="text-on-surface font-semibold">My Profile</span>
          </nav>
          <h1 className="text-3xl font-extrabold tracking-tight text-on-surface">My Profile</h1>
          <p className="text-sm text-on-surface-variant mt-1">Select a section to view or manage its details.</p>
        </div>

        <Link to="/profile/security" className="flex items-center justify-between gap-4 p-5 bg-surface border border-border rounded-2xl shadow-sm hover:border-secondary/60 transition-colors">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-14 h-14 rounded-2xl bg-secondary text-white text-lg font-extrabold flex items-center justify-center shrink-0">MA</div>
            <div className="min-w-0">
              <h2 className="text-lg font-extrabold text-on-surface truncate">Mohammed Al-Otaibi</h2>
              <p className="text-sm text-on-surface-variant mt-0.5">+966 50 123 4567</p>
            </div>
          </div>
          <span className="material-symbols-rounded text-on-surface-variant shrink-0">chevron_right</span>
        </Link>

        <nav aria-label="Profile Menu" className="bg-surface border border-border rounded-2xl divide-y divide-border-subtle overflow-hidden shadow-sm">
          {MENU.map((m) => (
            <Link key={m.title} to={m.to} className={rowCls}>
              <div className="flex items-center gap-4 min-w-0">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${m.iconBox}`}>
                  <span className={`material-symbols-rounded${m.fill ? ' fill-1' : ''} text-[22px]`}>{m.icon}</span>
                </div>
                <div className="min-w-0">
                  <span className="block text-sm font-bold text-on-surface">{m.title}</span>
                  <span className="block text-xs text-on-surface-variant">{m.sub}</span>
                </div>
              </div>
              <span className="material-symbols-rounded text-on-surface-variant shrink-0">chevron_right</span>
            </Link>
          ))}
        </nav>
      </main>
    </ShopLayout>
  );
}
