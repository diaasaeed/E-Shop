import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { useAuthFlow } from '../context/AuthFlowContext';

export default function OtpVerificationPage() {
  const navigate = useNavigate();
  const { otpContext, signInUser, showToast } = useAuthFlow();

  const [digits, setDigits] = useState(['5', '8', '2', '']);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isVerifying, setIsVerifying] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    document.title = 'E-Shop — OTP Verification';
    inputRefs.current[3]?.focus();
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleDigitChange = (idx, rawValue) => {
    const cleaned = rawValue.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[idx] = cleaned;
    setDigits(next);
    if (cleaned && idx < 3) {
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4);
    if (!pasted) return;
    const next = ['', '', '', ''];
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i];
    }
    setDigits(next);
    inputRefs.current[Math.min(pasted.length, 3)]?.focus();
  };

  const handleResend = (channelLabel) => {
    setTimeLeft(45);
    showToast(
      channelLabel
        ? `New 4-digit code sent via ${channelLabel}`
        : `New 4-digit code resent to ${otpContext.contact}`,
      'send'
    );
  };

  const handleVerify = (e) => {
    e.preventDefault();
    const code = digits.join('');
    if (code.length < 4) {
      showToast('Please enter all 4 digits of the verification code', 'warning');
      const firstEmpty = digits.findIndex((d) => !d);
      if (firstEmpty !== -1) inputRefs.current[firstEmpty]?.focus();
      return;
    }

    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      if (otpContext.flow === 'signup') {
        signInUser(
          otpContext.pendingUser || { name: 'New Member', contact: otpContext.contact }
        );
        showToast('Account verified! Welcome to E-Shop', 'verified');
        navigate('/home');
      } else {
        showToast('Code verified! Set your new password', 'verified');
        navigate('/create-password');
      }
    }, 700);
  };

  const isEmail = otpContext.method === 'email';

  return (
    <div className="bg-surface text-on-surface font-sans antialiased min-h-screen flex flex-col">
      <Header
        logoTo="/login"
        rightContent={
          <button
            type="button"
            onClick={() =>
              navigate(otpContext.flow === 'signup' ? '/signup' : '/forgot-password')
            }
            className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span>Back</span>
          </button>
        }
      />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-8 py-8 sm:py-12">
        <div className="w-full max-w-lg bg-surface-container-lowest rounded-3xl p-6 sm:p-9 shadow-[0_8px_32px_rgba(15,23,42,0.06)] border border-outline-variant/25 flex flex-col items-center animate-fade-in">
          {/* Security Shield Icon */}
          <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-surface-container-high shadow-sm mb-4">
            <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping opacity-75" />
            <span className="material-symbols-outlined material-symbols-filled text-primary text-[32px]">
              verified_user
            </span>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center shadow-md">
              <span className="material-symbols-outlined text-[14px]">lock</span>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-primary text-[11px] font-semibold tracking-wide mb-4">
            <span className="material-symbols-outlined text-[14px]">security</span>
            <span>100% Encrypted &amp; Instant</span>
          </div>

          {/* Heading & Contact Info */}
          <div className="text-center mb-7">
            <h1 className="text-2xl font-bold tracking-tight text-on-surface mb-2">
              {isEmail ? 'Verify Email Address' : 'Verify Mobile Number'}
            </h1>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              We sent a 4-digit code to{' '}
              <span className="font-semibold text-on-surface whitespace-nowrap">
                {otpContext.contact}
              </span>
              .
            </p>
          </div>

          <form onSubmit={handleVerify} className="w-full flex flex-col items-center">
            {/* Interactive 4-Digit OTP Inputs */}
            <div
              onPaste={handlePaste}
              className="flex items-center justify-center gap-3 sm:gap-3.5 w-full max-w-[340px] mb-5"
            >
              {digits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => (inputRefs.current[idx] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  placeholder="•"
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  aria-label={`Digit ${idx + 1}`}
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl text-center text-2xl font-bold text-on-surface border-b-2 border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 transition-all ${
                    digit ? 'bg-surface-container-low' : 'bg-primary/5'
                  }`}
                />
              ))}
            </div>

            {/* Resend Countdown */}
            <div className="flex items-center justify-center gap-1.5 mb-7 text-xs text-on-surface-variant">
              <span className="material-symbols-outlined text-[16px] text-outline">schedule</span>
              {timeLeft > 0 ? (
                <>
                  <span>Resend code in</span>
                  <span className="font-semibold text-primary">
                    00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
                  </span>
                </>
              ) : (
                <>
                  <span>Did not receive code?</span>
                  <button
                    type="button"
                    onClick={() => handleResend()}
                    className="text-primary font-semibold hover:underline ml-1"
                  >
                    Resend now
                  </button>
                </>
              )}
            </div>

            {/* Primary CTA */}
            <button
              type="submit"
              disabled={isVerifying}
              className="w-full h-12 rounded-xl bg-primary hover:bg-primary-container text-on-primary text-sm font-semibold flex items-center justify-center gap-2 shadow-md shadow-primary/20 active:scale-[0.99] transition-all mb-6 disabled:opacity-80"
            >
              {isVerifying ? (
                <span className="inline-block w-5 h-5 rounded-full animate-spin border-2 border-solid border-on-primary border-t-transparent" />
              ) : (
                <>
                  <span>Verify &amp; Continue</span>
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </>
              )}
            </button>
          </form>

          {/* Secondary Fallback Card */}
          <div className="w-full rounded-2xl bg-surface-container-low p-4 sm:p-5 flex flex-col gap-3.5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center shrink-0 text-primary">
                <span className="material-symbols-outlined text-[22px]">contact_support</span>
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-sm font-semibold text-on-surface">Trouble signing in?</h2>
                <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                  Reset password or receive a temporary security PIN through alternative channels.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleResend('Email')}
                className="h-11 px-3 rounded-xl bg-surface-container-lowest text-on-surface flex items-center justify-center gap-2 shadow-sm hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-secondary text-[18px]">mail</span>
                <span className="text-xs font-semibold">Via Email</span>
              </button>
              <button
                type="button"
                onClick={() => handleResend('WhatsApp')}
                className="h-11 px-3 rounded-xl bg-surface-container-lowest text-on-surface flex items-center justify-center gap-2 shadow-sm hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-tertiary text-[18px]">chat</span>
                <span className="text-xs font-semibold">WhatsApp Code</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
