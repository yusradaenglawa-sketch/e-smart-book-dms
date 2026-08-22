import React, { useState } from 'react';
import { BookOpen, ShieldCheck, Send, Eye, EyeOff, ArrowLeft, Lock, User, AlertCircle } from 'lucide-react';
import { AuthSession } from '../types';
import { login } from '../services/api';

interface LoginPageProps {
  targetRole: 'OPERATION_LEAD' | 'ADMIN_HEAD_OFFICE';
  onLoginSuccess: (session: AuthSession) => void;
  onCancel: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  targetRole,
  onLoginSuccess,
  onCancel,
}) => {
  const isAdmin = targetRole === 'ADMIN_HEAD_OFFICE';
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const roleTitle = isAdmin ? 'Admin Head Office' : 'Operation Lead';
  const RoleIcon = isAdmin ? ShieldCheck : Send;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setErrorMessage('Username dan password wajib diisi.');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const session = await login(username.trim(), password);

      // Verify that the logged-in user matches the requested role
      if (session.user.role !== targetRole) {
        setErrorMessage(
          `Akun Anda adalah ${session.user.role === 'ADMIN_HEAD_OFFICE' ? 'Admin HO' : 'Operation Lead'}, bukan ${roleTitle}. Silakan gunakan portal yang sesuai.`
        );
        setIsLoading(false);
        return;
      }

      onLoginSuccess(session);
    } catch (err: any) {
      setErrorMessage(err.message || 'Gagal login. Periksa koneksi atau kredensial Anda.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-4 text-slate-100 backdrop-blur-md">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 sm:p-8 text-slate-800 shadow-2xl border border-slate-200/20 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header Icon & Title */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-amber-400 shadow-lg mb-3">
            <BookOpen size={28} />
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 mb-2">
            <RoleIcon size={14} className={isAdmin ? 'text-indigo-600' : 'text-emerald-600'} />
            <span>Portal Auth {roleTitle}</span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Akses Masuk e-Smart Book DMS
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Masukkan username dan password resmi Anda untuk melanjutkan
          </p>
        </div>

        {/* Error Alert Box */}
        {errorMessage && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-800 animate-in fade-in">
            <AlertCircle size={16} className="shrink-0 text-rose-600 mt-0.5" />
            <div className="flex-1">{errorMessage}</div>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Username *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <User size={16} />
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="misal: admin1 atau opslead1"
                className="w-full rounded-xl border border-slate-300 bg-slate-50/50 pl-9 pr-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-slate-800 focus:bg-white focus:ring-2 focus:ring-slate-800/10"
                required
                autoFocus
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Password *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Lock size={16} />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password akun"
                className="w-full rounded-xl border border-slate-300 bg-slate-50/50 pl-9 pr-10 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-slate-800 focus:bg-white focus:ring-2 focus:ring-slate-800/10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600"
                title={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="pt-2 space-y-2">
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold text-white transition shadow-md ${
                isAdmin
                  ? 'bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800'
                  : 'bg-slate-900 hover:bg-slate-800 active:bg-slate-950'
              } disabled:opacity-60 disabled:cursor-not-allowed`}
            >
              {isLoading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>Memverifikasi...</span>
                </>
              ) : (
                <span>Masuk Ke Portal {roleTitle}</span>
              )}
            </button>

            <button
              type="button"
              onClick={onCancel}
              className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
            >
              <ArrowLeft size={14} /> Kembali
            </button>
          </div>
        </form>

        {/* Footer info note */}
        <div className="mt-6 border-t border-slate-100 pt-3 text-center text-[11px] text-slate-400">
          <span>Sistem Manajemen Pengemudi • PT Duta Mitra Solusindo (ASSA Rent)</span>
        </div>
      </div>
    </div>
  );
};
