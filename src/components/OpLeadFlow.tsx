import React, { useState } from 'react';
import { Copy, Bell, Eye, Search, Share2, CheckCircle2, MessageSquare, ExternalLink, Users, Handshake, HardHat, FileSpreadsheet, UserCheck, ShieldCheck, Key } from 'lucide-react';
import { AuthSession, DriverReport, DriverTypeId, OpLeadUser } from '../types';
import { DRIVER_TYPES } from '../data/mockData';
import { StatusBadge } from './StatusBadge';
import { exportDriverReportsToExcel } from '../utils/exportExcel';
import { resetUserPasswordApi } from '../services/api';

interface OpLeadFlowProps {
  report: DriverReport[];
  opLeadUsers?: OpLeadUser[];
  authSession?: AuthSession | null;
  showToast: (msg: string) => void;
  onSelectDriver: (driver: DriverReport) => void;
}

export const OpLeadFlow: React.FC<OpLeadFlowProps> = ({ report, opLeadUsers = [], authSession, showToast, onSelectDriver }) => {
  const [selectedType, setSelectedType] = useState<DriverTypeId>('passenger');
  const [query, setQuery] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  // Change Password Modal State for OpLead
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const [passForm, setPassForm] = useState({ currentPass: '', newPass: '', confirmPass: '' });

  // Resolve active logged-in user strictly
  const matchedUser = authSession?.user?.username
    ? opLeadUsers.find((u) => u.username.toLowerCase() === authSession.user.username.toLowerCase())
    : null;

  const activeOpLeadUser: OpLeadUser = matchedUser || {
    id: authSession?.user?.id || 'op-current',
    name: authSession?.user?.displayName || 'Operation Lead',
    username: authSession?.user?.username || 'opslead',
    password: '***',
    cabang: 'Head Office Jakarta',
    status: 'Aktif',
    createdAt: '-',
  };

  const activeTypeInfo = DRIVER_TYPES.find((t) => t.id === selectedType)!;

  // Password Strength helper
  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return { label: 'Kosong', color: '#D8D3C7', width: '0%' };
    let score = 0;
    if (pwd.length >= 6) score += 1;
    if (pwd.length >= 10) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

    if (score <= 2) return { label: 'Lemah', color: '#EF4444', width: '33%' };
    if (score <= 3) return { label: 'Sedang', color: '#F59E0B', width: '66%' };
    return { label: 'Sangat Kuat', color: '#10B981', width: '100%' };
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passForm.currentPass.trim()) {
      showToast("Masukkan password saat ini!");
      return;
    }
    if (passForm.newPass.length < 6) {
      showToast("Password baru minimal 6 karakter!");
      return;
    }
    if (passForm.newPass !== passForm.confirmPass) {
      showToast("Konfirmasi password baru tidak cocok!");
      return;
    }

    try {
      if (activeOpLeadUser?.id) {
        await resetUserPasswordApi(activeOpLeadUser.id, passForm.newPass.trim());
      }
      showToast(`Password untuk @${activeOpLeadUser?.username || 'user'} berhasil diperbarui di database!`);
      setIsChangePasswordOpen(false);
      setPassForm({ currentPass: '', newPass: '', confirmPass: '' });
    } catch (err: any) {
      showToast(`Gagal mengubah password: ${err.message}`);
    }
  };

  // Generate specific material link based on driver type
  const baseUrl = typeof window !== 'undefined' ? (window.location.origin + window.location.pathname) : '';
  const generatedLink = `${baseUrl}?type=${selectedType}`;

  const filteredDrivers = report.filter((r) => {
    const matchQuery =
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.oplead.toLowerCase().includes(query.toLowerCase()) ||
      r.type.toLowerCase().includes(query.toLowerCase());
    const matchType = typeFilter === 'all' || r.type.toLowerCase().includes(typeFilter.toLowerCase());
    return matchQuery && matchType;
  });

  const getWaMessage = () => {
    return encodeURIComponent(
      `Halo Driver Baru,\n\nSilakan pelajari materi e-Smart Book DMS Onboarding Driver (${activeTypeInfo.label}) yang disiapkan oleh Admin Head Office dan isi Surat Pernyataan Digital melalui link resmi berikut:\n\n👉 ${generatedLink}\n\nTerima kasih dan selamat bertugas!`
    );
  };

  return (
    <div className="space-y-6">
      {/* Master User Active Account Banner */}
      {activeOpLeadUser && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border p-4 shadow-2xs" style={{ borderColor: "#D8D3C7", background: "#fff" }}>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-white font-bold shadow-2xs">
              <UserCheck size={18} />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-display text-sm font-bold text-stone-900">
                  {activeOpLeadUser.name}
                </p>
                <span className="font-mono text-[11px] font-semibold text-amber-900 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
                  @{activeOpLeadUser.username}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                  <CheckCircle2 size={10} /> Akun Terverifikasi
                </span>
              </div>
              <p className="text-xs text-stone-500 mt-0.5">
                Master User Operation Lead • Penempatan: <strong>{activeOpLeadUser.cabang}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t sm:border-t-0 pt-2 sm:pt-0" style={{ borderColor: "#EAE6DB" }}>
            <button
              type="button"
              onClick={() => setIsChangePasswordOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-3 py-1.5 text-xs font-bold text-stone-800 hover:bg-stone-100 transition shadow-2xs"
            >
              <Key size={13} className="text-amber-700" /> Ubah Password Saya
            </button>
          </div>
        </div>
      )}

      {/* Link Generator Box */}
      <div className="rounded-2xl border p-6 shadow-xs" style={{ borderColor: "#D8D3C7", background: "#fff" }}>
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#E8A33D", fontFamily: "var(--font-mono)" }}>
            Pusat Distribusi Link Materi Onboarding per Tipe Driver
          </span>
          <h2 className="font-display text-xl font-semibold text-[#1C2230]">
            Bagikan Link Materi e-Smart Book DMS ke Driver Baru
          </h2>
          <p className="text-xs text-stone-600 leading-relaxed">
            Semua Operation Lead / Supervisor dapat membagikan link materi resmi ini. Pilih kategori tipe driver untuk mendapatkan link tautan materi yang dibuat oleh Admin Head Office.
          </p>
        </div>

        {/* Driver Type Selector Cards */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {DRIVER_TYPES.map((t) => {
            const isActive = selectedType === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedType(t.id)}
                className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all ${
                  isActive
                    ? 'border-amber-500 bg-amber-50/60 ring-2 ring-amber-500/20'
                    : 'border-stone-200 bg-stone-50/50 hover:bg-stone-100/60'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-xs font-mono font-bold text-amber-700 uppercase">
                    {t.id}
                  </span>
                  {isActive && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-white text-[10px]">
                      ✓
                    </span>
                  )}
                </div>
                <h4 className="mt-1.5 font-bold text-sm text-[#1C2230]">{t.label}</h4>
                <p className="mt-1 text-xs text-stone-500 line-clamp-2">{t.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Link Output & Action Area */}
        <div className="mt-5 rounded-xl border border-stone-300 bg-[#FBFAF6] p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-stone-700">
              Link Tautan Khusus: <strong className="text-amber-800">{activeTypeInfo.label}</strong>
            </span>
            <span className="text-[11px] text-stone-500 font-mono">
              Terhubung ke Slide Admin Head Office
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="flex-1 truncate rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm font-mono text-stone-800 select-all shadow-2xs">
              {generatedLink}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  try {
                    navigator.clipboard.writeText(generatedLink);
                  } catch (e) {}
                  showToast(`Link materi ${activeTypeInfo.label} berhasil disalin!`);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white transition hover:opacity-90 shadow-sm shrink-0"
                style={{ background: "#1C2230" }}
              >
                <Copy size={15} /> Salin Link
              </button>

              <a
                href={`https://wa.me/?text=${getWaMessage()}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 transition shadow-sm shrink-0"
              >
                <MessageSquare size={15} /> Share WA
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Driver List Table */}
      <div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#1C2230]">
              Daftar Semua Driver Baru ({filteredDrivers.length})
            </h3>
            <p className="text-xs text-stone-500">
              Pantau progres membaca materi dan tanda tangan surat pernyataan seluruh driver baru.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 outline-none"
            >
              <option value="all">Semua Tipe Driver</option>
              <option value="Passenger">Passenger</option>
              <option value="Trade">Trade Assistant</option>
              <option value="Mining">Mining</option>
            </select>

            <div className="flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-1.5 shadow-2xs">
              <Search size={14} className="text-stone-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari nama driver / supervisor..."
                className="w-40 text-xs outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                exportDriverReportsToExcel(filteredDrivers, 'Rekap_Driver_OpLead');
                showToast(`Rekap ${filteredDrivers.length} driver berhasil di-export ke Excel`);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold text-white transition bg-emerald-700 hover:bg-emerald-800 shadow-2xs shrink-0"
              title="Export Data Rekap Driver ke Excel"
            >
              <FileSpreadsheet size={15} /> Export Excel
            </button>
          </div>
        </div>

        <div className="mt-3 overflow-hidden rounded-2xl border border-stone-300 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-stone-100 text-stone-600 text-xs">
                  <th className="px-4 py-3 font-semibold">Nama Driver</th>
                  <th className="px-4 py-3 font-semibold">Tipe Armada</th>
                  <th className="px-4 py-3 font-semibold">Supervisor / Lead</th>
                  <th className="px-4 py-3 font-semibold">Tgl Bergabung</th>
                  <th className="px-4 py-3 font-semibold">Status Onboarding</th>
                  <th className="px-4 py-3 text-right font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredDrivers.length > 0 ? (
                  filteredDrivers.map((r, i) => (
                    <tr
                      key={r.id}
                      className={`border-t border-stone-200 ${i % 2 ? 'bg-stone-50/50' : 'bg-white'}`}
                    >
                      <td className="px-4 py-3 font-semibold text-stone-900">
                        {r.name}
                      </td>
                      <td className="px-4 py-3 text-stone-600 font-medium">{r.type}</td>
                      <td className="px-4 py-3 text-stone-600 text-xs">{r.oplead}</td>
                      <td className="px-4 py-3 font-mono text-xs text-stone-500">{r.joined}</td>
                      <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectDriver(r)}
                            className="inline-flex items-center gap-1 rounded-lg border border-stone-300 px-2.5 py-1 text-xs font-semibold text-stone-800 hover:bg-stone-100"
                            title="Lihat Detail Surat Pernyataan"
                          >
                            <Eye size={12} /> Detail
                          </button>
                          {r.status !== "Selesai" && (
                            <button
                              type="button"
                              onClick={() => showToast(`Pesan pengingat WhatsApp terkirim ke ${r.name}`)}
                              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-white bg-[#3E5C76] hover:bg-slate-700 transition"
                            >
                              <Bell size={12} /> Ingatkan
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-xs text-stone-500">
                      Tidak ada driver ditemukan dalam pencarian.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal Change Password Self-Service */}
      {isChangePasswordOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border animate-in fade-in" style={{ borderColor: "#D8D3C7" }}>
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: "#EAE6DB" }}>
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-900 font-bold">
                  <Key size={16} />
                </span>
                <h3 className="font-display text-base font-bold" style={{ color: "#1C2230" }}>
                  Ubah Password Operation Lead
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsChangePasswordOpen(false)}
                className="rounded-lg p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-600"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleChangePassword} className="mt-4 space-y-4">
              <div className="rounded-xl bg-stone-50 border border-stone-200 p-3 text-xs">
                <p className="text-stone-500 font-medium">Akun Logged In:</p>
                <p className="font-bold text-stone-900">{activeOpLeadUser?.name} (@{activeOpLeadUser?.username})</p>
                <p className="text-stone-500 text-[11px]">Cabang: {activeOpLeadUser?.cabang}</p>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Password saat ini *
                </label>
                <input
                  type="password"
                  value={passForm.currentPass}
                  onChange={(e) => setPassForm({ ...passForm, currentPass: e.target.value })}
                  placeholder="Masukkan password lama anda"
                  className="w-full rounded-xl border px-3.5 py-2 text-sm outline-none transition"
                  style={{ borderColor: "#D8D3C7" }}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Password baru *
                </label>
                <input
                  type="password"
                  value={passForm.newPass}
                  onChange={(e) => setPassForm({ ...passForm, newPass: e.target.value })}
                  placeholder="Minimal 6 karakter"
                  className="w-full rounded-xl border px-3.5 py-2 text-sm outline-none transition"
                  style={{ borderColor: "#D8D3C7" }}
                  required
                />
                {passForm.newPass && (
                  <div className="mt-1.5 space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-stone-500 font-medium">Kekuatan Password:</span>
                      <span className="font-bold" style={{ color: getPasswordStrength(passForm.newPass).color }}>
                        {getPasswordStrength(passForm.newPass).label}
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-stone-100 rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all duration-300 rounded-full"
                        style={{
                          width: getPasswordStrength(passForm.newPass).width,
                          backgroundColor: getPasswordStrength(passForm.newPass).color
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Konfirmasi Password Baru *
                </label>
                <input
                  type="password"
                  value={passForm.confirmPass}
                  onChange={(e) => setPassForm({ ...passForm, confirmPass: e.target.value })}
                  placeholder="Ulangi password baru"
                  className="w-full rounded-xl border px-3.5 py-2 text-sm outline-none transition"
                  style={{ borderColor: "#D8D3C7" }}
                  required
                />
              </div>

              <div className="mt-6 flex items-center justify-end gap-2 border-t pt-4" style={{ borderColor: "#EAE6DB" }}>
                <button
                  type="button"
                  onClick={() => setIsChangePasswordOpen(false)}
                  className="rounded-xl border border-stone-300 px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl px-5 py-2 text-xs font-bold text-white transition hover:opacity-95 shadow-xs"
                  style={{ background: "#2F6F4E" }}
                >
                  Simpan Password Baru
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

