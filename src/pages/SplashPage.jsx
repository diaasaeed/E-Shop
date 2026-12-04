import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SplashPage() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'E-Shop — Splash';
    const timer = setTimeout(() => {
      navigate('/login', { replace: true });
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div
      onClick={() => navigate('/login', { replace: true })}
      className="bg-surface text-on-surface font-sans antialiased min-h-screen flex flex-col cursor-pointer"
    >
      <main className="flex-1 flex flex-col items-center justify-center relative w-full min-h-screen overflow-hidden select-none px-6 sm:px-8 py-16">
        {/* Subtle Soft Radiant Glows */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[360px] sm:w-[520px] h-[360px] sm:h-[520px] bg-primary-fixed/35 rounded-full blur-3xl pointer-events-none opacity-70" />
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[320px] sm:w-[460px] h-[320px] sm:h-[460px] bg-secondary-fixed/40 rounded-full blur-3xl pointer-events-none opacity-60" />

        {/* Centered Brand Identity */}
        <div className="relative z-10 flex flex-col items-center text-center max-w-md animate-fade-in">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-surface-container flex items-center justify-center shadow-lg ring-1 ring-black/[0.04] text-primary transition-transform duration-500 hover:scale-105">
            <span className="material-symbols-outlined text-5xl">shopping_bag</span>
          </div>

          <h1 className="mt-7 sm:mt-8 text-4xl sm:text-5xl font-bold tracking-tight text-on-surface font-display">
            E-Shop
          </h1>

          {/* Subtle progress indicator */}
          <div className="mt-8 w-32 h-1 rounded-full bg-surface-container-high overflow-hidden">
            <div className="h-full bg-primary rounded-full animate-pulse w-2/3" />
          </div>
          <p className="mt-3 text-xs text-outline">Tap anywhere to continue</p>
        </div>
      </main>
    </div>
  );
}
