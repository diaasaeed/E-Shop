import { useState, useRef, useEffect } from 'react';

export const COUNTRY_CODES = [
  { flag: '🇸🇦', code: '+966', name: 'Saudi Arabia' },
  { flag: '🇪🇬', code: '+20', name: 'Egypt' },
  { flag: '🇦🇪', code: '+971', name: 'UAE' },
  { flag: '🇰🇼', code: '+965', name: 'Kuwait' },
  { flag: '🇺🇸', code: '+1', name: 'United States' },
  { flag: '🇬🇧', code: '+44', name: 'United Kingdom' },
];

export default function CountryCodeSelect({
  value,
  onChange,
  variant = 'attached', // 'attached' | 'standalone' | 'compact'
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const selected = COUNTRY_CODES.find((c) => c.code === value) || COUNTRY_CODES[0];

  useEffect(() => {
    function handleOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const buttonClasses =
    variant === 'attached'
      ? 'h-full px-3 sm:px-3.5 flex items-center gap-1.5 bg-surface-container-high/60 rounded-l-xl text-on-surface hover:bg-surface-container-high transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0'
      : variant === 'compact'
      ? 'h-full pl-3.5 pr-1 flex items-center gap-1 text-on-surface text-xs font-semibold select-none cursor-pointer hover:text-primary transition-colors shrink-0'
      : 'h-12 px-3 bg-surface-container-low text-on-surface text-xs font-semibold rounded-xl flex items-center gap-1.5 shrink-0 hover:bg-surface-container transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary';

  return (
    <div ref={ref} className="relative h-full flex items-center shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Select Country Code"
        aria-expanded={open}
        className={buttonClasses}
      >
        {variant !== 'compact' && (
          <span className="text-base leading-none select-none">{selected.flag}</span>
        )}
        <span className="text-xs font-semibold text-on-surface">{selected.code}</span>
        <span className="material-symbols-outlined text-[16px] text-on-surface-variant">
          expand_more
        </span>
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-1.5 w-48 bg-surface-container-lowest rounded-xl shadow-lg border border-outline-variant/30 py-1.5 z-50 animate-fade-in">
          {COUNTRY_CODES.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => {
                onChange(c.code);
                setOpen(false);
              }}
              className={`w-full px-3.5 py-2 text-left text-xs flex items-center justify-between hover:bg-surface-container-low transition-colors ${
                c.code === selected.code
                  ? 'text-primary font-semibold bg-primary-fixed/30'
                  : 'text-on-surface'
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="text-base">{c.flag}</span>
                <span>{c.name}</span>
              </span>
              <span className="text-on-surface-variant font-medium">{c.code}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
