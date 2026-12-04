import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { useAuthFlow } from '../context/AuthFlowContext';

export default function PasswordResetSuccessPage() {
  const navigate = useNavigate();
  const { signInAsGuest, showToast } = useAuthFlow();
  const [navigating, setNavigating] = useState(false);

  useEffect(() => {
    document.title = 'E-Shop — Password Reset Successful';
  }, []);

  const handleSignInNow = () => {
    setNavigating(true);
    setTimeout(() => {
      navigate('/login', { replace: true });
    }, 550);
  };

  const handleGuestContinue = () => {
    signInAsGuest();
    showToast('Continuing to Home as Guest', 'shopping_bag');
    navigate('/home');
  };

  const handleSupport = () => {
    showToast('Support is available 24/7 at support@eshop.com', 'contact_support');
  };

  return (
    <div className="bg-surface text-on-surface font-sans antialiased min-h-screen flex flex-col">
      <Header
        logoTo="/login"
        rightContent={
          <button
            type="button"
            onClick={handleSupport}
            className="text-xs sm:text-sm font-semibold text-primary hover:underline"
          >
            Need Help?
          </button>
        }
      />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-8 py-8 sm:py-12">
        <div className="w-full max-w-lg bg-surface-container-lowest rounded-3xl p-6 sm:p-9 shadow-[0_8px_32px_rgba(15,23,42,0.06)] border border-outline-variant/25 flex flex-col items-center animate-fade-in">
          {/* Ambient Glowing Rings & Success Emblem */}
          <div className="relative flex items-center justify-center w-28 h-28 sm:w-32 sm:h-32 mb-6">
            <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping opacity-60" />
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-primary/15 via-primary-container/20 to-transparent blur-xl" />
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-surface-container-low shadow-[0_8px_30px_rgba(70,72,212,0.12)] flex items-center justify-center p-2">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center shadow-inner">
                <span className="material-symbols-outlined material-symbols-filled-bold text-[38px] sm:text-[42px] text-on-primary select-none">
                  check
                </span>
              </div>
            </div>
            <div className="absolute bottom-1 -left-1 w-8 h-8 rounded-full bg-surface-container-lowest shadow-sm flex items-center justify-center">
              <span className="material-symbols-outlined material-symbols-filled text-secondary text-[16px]">
                celebration
              </span>
            </div>
          </div>

          {/* Title & Description */}
          <div className="text-center space-y-2 mb-6">
            <h1 className="text-2xl font-bold tracking-tight text-on-surface">
              Password Reset Successful!
            </h1>
            <p className="text-sm text-on-surface-variant leading-relaxed max-w-sm mx-auto">
              Your password has been successfully updated. You can now use your new credentials to
              sign in to your E-Shop account.
            </p>
          </div>

          {/* Security Notice Card */}
          <div className="w-full bg-surface-container-low rounded-2xl p-4 flex items-start gap-3.5 mb-3">
            <div className="w-9 h-9 rounded-full bg-surface-container-high shrink-0 flex items-center justify-center text-primary mt-0.5">
              <span className="material-symbols-outlined material-symbols-filled text-[20px]">
                shield
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-on-surface">Account Security Notice</p>
              <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                For your security, you may be automatically signed out of active sessions on your
                other devices.
              </p>
            </div>
          </div>

          {/* Verification Metadata Card */}
          <div className="w-full bg-surface-container-low rounded-2xl p-4 flex items-center justify-between mb-7 gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shadow-sm shrink-0">
                <span className="material-symbols-outlined text-[18px]">verified_user</span>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-on-surface-variant">Update Confirmed</p>
                <p className="text-xs font-semibold text-on-surface truncate">
                  E-Shop Single Sign-On
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 bg-surface-container-high px-3 py-1 rounded-full text-on-surface-variant text-[11px] font-semibold shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span>Secure</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="w-full space-y-3">
            <button
              type="button"
              onClick={handleSignInNow}
              disabled={navigating}
              className="w-full h-12 bg-primary text-on-primary rounded-xl text-sm font-semibold shadow-md flex items-center justify-center gap-2 transition-all active:scale-[0.99] hover:bg-primary-container disabled:opacity-90"
            >
              {navigating ? (
                <span className="inline-block w-5 h-5 border-2 border-on-primary border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In Now</span>
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleGuestContinue}
              className="w-full h-[48px] bg-surface-container-low text-on-surface rounded-xl text-sm font-semibold flex items-center justify-center transition-all hover:bg-surface-container active:scale-[0.99]"
            >
              <span>Continue to Home as Guest</span>
            </button>

            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={handleSupport}
                className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors text-xs font-semibold"
              >
                <span className="material-symbols-outlined text-[16px]">contact_support</span>
                <span>Need help? Contact E-Shop Support</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
