import { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { useAuthFlow } from '../../context/AuthFlowContext';

const INITIAL_CATEGORIES = [
  { id: 1, name: 'Electronics', icon: 'devices', count: 14, active: true },
  { id: 2, name: 'Clothing & Apparel', icon: 'checkroom', count: 12, active: true },
  { id: 3, name: 'Specialty Coffee', icon: 'coffee', count: 6, active: true },
  { id: 4, name: 'Footwear', icon: 'steps', count: 4, active: true },
  { id: 5, name: 'Kitchen & Espresso', icon: 'coffee_maker', count: 3, active: true },
  { id: 6, name: 'Organic Pantry', icon: 'eco', count: 3, active: false },
];

const ICON_OPTIONS = [
  { value: 'devices', label: 'Electronics (devices)' },
  { value: 'checkroom', label: 'Clothing (checkroom)' },
  { value: 'coffee', label: 'Coffee & Pantry (coffee)' },
  { value: 'steps', label: 'Footwear (steps)' },
  { value: 'chair', label: 'Home & Living (chair)' },
];

export default function AdminCategoriesPage() {
  const { showToast } = useAuthFlow();
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('devices');
  const [desc, setDesc] = useState('');
  const [active, setActive] = useState(true);

  useEffect(() => {
    document.title = 'Admin: Add Category — E-Shop';
  }, []);

  const handleAddCategory = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      showToast('Please enter a category name', 'error');
      return;
    }
    setCategories((prev) => [
      { id: Date.now(), name: trimmedName, icon, desc: desc.trim(), count: 0, active },
      ...prev,
    ]);
    setName('');
    setDesc('');
    showToast(`Category "${trimmedName}" added`, 'check_circle');
  };

  const handleToggleCategory = (id) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
    );
    showToast('Category status updated', 'check_circle');
  };

  const handleDeleteCategory = (id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    showToast('Category removed', 'check_circle');
  };

  return (
    <AdminLayout
      active="categories"
      title="Manage Categories"
      subtitle="Add new store categories and control their visibility"
    >
      <main className="flex-1 p-4 sm:p-8 pb-24 max-w-6xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Add Category Form */}
          <section
            aria-label="Add New Category"
            className="lg:col-span-5 p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-5"
          >
            <h2 className="text-base font-bold text-on-surface">Add New Category</h2>

            <form onSubmit={handleAddCategory} className="space-y-4">
              <div>
                <label
                  htmlFor="cat-name"
                  className="block text-xs font-bold text-on-surface mb-1.5"
                >
                  Category Name
                </label>
                <input
                  id="cat-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Home & Kitchen"
                  className="w-full h-11 px-3.5 rounded-xl bg-surface-dim border border-border text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                />
              </div>

              <div>
                <label
                  htmlFor="cat-icon"
                  className="block text-xs font-bold text-on-surface mb-1.5"
                >
                  Category Icon
                </label>
                <select
                  id="cat-icon"
                  value={icon}
                  onChange={(e) => setIcon(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-surface-dim border border-border text-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                >
                  {ICON_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="cat-desc"
                  className="block text-xs font-bold text-on-surface mb-1.5"
                >
                  Short Description
                </label>
                <textarea
                  id="cat-desc"
                  rows={2}
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Brief summary shown under category name..."
                  className="w-full p-3.5 rounded-xl bg-surface-dim border border-border text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary resize-none"
                />
              </div>

              <label className="flex items-center justify-between p-3.5 rounded-xl bg-surface-dim border border-border cursor-pointer">
                <div>
                  <p className="text-sm font-bold text-on-surface">Visible in App</p>
                  <p className="text-xs text-on-surface-variant">
                    Show this category to customers
                  </p>
                </div>
                <input
                  id="cat-active"
                  type="checkbox"
                  checked={active}
                  onChange={(e) => setActive(e.target.checked)}
                  className="w-5 h-5 rounded text-secondary focus-visible:ring-2 focus-visible:ring-primary"
                />
              </label>

              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-secondary text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:opacity-95 transition-opacity"
              >
                <span className="material-symbols-rounded text-[18px]">add_circle</span>
                <span>Save Category</span>
              </button>
            </form>
          </section>

          {/* Right: Existing Categories List */}
          <section
            aria-label="Existing Categories"
            className="lg:col-span-7 p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-on-surface">All Categories</h2>
              <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant text-xs font-bold tabular-nums">
                {categories.length} {categories.length === 1 ? 'category' : 'categories'}
              </span>
            </div>

            {categories.length === 0 ? (
              <p className="py-8 text-center text-xs font-semibold text-on-surface-variant">
                No categories yet. Add your first category using the form.
              </p>
            ) : (
              <div className="divide-y divide-border-subtle">
                {categories.map((c) => (
                  <div
                    key={c.id}
                    className="py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                        <span className="material-symbols-rounded text-[22px]">
                          {c.icon}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-on-surface truncate">
                          {c.name}
                        </p>
                        <p className="text-xs text-on-surface-variant tabular-nums">
                          {c.count} products linked
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleCategory(c.id)}
                        className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 transition-colors ${
                          c.active
                            ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                            : 'bg-surface-container text-on-surface-variant hover:bg-border/70'
                        }`}
                      >
                        <span className="material-symbols-rounded text-[15px]">
                          {c.active ? 'visibility' : 'visibility_off'}
                        </span>
                        <span>{c.active ? 'Visible' : 'Hidden'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteCategory(c.id)}
                        aria-label={`Delete ${c.name}`}
                        className="w-9 h-9 rounded-lg bg-red-50 text-red-700 flex items-center justify-center hover:bg-red-100 transition-colors"
                      >
                        <span className="material-symbols-rounded text-[18px]">
                          delete
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </AdminLayout>
  );
}
