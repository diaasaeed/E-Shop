import { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { useAuthFlow } from '../../context/AuthFlowContext';

const INITIAL_USERS = [
  {
    id: 1,
    name: 'Mohammed Al-Otaibi',
    email: 'm.otaibi@eshop.sa',
    role: 'Super Admin',
    perms: 'Full Access',
    active: true,
  },
  {
    id: 2,
    name: 'Sara Al-Harbi',
    email: 'sara.h@eshop.sa',
    role: 'Store Manager',
    perms: 'Reports, Orders, Catalog',
    active: true,
  },
  {
    id: 3,
    name: 'Khalid Al-Dosari',
    email: 'khalid.d@eshop.sa',
    role: 'Order Operator',
    perms: 'Orders Only',
    active: true,
  },
];

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function AdminUsersPage() {
  const { showToast } = useAuthFlow();

  const [users, setUsers] = useState(INITIAL_USERS);
  const [fullName, setFullName] = useState('');
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Store Manager');
  const [perms, setPerms] = useState({
    reports: true,
    orders: true,
    catalog: true,
    admin: false,
  });

  useEffect(() => {
    document.title = 'Admin: Create User & Permissions — E-Shop';
  }, []);

  const handleRoleChange = (nextRole) => {
    setRole(nextRole);
    setPerms({
      reports: nextRole !== 'Order Operator',
      orders: true,
      catalog: nextRole === 'Super Admin' || nextRole === 'Store Manager',
      admin: nextRole === 'Super Admin',
    });
  };

  const handleCreateUser = (e) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = loginId.trim();
    if (!trimmedName || !trimmedEmail) {
      showToast('Please enter full name and login ID', 'error');
      return;
    }

    const pList = [];
    if (perms.reports) pList.push('Reports');
    if (perms.orders) pList.push('Orders');
    if (perms.catalog) pList.push('Catalog');
    if (perms.admin) pList.push('Admin');

    setUsers((prev) => [
      {
        id: Date.now(),
        name: trimmedName,
        email: trimmedEmail,
        role,
        perms: pList.join(', ') || 'Read Only',
        active: true,
      },
      ...prev,
    ]);

    setFullName('');
    setLoginId('');
    setPassword('');
    showToast(`User "${trimmedName}" created with ${role} access`, 'check_circle');
  };

  const handleToggleUser = (id) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, active: !u.active } : u))
    );
    showToast('User access updated', 'check_circle');
  };

  return (
    <AdminLayout
      active="users"
      title="Create User & Access Permissions"
      subtitle="Grant login access and assign roles for dashboard & store operations"
    >
      <main className="flex-1 p-4 sm:p-8 pb-24 max-w-6xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Create User Form */}
          <section
            aria-label="Create New User"
            className="lg:col-span-5 p-6 rounded-2xl bg-surface border border-border shadow-sm"
          >
            <form onSubmit={handleCreateUser} className="space-y-4">
              <h2 className="text-base font-bold text-on-surface">New User Account</h2>

              <div>
                <label
                  htmlFor="user-name"
                  className="block text-xs font-bold text-on-surface mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="user-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Omar Al-Mansour"
                  className="w-full h-11 px-3.5 rounded-xl bg-surface-dim border border-border text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                />
              </div>

              <div>
                <label
                  htmlFor="user-email"
                  className="block text-xs font-bold text-on-surface mb-1.5"
                >
                  Email or Phone (Login ID)
                </label>
                <input
                  id="user-email"
                  type="text"
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  placeholder="e.g., omar@eshop.sa"
                  className="w-full h-11 px-3.5 rounded-xl bg-surface-dim border border-border text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                />
              </div>

              <div>
                <label
                  htmlFor="user-pass"
                  className="block text-xs font-bold text-on-surface mb-1.5"
                >
                  Temporary Password
                </label>
                <input
                  id="user-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="w-full h-11 px-3.5 rounded-xl bg-surface-dim border border-border text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                />
              </div>

              <div>
                <label
                  htmlFor="user-role"
                  className="block text-xs font-bold text-on-surface mb-1.5"
                >
                  Access Role
                </label>
                <select
                  id="user-role"
                  value={role}
                  onChange={(e) => handleRoleChange(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-surface-dim border border-border text-sm font-semibold text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-secondary"
                >
                  <option value="Store Manager">Store Manager</option>
                  <option value="Super Admin">Super Admin</option>
                  <option value="Order Operator">Order Operator</option>
                  <option value="Support Agent">Support Agent</option>
                </select>
              </div>

              {/* Permissions */}
              <div className="space-y-2 pt-1">
                <span className="block text-xs font-bold text-on-surface">
                  Dashboard Permissions
                </span>
                <div className="space-y-2">
                  <label className="flex items-center justify-between p-3 rounded-xl bg-surface-dim border border-border cursor-pointer">
                    <span className="text-xs font-semibold text-on-surface">
                      View Sales Reports
                    </span>
                    <input
                      id="perm-reports"
                      type="checkbox"
                      checked={perms.reports}
                      onChange={(e) =>
                        setPerms((prev) => ({ ...prev, reports: e.target.checked }))
                      }
                      className="w-4 h-4 rounded text-secondary focus-visible:ring-2 focus-visible:ring-primary"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-surface-dim border border-border cursor-pointer">
                    <span className="text-xs font-semibold text-on-surface">
                      Manage Orders &amp; Status
                    </span>
                    <input
                      id="perm-orders"
                      type="checkbox"
                      checked={perms.orders}
                      onChange={(e) =>
                        setPerms((prev) => ({ ...prev, orders: e.target.checked }))
                      }
                      className="w-4 h-4 rounded text-secondary focus-visible:ring-2 focus-visible:ring-primary"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-surface-dim border border-border cursor-pointer">
                    <span className="text-xs font-semibold text-on-surface">
                      Add Categories &amp; Products
                    </span>
                    <input
                      id="perm-catalog"
                      type="checkbox"
                      checked={perms.catalog}
                      onChange={(e) =>
                        setPerms((prev) => ({ ...prev, catalog: e.target.checked }))
                      }
                      className="w-4 h-4 rounded text-secondary focus-visible:ring-2 focus-visible:ring-primary"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-surface-dim border border-border cursor-pointer">
                    <span className="text-xs font-semibold text-on-surface">
                      Control App Settings &amp; Users
                    </span>
                    <input
                      id="perm-admin"
                      type="checkbox"
                      checked={perms.admin}
                      onChange={(e) =>
                        setPerms((prev) => ({ ...prev, admin: e.target.checked }))
                      }
                      className="w-4 h-4 rounded text-secondary focus-visible:ring-2 focus-visible:ring-primary"
                    />
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-secondary text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:opacity-95"
              >
                <span className="material-symbols-rounded text-[18px]">person_add</span>
                <span>Create User &amp; Grant Access</span>
              </button>
            </form>
          </section>

          {/* Right: Authorized Users List */}
          <section
            aria-label="Authorized Users"
            className="lg:col-span-7 p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-base font-bold text-on-surface">
                Authorized Dashboard Users
              </h2>
              <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant text-xs font-bold tabular-nums">
                {users.length} users
              </span>
            </div>

            <div className="divide-y divide-border-subtle">
              {users.map((u) => (
                <div
                  key={u.id}
                  className="py-4 flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-secondary text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                      {getInitials(u.name)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-on-surface truncate">{u.name}</p>
                      <p className="text-xs text-on-surface-variant mt-0.5 truncate">
                        {u.email} · {u.perms}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="px-2.5 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-bold">
                      {u.role}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleUser(u.id)}
                      className={`px-2.5 py-1 rounded-full text-xs font-bold transition-colors ${
                        u.active
                          ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                          : 'bg-red-50 text-red-700 hover:bg-red-100'
                      }`}
                    >
                      {u.active ? 'Active' : 'Suspended'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </AdminLayout>
  );
}
