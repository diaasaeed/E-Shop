import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { useAuthFlow } from '../context/AuthFlowContext';

export default function CreateNewPasswordPage() {
  const navigate = useNavigate();
  const { showToast } = useAuthFlow();

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [status, setStatus] = useState('idle'); // 'idle' | 'updating' | 'done'

  useEffect(() => {
    document.title = 'E-Shop — Create New Password';
  }, []);

  const hasLength = newPassword.length >= 8;
  const hasUpper = /[A-Z]/.test(newPassword);
  const hasNumber = /[0-9]/.test(newPassword);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(newPassword);
  const score = [hasLength, hasUpper, hasNumber, hasSpecial].filter(Boolean).length;

  const strength =
    newPassword.length === 0
      ? { label: 'Empty', textClass: 'text-outline', barClass: '' }
      : score <= 1
      ? { label: 'Weak', textClass: 'text-error', barClass: 'bg-error' }
      : score <= 3
      ? {
          label: 'Moderate',
          textClass: 'text-secondary-container',
          barClass: 'bg-secondary-container',
        }
      : { label: 'Strong', textClass: 'text-primary font-bold', barClass: 'bg-primary' };

  const passwordsMatch = confirmPassword.length > 0 && newPassword === confirmPassword;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newPassword) {
      showToast('Please enter a new password', 'warning');
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast('Passwords do not match', 'error');
      return;
    }

    setStatus('updating');
    setTimeout(() => {
      setStatus('done');
      setTimeout(() => {
        navigate('/reset-success', { replace: true });
      }, 450);
    }, 900);
  };

  return (
    <div className="bg-surface text-on-surface font-sans antialiased min-h-screen flex flex-col">
      <Header
        logoTo="/login"
        rightContent={
          <Link
            to="/login"
            className="text-xs sm:text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors"
          >
            Cancel &amp; Sign In
          </Link>
        }
      />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-8 py-8 sm:py-12">
        <div className="w-full max-w-lg bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-[0_8px_32px_rgba(15,23,42,0.06)] border border-outline-variant/25 flex flex-col items-center animate-fade-in">
          {/* Security Shield Badge */}
          <div className="relative flex items-center justify-center mb-5">
            <div className="absolute w-20 h-20 rounded-full bg-primary-fixed blur-xl opacity-70" />
            <div className="relative w-16 h-16 rounded-2xl bg-surface-container-lowest shadow-[0_8px_24px_rgba(70,72,212,0.12)] flex items-center justify-center">
              <div className="w-11 h-11 rounded-xl bg-primary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined material-symbols-filled text-primary text-[26px]">
                  enhanced_encryption
                </span>
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-secondary-container flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-on-secondary-container text-[12px] font-bold">
                  check
                </span>
              </div>
            </div>
          </div>

          {/* Heading */}
          <div className="text-center mb-7">
            <h1 className="text-2xl font-bold tracking-tight text-on-surface mb-2">
              Create New Password
            </h1>
            <p className="text-sm text-on-surface-variant max-w-sm mx-auto leading-relaxed">
              Your new password must be uniquely different from previous passwords for optimal
              security.
            </p>
          </div>

          {/* Form */}
          <form className="w-full flex flex-col gap-5" onSubmit={handleSubmit}>
            {/* New Password */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="new-pass"
                className="text-xs font-semibold text-on-surface flex items-center justify-between"
              >
                <span>New Password</span>
                <span className={`text-[11px] font-semibold transition-colors ${strength.textClass}`}>
                  {strength.label}
                </span>
              </label>
              <div className="relative flex items-center group">
                <div className="absolute left-3.5 flex items-center pointer-events-none text-outline group-focus-within:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[20px]">lock_reset</span>
                </div>
                <input
                  id="new-pass"
                  type={showNew ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="w-full h-12 pl-11 pr-12 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline/70 focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/25 focus:outline-none text-sm transition-all duration-200"
                />
                <button
                  type="button"
                  onClick={() => setShowNew((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 w-8 h-8 rounded-lg flex items-center justify-center text-outline hover:text-on-surface hover:bg-surface-container-high transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showNew ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {/* Password Strength Meter & Checklist */}
            <div className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-3">
              <div className="flex items-center gap-1.5 w-full h-1.5 rounded-full overflow-hidden">
                {[1, 2, 3, 4].map((barIdx) => (
                  <div
                    key={barIdx}
                    className={`h-full flex-1 rounded-full transition-all duration-300 ${
                      newPassword.length > 0 && score >= barIdx
                        ? strength.barClass
                        : 'bg-surface-variant'
                    }`}
                  />
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <RuleItem valid={hasLength} label="At least 8 characters" />
                <RuleItem valid={hasUpper} label="Uppercase letter (A-Z)" />
                <RuleItem valid={hasNumber} label="At least one number" />
                <RuleItem valid={hasSpecial} label="Special character (!@#$)" />
              </div>
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="confirm-pass"
                className="text-xs font-semibold text-on-surface flex items-center justify-between"
              >
                <span>Confirm New Password</span>
                {confirmPassword.length > 0 && (
                  <span
                    className={`text-[11px] font-semibold ${
                      passwordsMatch ? 'text-primary' : 'text-error'
                    }`}
                  >
                    {passwordsMatch ? 'Passwords match' : 'Does not match'}
                  </span>
                )}
              </label>
              <div className="relative flex items-center group">
                <div className="absolute left-3.5 flex items-center pointer-events-none text-outline group-focus-within:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[20px]">lock_clock</span>
                </div>
                <input
                  id="confirm-pass"
                  type={showConfirm ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full h-12 pl-11 pr-12 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline/70 focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/25 focus:outline-none text-sm transition-all duration-200"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((prev) => !prev)}
                  aria-label="Toggle confirm password visibility"
                  className="absolute right-3 w-8 h-8 rounded-lg flex items-center justify-center text-outline hover:text-on-surface hover:bg-surface-container-high transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showConfirm ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2.5 mt-2">
              <button
                type="submit"
                disabled={status !== 'idle'}
                className={`w-full h-12 rounded-xl text-on-primary text-sm font-semibold flex items-center justify-center gap-2 shadow-md active:scale-[0.99] transition-all duration-150 disabled:cursor-not-allowed ${
                  status === 'done'
                    ? 'bg-secondary-container'
                    : 'bg-primary hover:bg-primary-container'
                }`}
              >
                {status === 'updating' ? (
                  <>
                    <span>Updating Password...</span>
                    <div
                      className="w-5 h-5 rounded-full animate-spin"
                      style={{
                        border: '2.5px solid rgba(255,255,255,0.3)',
                        borderTopColor: '#ffffff',
                      }}
                    />
                  </>
                ) : status === 'done' ? (
                  <>
                    <span>Success!</span>
                    <span className="material-symbols-outlined text-[19px]">check</span>
                  </>
                ) : (
                  <>
                    <span>Reset Password</span>
                    <span className="material-symbols-outlined text-[19px]">arrow_forward</span>
                  </>
                )}
              </button>

              <Link
                to="/login"
                className="w-full py-2.5 text-center text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                <span>Cancel and return to Sign In</span>
              </Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

function RuleItem({ valid, label }) {
  return (
    <div
      className={`flex items-center gap-2 transition-colors duration-200 ${
        valid ? 'text-primary' : 'text-on-surface-variant'
      }`}
    >
      <span
        className={`material-symbols-outlined text-[16px] ${
          valid ? 'material-symbols-filled text-primary' : 'text-on-surface-variant'
        }`}
      >
        {valid ? 'check_circle' : 'radio_button_unchecked'}
      </span>
      <span className="text-xs">{label}</span>
    </div>
  );
}
