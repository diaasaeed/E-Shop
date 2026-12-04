import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import CountryCodeSelect from '../components/CountryCodeSelect';
import { useAuthFlow } from '../context/AuthFlowContext';

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const { setOtpContext, showToast } = useAuthFlow();

  const [mode, setMode] = useState('email'); // 'email' | 'phone'
  const [countryCode, setCountryCode] = useState('+966');
  const [value, setValue] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent'
  const inputRef = useRef(null);

  useEffect(() => {
    document.title = 'E-Shop — Reset Password';
  }, []);

  const switchMode = (newMode) => {
    if (mode === newMode) return;
    setMode(newMode);
    setValue('');
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) {
      inputRef.current?.focus();
      return;
    }

    const contact = mode === 'phone' ? `${countryCode} ${value.trim()}` : value.trim();
    setStatus('sending');

    setTimeout(() => {
      setStatus('sent');
      setOtpContext({
        flow: 'reset',
        method: mode,
        contact,
        pendingUser: null,
      });
      showToast(`Reset code sent to ${contact}`, 'mark_email_read');
      setTimeout(() => {
        navigate('/otp');
      }, 450);
    }, 800);
  };

  return (
    <div className="bg-surface text-on-surface font-sans antialiased min-h-screen flex flex-col">
      <Header
        logoTo="/login"
        rightContent={
          <Link to="/login" className="text-xs sm:text-sm font-semibold text-primary hover:underline">
            Back to Login
          </Link>
        }
      />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-8 py-8 sm:py-12">
        <div className="w-full max-w-md bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-[0_8px_32px_rgba(15,23,42,0.06)] border border-outline-variant/25 flex flex-col items-center animate-fade-in">
          {/* Icon Badge */}
          <div className="relative mb-5 flex items-center justify-center">
            <div className="absolute w-20 h-20 bg-primary/10 rounded-full blur-xl pointer-events-none" />
            <div className="relative w-16 h-16 rounded-2xl bg-surface-container-lowest shadow-md flex items-center justify-center">
              <div className="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-primary transition-all duration-300">
                <span className="material-symbols-outlined material-symbols-filled text-[28px]">
                  {mode === 'email' ? 'lock_reset' : 'smartphone'}
                </span>
              </div>
            </div>
          </div>

          {/* Heading & Subtitle */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold tracking-tight text-on-surface">Reset Password</h1>
            <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
              Enter the email or phone number associated with your E-Shop account and we&apos;ll send
              you a recovery code.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="w-full bg-surface-container-low p-1 rounded-xl mb-6 flex items-center">
            <button
              type="button"
              onClick={() => switchMode('email')}
              className={`flex-1 py-2.5 rounded-lg text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 ${
                mode === 'email'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">mail</span>
              <span>Email</span>
            </button>
            <button
              type="button"
              onClick={() => switchMode('phone')}
              className={`flex-1 py-2.5 rounded-lg text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 ${
                mode === 'phone'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">phone_iphone</span>
              <span>Phone Number</span>
            </button>
          </div>

          {/* Form */}
          <form className="w-full flex flex-col" onSubmit={handleSubmit}>
            <div className="flex flex-col mb-4">
              <label
                htmlFor="recovery-input"
                className="text-xs font-semibold text-on-surface-variant mb-1.5"
              >
                {mode === 'email' ? 'Email Address' : 'Phone Number'}
              </label>
              <div className="relative w-full h-12 flex items-center rounded-xl bg-surface-container-low focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-primary/25 transition-all duration-200 group">
                {mode === 'email' ? (
                  <div className="pl-3.5 flex items-center justify-center text-outline group-focus-within:text-primary transition-colors pointer-events-none">
                    <span className="material-symbols-outlined text-[20px]">mail</span>
                  </div>
                ) : (
                  <CountryCodeSelect
                    value={countryCode}
                    onChange={setCountryCode}
                    variant="compact"
                  />
                )}
                <input
                  ref={inputRef}
                  id="recovery-input"
                  name="recovery-input"
                  type={mode === 'email' ? 'email' : 'tel'}
                  autoComplete={mode === 'email' ? 'email' : 'tel'}
                  placeholder={mode === 'email' ? 'name@example.com' : '50 123 4567'}
                  required
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  className="w-full h-full px-3 pr-10 bg-transparent text-on-surface placeholder:text-outline/70 text-sm outline-none rounded-xl"
                />
                {value && (
                  <button
                    type="button"
                    onClick={() => {
                      setValue('');
                      inputRef.current?.focus();
                    }}
                    aria-label="Clear field"
                    className="absolute right-3 w-6 h-6 rounded-full flex items-center justify-center text-outline hover:text-on-surface transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">cancel</span>
                  </button>
                )}
              </div>
              <p className="text-xs text-on-surface-variant flex items-center gap-1.5 mt-2">
                <span className="material-symbols-outlined text-[15px] text-primary shrink-0">
                  info
                </span>
                <span>
                  {mode === 'email'
                    ? 'We will send a 4-digit verification code to your email.'
                    : 'We will send a 4-digit SMS verification code to your mobile phone.'}
                </span>
              </p>
            </div>

            <button
              type="submit"
              disabled={status !== 'idle'}
              className="w-full h-12 mt-2 bg-primary hover:bg-secondary text-on-primary text-sm font-semibold rounded-xl flex items-center justify-center gap-2 shadow-md active:scale-[0.99] transition-all duration-150 group disabled:opacity-90 disabled:cursor-not-allowed"
            >
              <span>
                {status === 'sending'
                  ? 'Sending Code...'
                  : status === 'sent'
                  ? 'Code Sent!'
                  : 'Send Reset Code'}
              </span>
              <span className="material-symbols-outlined text-[20px] group-hover:translate-x-0.5 transition-transform">
                {status === 'sent' ? 'check' : 'arrow_forward'}
              </span>
            </button>
          </form>

          {/* Divider */}
          <div className="w-full flex items-center my-6">
            <div className="flex-1 h-px bg-surface-container-high" />
            <span className="px-3 text-[11px] font-semibold text-outline uppercase tracking-wider">
              or
            </span>
            <div className="flex-1 h-px bg-surface-container-high" />
          </div>

          {/* Back to Login */}
          <div className="text-center mb-5">
            <Link
              to="/login"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors inline-flex items-center gap-1"
            >
              <span>Remember your password?</span>
              <span className="font-semibold text-primary hover:underline">Back to Login</span>
            </Link>
          </div>

          {/* SSL Trust Note */}
          <div className="flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-low text-on-surface-variant text-xs font-medium">
            <span className="material-symbols-outlined text-[14px] text-secondary">verified_user</span>
            <span>Protected by 256-bit SSL encryption</span>
          </div>
        </div>
      </main>
    </div>
  );
}
