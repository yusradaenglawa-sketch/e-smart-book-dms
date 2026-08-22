import React from 'react';
import { BookOpen, MapPin, Send, ShieldCheck, LogOut, UserCheck, Lock } from 'lucide-react';
import { AuthSession, UserRole } from '../types';

interface NavbarProps {
  currentRole: UserRole;
  onSelectRole: (role: UserRole) => void;
  authSession: AuthSession | null;
  onLogout: () => void;
}

const ROLES = [
  { id: 'DRIVER' as UserRole, label: 'Driver Baru', icon: MapPin, sub: 'Baca materi & tanda tangan' },
  { id: 'OPERATION_LEAD' as UserRole, label: 'Operation Lead', icon: Send, sub: 'Bagikan link & pantau' },
  { id: 'ADMIN_HEAD_OFFICE' as UserRole, label: 'Admin Head Office', icon: ShieldCheck, sub: 'Kelola materi & report' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onSelectRole,
  authSession,
  onLogout,
}) => {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      {/* Brand Logo & Title */}
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl shadow-xs" style={{ background: '#1C2230' }}>
          <BookOpen size={20} style={{ color: '#E8A33D' }} />
        </div>
        <div>
          <h1 className="font-display text-xl font-bold leading-none tracking-tight" style={{ color: '#1C2230' }}>
            e-Smart Book DMS
          </h1>
          <p className="mt-1 text-xs font-medium" style={{ color: '#8A8270' }}>
            Onboarding &amp; Surat Pernyataan Driver Baru
          </p>
        </div>
      </div>

      {/* Role Navigation & Active User Badge */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Role Tab Switcher: Driver Baru, Operation Lead, Admin Head Office */}
        <div className="flex rounded-xl border p-1 shadow-2xs bg-white" style={{ borderColor: '#D8D3C7' }}>
          {ROLES.map((r) => {
            const Icon = r.icon;
            const active = currentRole === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => onSelectRole(r.id)}
                className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
                style={active ? { background: '#1C2230', color: '#fff' } : { color: '#6B6558' }}
                title={r.sub}
              >
                <Icon size={14} />
                <span>{r.label}</span>
              </button>
            );
          })}
        </div>

        {/* Authenticated User Info & Logout Button */}
        {authSession && (
          <div className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 py-1.5 shadow-2xs text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-stone-800">
              <UserCheck size={14} className="text-emerald-600" />
              <span className="max-w-[140px] truncate">{authSession.user.displayName}</span>
            </div>
            <button
              type="button"
              onClick={onLogout}
              className="ml-1 inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2 py-0.5 text-[11px] font-bold text-rose-700 hover:bg-rose-100 transition"
              title="Keluar dari Sesi Login"
            >
              <LogOut size={12} /> Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

