import { useMemo } from 'react';
import type { AuthUser } from '../auth';

type NavItem = {
  label: string;
  href: string;
};

type HeaderProps = {
  user: AuthUser | null;
  onSignOut: () => void;
  navItems?: NavItem[];
};

const defaultNavItems: NavItem[] = [
  { label: 'Loan Calculator', href: '#' },
  { label: 'Budgets', href: '#' },
  { label: 'Investments', href: '#' },
];

const UserAvatar = ({ user }: { user: AuthUser | null }) => {
  const initials = useMemo(() => {
    if (!user?.name) return 'U';
    return user.name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }, [user?.name]);

  if (user?.pictureUrl) {
    return (
      <img
        src={user.pictureUrl}
        alt={user.name ?? 'User'}
        className="h-9 w-9 rounded-full object-cover border border-slate-200"
      />
    );
  }

  return (
    <div className="h-9 w-9 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-sm font-semibold">
      {initials}
    </div>
  );
};

const Header = ({ user, onSignOut, navItems = defaultNavItems }: HeaderProps) => {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
            FW
          </div>
          <div>
            <h1 className="text-xl font-semibold text-slate-800">Finance Wizard</h1>
            <p className="text-sm text-slate-500">Your private finance workspace</p>
          </div>
        </div>
        <nav className="flex flex-wrap gap-2 text-sm">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 transition"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3 justify-between md:justify-end">
          <div className="text-right">
            <div className="text-sm font-medium text-slate-700">
              {user?.name ?? 'Signed in'}
            </div>
            <div className="text-xs text-slate-500">{user?.email}</div>
          </div>
          <UserAvatar user={user} />
          <button
            type="button"
            onClick={onSignOut}
            className="text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            Sign Out
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
