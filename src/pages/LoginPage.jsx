import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import CountryCodeSelect from '../components/CountryCodeSelect';
import { useAuthFlow } from '../context/AuthFlowContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { signInAsGuest, signInUser, showToast } = useAuthFlow();

  const [mode, setMode] = useState('phone'); // 'phone' | 'email'
  const [countryCode, setCountryCode] = useState('+966');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const phoneInputRef = useRef(null);
  const emailInputRef = useRef(null);

  useEffect(() => {
    document.title = 'E-Shop — Sign In';
  }, []);

  const handleGuestMode = () => {
    signInAsGuest();
    showToast('Continuing as Guest', 'shopping_bag');
    navigate('/home');
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    const contact = mode === 'phone' ? `${countryCode} ${phone.trim()}` : email.trim();
    if ((mode === 'phone' && !phone.trim()) || (mode === 'email' && !email.trim())) {
      showToast(
        mode === 'phone' ? 'Please enter your mobile number' : 'Please enter your email address',
        'warning'
      );
      return;
    }
    if (!password) {
      showToast('Please enter your password', 'warning');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      signInUser({ name: 'Welcome Back', contact });
      showToast('Signed in successfully!', 'check_circle');
      navigate('/home');
    }, 900);
  };

  const handleSocialLogin = (provider) => {
    signInUser({ name: `${provider} User`, contact: `Signed in with ${provider}` });
    showToast(`Signed in with ${provider}`, 'check_circle');
    navigate('/home');
  };

  return (
    <div className="bg-surface text-on-surface font-sans antialiased min-h-screen flex flex-col">
      <Header
        logoTo="/"
        rightContent={
          <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm">
            <span className="text-on-surface-variant hidden sm:inline">
              Don&apos;t have an account?
            </span>
            <Link to="/signup" className="font-semibold text-primary hover:underline">
              Sign Up
            </Link>
          </div>
        }
      />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-8 py-8 sm:py-12">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center animate-fade-in">
          {/* Left Welcome & Guest Callout Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="w-14 h-14 rounded-2xl bg-surface-container-high shadow-sm flex items-center justify-center mb-5 sm:mb-6 text-primary">
              <span className="material-symbols-outlined material-symbols-filled text-[30px]">
                local_mall
              </span>
            </div>
            <h1 className="text-3xl xl:text-4xl font-bold tracking-tight text-on-surface mb-3">
              Welcome Back
            </h1>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed mb-6 sm:mb-8">
              Sign in to access your orders, points, and saved addresses.
            </p>

            {/* Guest Mode Callout Card */}
            <button
              type="button"
              onClick={handleGuestMode}
              className="w-full text-left bg-surface-container-high/50 hover:bg-surface-container-high/80 transition-all rounded-2xl p-4 sm:p-5 cursor-pointer flex items-center justify-between border border-outline-variant/25"
            >
              <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-surface-container-lowest flex items-center justify-center text-primary shrink-0 shadow-sm">
                  <span className="material-symbols-outlined text-[22px]">shopping_bag</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-semibold text-on-surface truncate">
                    Continue as Guest
                  </span>
                  <span className="text-xs text-on-surface-variant truncate mt-0.5">
                    Browse &amp; checkout without an account
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-outline text-[22px] shrink-0 ml-2">
                chevron_right
              </span>
            </button>
          </div>

          {/* Right Login Card */}
          <div className="lg:col-span-7 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-[0_8px_32px_rgba(15,23,42,0.06)] border border-outline-variant/25 flex flex-col gap-5">
            {/* Input Mode Switcher */}
            <div className="flex bg-surface-container p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setMode('phone')}
                className={`flex-1 py-2.5 text-center rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  mode === 'phone'
                    ? 'bg-surface-container-lowest text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Mobile Number
              </button>
              <button
                type="button"
                onClick={() => setMode('email')}
                className={`flex-1 py-2.5 text-center rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  mode === 'email'
                    ? 'bg-surface-container-lowest text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Email Address
              </button>
            </div>

            <form className="flex flex-col gap-4" onSubmit={handleSignIn}>
              {/* Mobile Input Group */}
              {mode === 'phone' ? (
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phoneNumber" className="text-xs font-semibold text-on-surface-variant">
                    Mobile Number
                  </label>
                  <div className="relative flex items-center h-12 bg-surface-container-low rounded-xl focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-primary/30 transition-all">
                    <CountryCodeSelect
                      value={countryCode}
                      onChange={setCountryCode}
                      variant="attached"
                    />
                    <input
                      ref={phoneInputRef}
                      id="phoneNumber"
                      type="tel"
                      inputMode="numeric"
                      maxLength={14}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="50 123 4567"
                      className="w-full h-full bg-transparent px-3.5 text-sm text-on-surface placeholder:text-outline-variant focus:outline-none rounded-r-xl"
                    />
                    {phone && (
                      <button
                        type="button"
                        onClick={() => {
                          setPhone('');
                          phoneInputRef.current?.focus();
                        }}
                        aria-label="Clear mobile number"
                        className="pr-3.5 text-on-surface-variant hover:text-on-surface flex items-center"
                      >
                        <span className="material-symbols-outlined text-[20px]">cancel</span>
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="emailInput" className="text-xs font-semibold text-on-surface-variant">
                    Email Address
                  </label>
                  <div className="relative flex items-center h-12 bg-surface-container-low rounded-xl focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-primary/30 transition-all">
                    <span className="material-symbols-outlined pl-3.5 text-on-surface-variant text-[20px]">
                      mail
                    </span>
                    <input
                      ref={emailInputRef}
                      id="emailInput"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full h-full bg-transparent px-3 text-sm text-on-surface placeholder:text-outline-variant focus:outline-none rounded-xl"
                    />
                    {email && (
                      <button
                        type="button"
                        onClick={() => {
                          setEmail('');
                          emailInputRef.current?.focus();
                        }}
                        aria-label="Clear email"
                        className="pr-3.5 text-on-surface-variant hover:text-on-surface flex items-center"
                      >
                        <span className="material-symbols-outlined text-[20px]">cancel</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Password Input Group */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="passwordInput" className="text-xs font-semibold text-on-surface-variant">
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs font-semibold text-primary hover:text-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                  >
                    Forgot Password?
                  </Link>
                </div>
                <div className="relative flex items-center h-12 bg-surface-container-low rounded-xl focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-primary/30 transition-all">
                  <span className="material-symbols-outlined pl-3.5 text-on-surface-variant text-[20px]">
                    lock
                  </span>
                  <input
                    id="passwordInput"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full h-full bg-transparent px-3 text-sm text-on-surface placeholder:text-outline-variant focus:outline-none rounded-xl tracking-widest placeholder:tracking-normal"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Toggle password visibility"
                    className="pr-3.5 text-on-surface-variant hover:text-on-surface focus:outline-none rounded flex items-center"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-5 h-5 rounded-md bg-surface-container-high peer-checked:bg-primary flex items-center justify-center text-on-primary transition-all duration-150">
                    <span
                      className={`material-symbols-outlined text-[16px] transition-transform ${
                        rememberMe ? 'scale-100' : 'scale-0'
                      }`}
                    >
                      check
                    </span>
                  </div>
                  <span className="text-xs text-on-surface-variant">Keep me signed in</span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 mt-1 rounded-xl bg-primary text-on-primary text-sm font-semibold active:scale-[0.99] hover:bg-primary-container shadow-sm flex items-center justify-center gap-2 transition-all disabled:opacity-80"
              >
                {isLoading ? (
                  <span className="inline-block w-5 h-5 rounded-full animate-spin border-2 border-solid border-on-primary border-t-transparent" />
                ) : (
                  <>
                    <span>Sign In</span>
                    <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center my-1">
              <div className="flex-1 h-px bg-surface-variant" />
              <span className="px-3 text-[11px] font-semibold uppercase tracking-wider text-outline">
                Or continue with
              </span>
              <div className="flex-1 h-px bg-surface-variant" />
            </div>

            {/* Social Authentication */}
            <div className="grid grid-cols-2 gap-3 w-full">
              <button
                type="button"
                onClick={() => handleSocialLogin('Apple')}
                className="h-12 w-full bg-surface-container-low hover:bg-surface-container rounded-xl flex items-center justify-center gap-2 transition-all text-on-surface text-sm font-semibold"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.98c.61-.74 1.04-1.77.92-2.81-.9.04-1.99.6-2.64 1.34-.56.63-1.05 1.66-.92 2.68 1 .08 2.03-.47 2.64-1.21z" />
                </svg>
                <span>Apple Pay</span>
              </button>
              <button
                type="button"
                onClick={() => handleSocialLogin('Google')}
                className="h-12 w-full bg-surface-container-low hover:bg-surface-container rounded-xl flex items-center justify-center gap-2 transition-all text-on-surface text-sm font-semibold"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    fill="#EA4335"
                  />
                </svg>
                <span>Google</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
