import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ShopLayout from '../components/ShopLayout';

const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
];

export default function SettingsSupportPage() {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    document.title = 'E-Shop — Settings & Support';
  }, []);

  return (
    <ShopLayout active="profile">
      <main className="max-w-3xl mx-auto px-4 sm:px-8 py-10 space-y-6">
        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-on-surface-variant mb-3">
            <Link to="/profile" className="hover:text-secondary">My Profile</Link>
            <span className="material-symbols-rounded text-[16px]">chevron_right</span>
            <span className="text-on-surface font-semibold">Settings, Legal &amp; Support</span>
          </nav>
          <h1 className="text-3xl font-extrabold tracking-tight text-on-surface">Settings, Legal &amp; Support</h1>
        </div>

        <section className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="material-symbols-rounded text-[22px] text-secondary">translate</span>
            <div>
              <h2 className="text-base font-bold text-on-surface">Language</h2>
              <p className="text-xs text-on-surface-variant">Switch between English and Arabic</p>
            </div>
          </div>
          <div className="inline-flex p-1 rounded-xl bg-surface-container border border-border">
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                className={`h-8 px-4 rounded-lg text-xs ${lang === l.code ? 'bg-secondary text-white font-bold' : 'text-on-surface-variant font-semibold'}`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </section>

        <section className="bg-surface border border-border rounded-2xl p-6 shadow-sm space-y-4">
          <div>
            <h2 className="text-base font-bold text-on-surface">Terms of Use</h2>
            <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">By using E-Shop, you agree to provide accurate delivery information and comply with our 14-day return policy on eligible items.</p>
          </div>
          <hr className="border-border-subtle" />
          <div>
            <h2 className="text-base font-bold text-on-surface">Privacy Policy</h2>
            <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">Your personal data, phone number, and addresses are encrypted and used solely to fulfill orders and provide customer support.</p>
          </div>
        </section>

        <section className="bg-surface border border-border rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-on-surface">Customer Support</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a href="https://wa.me/966800123456" target="_blank" rel="noopener noreferrer" className="h-11 rounded-xl bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2">
              <span className="material-symbols-rounded text-[18px]">chat</span><span>WhatsApp</span>
            </a>
            <a href="tel:+966800123456" className="h-11 rounded-xl bg-secondary text-white text-sm font-semibold flex items-center justify-center gap-2">
              <span className="material-symbols-rounded text-[18px]">call</span><span>Direct Call</span>
            </a>
          </div>
        </section>
      </main>
    </ShopLayout>
  );
}
