import React from 'react';
import { X, CheckCircle2, FileText, User, CreditCard, Phone, Calendar, ShieldCheck, Printer } from 'lucide-react';
import { DriverReport } from '../types';
import { StatusBadge } from './StatusBadge';

interface DriverDetailModalProps {
  driver: DriverReport | null;
  onClose: () => void;
}

export const DriverDetailModal: React.FC<DriverDetailModalProps> = ({ driver, onClose }) => {
  if (!driver) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
      <div 
        className="w-full max-w-lg rounded-2xl border bg-white p-6 shadow-2xl transition-all"
        style={{ borderColor: "#D8D3C7" }}
      >
        <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: "#EAE6DB" }}>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ background: "#1C2230" }}>
              <FileText size={18} style={{ color: "#E8A33D" }} />
            </div>
            <div>
              <h3 className="font-display text-base font-semibold" style={{ color: "#1C2230" }}>
                Surat Pernyataan Driver
              </h3>
              <p className="text-xs" style={{ color: "#8A8270" }}>ID Registrasi #DRV-{driver.id.toString().padStart(4, '0')}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-black/5"
            style={{ color: "#6B6558" }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div className="flex items-center justify-between rounded-xl p-3" style={{ background: "#F7F5F0" }}>
            <span className="text-xs font-medium" style={{ color: "#6B6558" }}>Status Dokumen</span>
            <StatusBadge status={driver.status} />
          </div>

          <div className="grid gap-3 text-sm sm:grid-cols-2">
            <div className="rounded-lg border p-3" style={{ borderColor: "#EAE6DB" }}>
              <span className="flex items-center gap-1.5 text-xs font-medium" style={{ color: "#8A8270" }}>
                <User size={13} /> Nama Lengkap (KTP)
              </span>
              <p className="mt-1 font-semibold text-stone-900">{driver.name}</p>
            </div>

            <div className="rounded-lg border p-3" style={{ borderColor: "#EAE6DB" }}>
              <span className="flex items-center gap-1.5 text-xs font-medium" style={{ color: "#8A8270" }}>
                <FileText size={13} /> Nomor NIK (KTP)
              </span>
              <p className="mt-1 font-mono font-semibold text-stone-900">
                {driver.nik || "Belum diisi"}
              </p>
            </div>

            <div className="rounded-lg border p-3" style={{ borderColor: "#EAE6DB" }}>
              <span className="flex items-center gap-1.5 text-xs font-medium" style={{ color: "#8A8270" }}>
                <CreditCard size={13} /> No. SIM Aktif
              </span>
              <p className="mt-1 font-mono font-semibold text-stone-900">
                {driver.noSim || "Belum diisi"}
              </p>
            </div>

            <div className="rounded-lg border p-3" style={{ borderColor: "#EAE6DB" }}>
              <span className="flex items-center gap-1.5 text-xs font-medium" style={{ color: "#8A8270" }}>
                <Phone size={13} /> No. HP Aktif
              </span>
              <p className="mt-1 font-mono font-semibold text-stone-900">
                {driver.telp || "Belum diisi"}
              </p>
            </div>

            <div className="rounded-lg border p-3" style={{ borderColor: "#EAE6DB" }}>
              <span className="flex items-center gap-1.5 text-xs font-medium" style={{ color: "#8A8270" }}>
                <Calendar size={13} /> Tanggal Lahir
              </span>
              <p className="mt-1 font-mono font-semibold text-stone-900">
                {driver.tglLahir || "Belum diisi"}
              </p>
            </div>

            <div className="rounded-lg border p-3 sm:col-span-2" style={{ borderColor: "#EAE6DB" }}>
              <span className="flex items-center gap-1.5 text-xs font-medium" style={{ color: "#8A8270" }}>
                Alamat Lengkap
              </span>
              <p className="mt-1 font-medium text-stone-800 leading-relaxed text-xs">
                {driver.alamat || "Belum diisi"}
              </p>
            </div>

            <div className="rounded-lg border p-3" style={{ borderColor: "#EAE6DB" }}>
              <span className="flex items-center gap-1.5 text-xs font-medium" style={{ color: "#8A8270" }}>
                <ShieldCheck size={13} /> Tipe Driver
              </span>
              <p className="mt-1 font-semibold text-amber-900 bg-amber-50 inline-block px-2 py-0.5 rounded border border-amber-200 text-xs">
                {driver.type}
              </p>
            </div>

            <div className="rounded-lg border p-3 sm:col-span-2" style={{ borderColor: "#EAE6DB" }}>
              <span className="flex items-center gap-1.5 text-xs font-medium" style={{ color: "#8A8270" }}>
                Cabang Penempatan
              </span>
              <p className="mt-1 font-semibold text-stone-900">
                {driver.cabang || "Belum diisi"}
              </p>
            </div>

            <div className="rounded-lg border p-3 sm:col-span-2" style={{ borderColor: "#EAE6DB" }}>
              <span className="flex items-center gap-1.5 text-xs font-medium" style={{ color: "#8A8270" }}>
                <Calendar size={13} /> Supervisor / Tanggal Pengesahan
              </span>
              <p className="mt-1 font-medium text-stone-900">
                {driver.oplead} — {driver.signedAt || driver.joined}
              </p>
            </div>
          </div>

          <div className="rounded-xl border p-4" style={{ borderColor: "#EAE6DB", background: "#FBFAF6" }}>
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#8A8270", fontFamily: "var(--font-mono)" }}>
              Pernyataan Yang Disetujui
            </p>
            <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "#3F3B33" }}>
              "Saya menyatakan telah membaca seluruh materi onboarding operasional dan bersedia mematuhi seluruh SOP keselamatan, kode etik berkendara, serta aturan tanggap darurat perusahaan sebagai bagian dari penilaian kinerja saya."
            </p>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider" style={{ color: "#8A8270", fontFamily: "var(--font-mono)" }}>
              Tanda Tangan Digital
            </span>
            {driver.signatureDataUrl ? (
              <div className="mt-2 rounded-xl border bg-white p-3 text-center" style={{ borderColor: "#D8D3C7" }}>
                <img src={driver.signatureDataUrl} alt="Tanda Tangan Driver" className="mx-auto max-h-24 object-contain" />
              </div>
            ) : (
              <div className="mt-2 flex h-24 items-center justify-center rounded-xl border border-dashed text-xs text-stone-400" style={{ borderColor: "#D8D3C7" }}>
                {driver.status === "Selesai" ? "Tanda tangan digital telah diverifikasi oleh sistem" : "Belum ditandatangani"}
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2 border-t pt-4" style={{ borderColor: "#EAE6DB" }}>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold"
            style={{ borderColor: "#D8D3C7", color: "#1C2230" }}
          >
            <Printer size={13} /> Cetak Bukti
          </button>
          <button
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-xs font-semibold text-white"
            style={{ background: "#1C2230" }}
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
