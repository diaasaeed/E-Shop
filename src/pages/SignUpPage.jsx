import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import CountryCodeSelect from '../components/CountryCodeSelect';
import { useAuthFlow } from '../context/AuthFlowContext';

export default function SignUpPage() {
  const navigate = useNavigate();
  const { setOtpContext, signInUser, showToast } = useAuthFlow();

  const [fullName, setFullName] = useState('');
  const [countryCode, setCountryCode] = useState('+966');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  useEffect(() => {
    document.title = 'E-Shop — Sign Up';
  }, []);

  const hasLen = password.length >= 8;
  const hasNum = /[0-9]/.test(password);
  const hasSym = /[^A-Za-z0-9]/.test(password);
  const score = [hasLen, hasNum, hasSym].filter(Boolean).length;

  const strengthInfo =
    password.length === 0
      ? { text: 'Enter password', textClass: 'text-outline', barColor: '' }
      : score <= 1
      ? { text: 'Weak', textClass: 'text-error', barColor: 'bg-error' }
      : score === 2
      ? { text: 'Moderate', textClass: 'text-tertiary', barColor: 'bg-tertiary-container' }
      : { text: 'Strong', textClass: 'text-primary', barColor: 'bg-primary' };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formattedPhone = `${countryCode} ${phone.trim() || '50 123 4567'}`;
    setOtpContext({
      flow: 'signup',
      method: 'phone',
      contact: formattedPhone,
      pendingUser: { name: fullName.trim() || 'E-Shop Member', contact: email.trim() || formattedPhone },
    });
    showToast(`Verification code sent to ${formattedPhone}`, 'sms');
    navigate('/otp');
  };

  const handleSocialSignUp = (provider) => {
    signInUser({ name: `${provider} Member`, contact: `Signed up with ${provider}` });
    showToast(`Account created with ${provider}!`, 'check_circle');
    navigate('/home');
  };

  return (
    <div className="bg-surface text-on-surface font-sans antialiased min-h-screen flex flex-col">
      <Header
        logoTo="/login"
        rightContent={
          <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm">
            <span className="text-on-surface-variant hidden sm:inline">Already have an account?</span>
            <Link to="/login" className="font-semibold text-primary hover:underline">
              Sign In
            </Link>
          </div>
        }
      />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-8 py-8 sm:py-12">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center animate-fade-in">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="w-14 h-14 rounded-2xl bg-primary-fixed flex items-center justify-center text-primary mb-5 sm:mb-6 shadow-sm">
              <span className="material-symbols-outlined material-symbols-filled text-[28px]">
                person_add
              </span>
            </div>
            <h1 className="text-3xl xl:text-4xl font-bold tracking-tight text-on-surface mb-3">
              Create an Account
            </h1>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed mb-6 sm:mb-8">
              Join E-Shop for bespoke member tiers, secret drops, and instant rewards.
            </p>

            <div className="space-y-3.5 sm:space-y-4">
              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-surface-container-low">
                <span className="material-symbols-outlined text-primary text-xl">loyalty</span>
                <div>
                  <p className="text-sm font-semibold text-on-surface">Member Rewards &amp; Points</p>
                  <p className="text-xs text-on-surface-variant">Earn instant points on every purchase</p>
                </div>
              </div>
              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-surface-container-low">
                <span className="material-symbols-outlined text-secondary text-xl">local_shipping</span>
                <div>
                  <p className="text-sm font-semibold text-on-surface">Express Order Tracking</p>
                  <p className="text-xs text-on-surface-variant">Real-time updates from checkout to door</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-[0_8px_32px_rgba(15,23,42,0.06)] border border-outline-variant/25">
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="full-name"
                    className="text-xs font-semibold text-on-surface flex items-center justify-between"
                  >
                    <span>Full Name</span>
                    <span className="text-on-surface-variant font-normal">Legal name</span>
                  </label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[20px] pointer-events-none">
                      badge
                    </span>
                    <input
                      id="full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Mohammed Al-Subaie"
                      className="w-full h-12 pl-11 pr-4 bg-surface-container-low text-on-surface text-sm rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all placeholder:text-outline"
                    />
                  </div>
                </div>

                {/* Mobile Number */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone-input" className="text-xs font-semibold text-on-surface">
                    Mobile Number
                  </label>
                  <div className="flex items-center gap-2">
                    <CountryCodeSelect
                      value={countryCode}
                      onChange={setCountryCode}
                      variant="standalone"
                    />
                    <input
                      id="phone-input"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="50 123 4567"
                      className="w-full h-12 px-3.5 bg-surface-container-low text-on-surface text-sm rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all placeholder:text-outline"
                    />
                  </div>
                </div>
              </div>

              {/* Email Address */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-xs font-semibold text-on-surface">
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[20px] pointer-events-none">
                    mail
                  </span>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@eshop.com"
                    className="w-full h-12 pl-11 pr-4 bg-surface-container-low text-on-surface text-sm rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all placeholder:text-outline"
                  />
                </div>
              </div>

              {/* Password & Strength */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="password" className="text-xs font-semibold text-on-surface">
                  Password
                </label>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[20px] pointer-events-none">
                    lock
                  </span>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 8 characters"
                    className="w-full h-12 pl-11 pr-12 bg-surface-container-low text-on-surface text-sm rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all placeholder:text-outline"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3 w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>

                {/* Password Strength Indicator */}
                <div className="mt-1.5 flex flex-col gap-1.5 p-3 rounded-xl bg-surface-container-low">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-on-surface-variant">
                      Security Level
                    </span>
                    <span className={`text-[11px] font-semibold ${strengthInfo.textClass}`}>
                      {strengthInfo.text}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 w-full h-1.5">
                    {[1, 2, 3].map((barIdx) => (
                      <div
                        key={barIdx}
                        className={`h-full rounded-full transition-colors duration-300 ${
                          password.length > 0 && score >= barIdx
                            ? strengthInfo.barColor
                            : 'bg-outline-variant'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1">
                    <RequirementBadge valid={hasLen} label="8+ chars" />
                    <RequirementBadge valid={hasNum} label="Numbers" />
                    <RequirementBadge valid={hasSym} label="Symbols" />
                  </div>
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start gap-3 mt-1">
                <div className="relative flex items-center justify-center mt-0.5">
                  <input
                    id="terms-check"
                    type="checkbox"
                    required
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="peer appearance-none w-5 h-5 rounded-md bg-surface-container-low border border-outline-variant checked:bg-primary checked:border-primary transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                  <span className="material-symbols-outlined absolute pointer-events-none text-on-primary text-[15px] opacity-0 peer-checked:opacity-100 font-bold transition-opacity">
                    check
                  </span>
                </div>
                <label
                  htmlFor="terms-check"
                  className="text-xs text-on-surface-variant cursor-pointer select-none leading-relaxed"
                >
                  I accept the E-Shop{' '}
                  <button
                    type="button"
                    onClick={() => showToast('E-Shop Terms of Service', 'description')}
                    className="font-semibold text-primary hover:underline"
                  >
                    Terms of Service
                  </button>{' '}
                  and acknowledge the{' '}
                  <button
                    type="button"
                    onClick={() => showToast('E-Shop Privacy Policy', 'policy')}
                    className="font-semibold text-primary hover:underline"
                  >
                    Privacy Policy
                  </button>
                  .
                </label>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full h-12 mt-1 rounded-xl bg-primary hover:bg-primary-container text-on-primary text-sm font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-[0.99] transition-all"
              >
                <span>Create Account</span>
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-5">
              <div className="flex-1 h-px bg-surface-container-highest" />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-outline">
                or sign up with
              </span>
              <div className="flex-1 h-px bg-surface-container-highest" />
            </div>

            {/* Social Sign Up Row */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleSocialSignUp('Apple')}
                aria-label="Sign up with Apple"
                className="h-12 w-full rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface text-sm font-semibold flex items-center justify-center gap-2 transition-all"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-1.98.6-2.61 1.34-.56.63-1.05 1.68-.92 2.7.99.08 2-.45 2.61-1.19z" />
                </svg>
                <span>Apple</span>
              </button>
              <button
                type="button"
                onClick={() => handleSocialSignUp('Google')}
                aria-label="Sign up with Google"
                className="h-12 w-full rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface text-sm font-semibold flex items-center justify-center gap-2 transition-all"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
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

function RequirementBadge({ valid, label }) {
  return (
    <div
      className={`flex items-center gap-1 text-xs transition-colors ${
        valid ? 'text-primary' : 'text-on-surface-variant'
      }`}
    >
      <span
        className={`material-symbols-outlined text-[14px] ${
          valid ? 'material-symbols-filled' : ''
        }`}
      >
        {valid ? 'check_circle' : 'radio_button_unchecked'}
      </span>
      <span>{label}</span>
    </div>
  );
}
