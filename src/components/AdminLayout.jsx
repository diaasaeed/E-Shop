import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ADMIN_NAV = [
  { key: 'dashboard', label: 'Reports & Overview', icon: 'analytics', to: '/admin/dashboard' },
  { key: 'orders', label: 'Orders Control', icon: 'receipt_long', to: '/admin/orders', badge: '18' },
  { key: 'create-order', label: 'Create Order', icon: 'add_shopping_cart', to: '/admin/create-order' },
  { key: 'categories', label: 'Categories', icon: 'grid_view', to: '/admin/categories' },
  { key: 'products', label: 'Products', icon: 'inventory_2', to: '/admin/products' },
  { key: 'home-slider', label: 'Home Slider', icon: 'view_carousel', to: '/admin/home-slider' },
  { key: 'home-sections', label: 'Home Sections', icon: 'dashboard_customize', to: '/admin/home-sections' },
  { key: 'users', label: 'Users & Roles', icon: 'group', to: '/admin/users' },
];

export default function AdminLayout({
  active,
  title,
  subtitle,
  headerActions,
  appOnline = true,
  children,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const sidebarContent = (
    <>
      <div className="space-y-8">
        {/* Brand */}
        <div className="flex items-center justify-between px-2">
          <Link to="/admin/dashboard" className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-secondary text-white flex items-center justify-center shadow-sm">
              <span className="material-symbols-rounded fill-1 text-[22px]">storefront</span>
            </div>
            <div>
              <span className="block text-lg font-extrabold tracking-tight text-on-surface leading-tight">
                E-Shop
              </span>
              <span className="block text-[11px] font-semibold text-on-surface-variant">
                Admin Console
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation"
            className="lg:hidden w-9 h-9 rounded-xl bg-surface-container text-on-surface-variant flex items-center justify-center"
          >
            <span className="material-symbols-rounded text-[20px]">close</span>
          </button>
        </div>

        {/* Navigation */}
        <nav aria-label="Dashboard Navigation" className="space-y-1.5">
          {ADMIN_NAV.map((item) => {
            const isActive = active === item.key;
            return (
              <Link
                key={item.key}
                to={item.to}
                onClick={() => setDrawerOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full px-3.5 py-3 rounded-xl text-sm flex items-center justify-between transition-colors ${
                  isActive
                    ? 'bg-secondary text-white font-bold shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container font-semibold'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`material-symbols-rounded text-[20px] ${
                      isActive ? 'fill-1' : ''
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </span>
                {item.badge && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Storefront & Logout */}
      <div className="pt-6 border-t border-border space-y-3 mt-6">
        <div
          className={`p-3.5 rounded-xl border flex items-center justify-between ${
            appOnline
              ? 'bg-emerald-50 border-emerald-200'
              : 'bg-amber-50 border-amber-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                appOnline ? 'bg-emerald-600' : 'bg-amber-600'
              }`}
            />
            <span
              className={`text-xs font-bold ${
                appOnline ? 'text-emerald-700' : 'text-amber-700'
              }`}
            >
              {appOnline ? 'App Online' : 'Maintenance Mode'}
            </span>
          </div>
          <span
            className={`text-[11px] font-semibold ${
              appOnline ? 'text-emerald-700' : 'text-amber-700'
            }`}
          >
            v2.4
          </span>
        </div>

        <Link
          to="/home"
          className="w-full h-10 px-3 rounded-xl bg-surface-container text-on-surface text-xs font-bold flex items-center justify-center gap-2 hover:bg-border/60 transition-colors"
        >
          <span className="material-symbols-rounded text-[16px]">open_in_new</span>
          <span>View Storefront</span>
        </Link>

        <Link
          to="/admin/login"
          className="w-full h-10 px-3 rounded-xl bg-red-50 text-red-700 text-xs font-bold flex items-center justify-center gap-2 hover:bg-red-100 transition-colors"
        >
          <span className="material-symbols-rounded text-[16px]">logout</span>
          <span>Logout</span>
        </Link>
      </div>
    </>
  );

  return (
    <div className="shop-theme bg-surface-dim text-on-surface font-sans antialiased min-h-screen flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-surface border-r border-border min-h-screen flex-col justify-between p-5 shrink-0 sticky top-0 h-screen overflow-y-auto">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
          className="lg:hidden fixed inset-0 z-50 bg-on-surface/50 flex"
        >
          <aside className="w-72 max-w-[85vw] bg-surface min-h-screen flex flex-col justify-between p-5 overflow-y-auto shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 min-h-16 sm:min-h-20 bg-surface/95 backdrop-blur border-b border-border px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation"
              className="lg:hidden w-10 h-10 rounded-xl bg-surface-container text-on-surface flex items-center justify-center shrink-0"
            >
              <span className="material-symbols-rounded text-[22px]">menu</span>
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-xl font-extrabold text-on-surface truncate">
                {title}
              </h1>
              {subtitle && (
                <p className="text-xs text-on-surface-variant mt-0.5 truncate hidden sm:block">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {headerActions}
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-secondary/10 text-secondary text-xs font-extrabold flex items-center justify-center shrink-0">
              MA
            </div>
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}
