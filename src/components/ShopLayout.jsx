import { Link, NavLink } from 'react-router-dom';
import { useAuthFlow } from '../context/AuthFlowContext';
import { useShop } from '../context/ShopContext';

const NAV = [
  { key: 'home', label: 'Home', to: '/home' },
  { key: 'categories', label: 'Categories', to: '/categories' },
  { key: 'orders', label: 'Orders', to: '/orders' },
  { key: 'profile', label: 'Profile', to: '/profile' },
];

/**
 * Shared shell for all signed-in shop pages: sticky header + nav + cart.
 * `active` highlights a nav tab: 'home' | 'categories' | 'orders' | 'profile'.
 */
export default function ShopLayout({ active, children }) {
  const { user, showToast } = useAuthFlow();
  const { cartCount } = useShop();
  const greeting = !user || user.isGuest ? 'Hi, Guest' : `Hi, ${user.name}`;

  return (
    <div className="shop-theme bg-surface-dim text-text-primary font-sans antialiased min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-6">
          <div className="flex items-center gap-4 lg:gap-8 min-w-0">
            <Link to="/home" className="flex items-center gap-2.5 shrink-0">
              <div className="w-10 h-10 rounded-xl bg-neutral border border-border flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-xl">shopping_bag</span>
              </div>
              <span className="text-xl font-bold text-text-primary">E-Shop</span>
            </Link>

            <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-6">
              {NAV.map((item) => (
                <NavLink
                  key={item.key}
                  to={item.to}
                  className={
                    active === item.key
                      ? 'text-sm font-bold text-secondary border-b-2 border-secondary py-1'
                      : 'text-sm font-medium text-text-secondary hover:text-secondary py-1 transition-colors'
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <div className="hidden lg:flex items-center gap-2.5 bg-surface-container px-3.5 py-2 rounded-full">
              <span
                className="material-symbols-outlined text-secondary text-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                person
              </span>
              <span className="text-xs font-semibold text-text-primary">{greeting}</span>
            </div>

            <button
              type="button"
              aria-label="Notifications"
              onClick={() => showToast('No new notifications', 'notifications')}
              className="relative w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-text-primary hover:bg-neutral transition-colors"
            >
              <span className="material-symbols-outlined text-xl">notifications</span>
              <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-error" />
            </button>

            <Link
              to="/cart"
              aria-label="Shopping Cart"
              className={`relative h-10 px-3 sm:px-4 rounded-full bg-secondary flex items-center gap-2 text-white shadow-sm hover:opacity-95 transition-opacity ${
                active === 'cart' ? 'ring-4 ring-secondary/20' : ''
              }`}
            >
              <span className="material-symbols-outlined text-xl">shopping_bag</span>
              <span className="hidden sm:inline text-xs font-bold">Cart</span>
              <span className="min-w-5 h-5 px-1.5 rounded-full bg-error text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile nav */}
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden flex items-center justify-around border-t border-border bg-surface"
        >
          {NAV.map((item) => (
            <NavLink
              key={item.key}
              to={item.to}
              className={
                active === item.key
                  ? 'flex-1 text-center py-2.5 text-xs font-bold text-secondary border-b-2 border-secondary'
                  : 'flex-1 text-center py-2.5 text-xs font-medium text-text-secondary'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      {children}
    </div>
  );
}
