import { Link } from 'react-router-dom';

export default function Header({ rightContent, logoTo = '/login' }) {
  return (
    <header className="w-full border-b border-outline-variant/30 bg-surface/80 backdrop-blur-xl sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Link to={logoTo} className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-primary-fixed flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
          </div>
          <span className="text-lg font-bold tracking-tight text-on-surface">E-Shop</span>
        </Link>
        {rightContent}
      </div>
    </header>
  );
}
