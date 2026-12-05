import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@eshop.sa');
  const [password, setPassword] = useState('••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    document.title = 'Admin: Login — E-Shop';
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError(true);
      return;
    }
    setError(false);
    navigate('/admin/dashboard');
  };

  return (
    <div className="shop-theme bg-surface-dim text-on-surface font-sans antialiased min-h-screen flex flex-col">
      {/* Top Bar */}
      <header className="w-full h-16 sm:h-20 bg-surface/95 backdrop-blur border-b border-border px-4 sm:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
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
        </div>

        <Link
          to="/home"
          className="h-10 px-3.5 sm:px-4 rounded-xl bg-surface-container text-on-surface text-xs font-bold flex items-center gap-2 hover:bg-border/60 transition-colors"
        >
          <span className="material-symbols-rounded text-[16px]">open_in_new</span>
          <span>View Storefront</span>
        </Link>
      </header>

      {/* Centered Login Card */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-md bg-surface rounded-2xl border border-border shadow-sm p-6 sm:p-8 space-y-6">
          <div className="space-y-2 text-center">
            <div className="w-12 h-12 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center mx-auto">
              <span className="material-symbols-rounded fill-1 text-[26px]">
                admin_panel_settings
              </span>
            </div>
            <h1 className="text-2xl font-extrabold text-on-surface">Admin Sign In</h1>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Sign in to manage orders, products, categories, and storefront settings
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-bold text-on-surface mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <span className="material-symbols-rounded text-[18px] text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2">
                  mail
                </span>
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@eshop.sa"
                  className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-surface-dim border border-border text-sm font-medium text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="admin-password" className="block text-xs font-bold text-on-surface">
                  Password
                </label>
                <span className="text-[11px] font-semibold text-on-surface-variant">
                  Admin &amp; Staff only
                </span>
              </div>
              <div className="relative">
                <span className="material-symbols-rounded text-[18px] text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2">
                  lock
                </span>
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full h-11 pl-10 pr-11 rounded-xl bg-surface-dim border border-border text-sm font-medium text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label="Toggle password visibility"
                  className="w-9 h-9 rounded-lg text-on-surface-variant hover:text-on-surface flex items-center justify-center absolute right-1.5 top-1/2 -translate-y-1/2"
                >
                  <span className="material-symbols-rounded text-[18px]">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <label className="flex items-center justify-between p-3 rounded-xl bg-surface-dim border border-border cursor-pointer">
              <span className="text-xs font-semibold text-on-surface">
                Keep me signed in on this device
              </span>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded text-secondary focus-visible:ring-2 focus-visible:ring-primary"
              />
            </label>

            {error && (
              <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                Please enter your email and password.
              </p>
            )}

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-secondary text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:opacity-95 transition-opacity"
            >
              <span className="material-symbols-rounded text-[18px]">login</span>
              <span>Sign In to Dashboard</span>
            </button>
          </form>

          <div className="pt-4 border-t border-border-subtle flex items-center justify-center gap-2 text-[11px] font-semibold text-on-surface-variant">
            <span className="material-symbols-rounded text-[15px] text-emerald-700">
              verified_user
            </span>
            <span>Protected Admin Access · Role-based permissions</span>
          </div>
        </div>
      </main>
    </div>
  );
}
