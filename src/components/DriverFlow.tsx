import React, { useState } from 'react';
import { Users, Handshake, HardHat, ChevronRight, ChevronLeft, Flag, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { DriverTypeId, MaterialSlide, DriverFormData, CategoryMaterialsMap } from '../types';
import { DRIVER_TYPES } from '../data/mockData';
import { RouteLine, RouteStep } from './RouteLine';
import { MediaBlock } from './MediaBlock';
import { SignaturePad } from './SignaturePad';

interface DriverFlowProps {
  categoryMaterials: CategoryMaterialsMap;
  showToast: (msg: string) => void;
  onCompleteDriver: (data: DriverFormData, typeId: DriverTypeId) => void;
}

export const DriverFlow: React.FC<DriverFlowProps> = ({ categoryMaterials, showToast, onCompleteDriver }) => {
  const [type, setType] = useState<DriverTypeId>('passenger');
  const [stepIndex, setStepIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<DriverFormData>({
    nama: '',
    nik: '',
    noSim: '',
    telp: '',
    tglLahir: '',
    alamat: '',
    cabang: '',
    setuju: false,
    signatureDataUrl: ''
  });
  const [hasSig, setHasSig] = useState(false);

  const activeTypeInfo = DRIVER_TYPES.find((t) => t.id === type)!;

  const handleTypeSwitch = (newType: DriverTypeId) => {
    setType(newType);
    setStepIndex(0);
  };

  const handleSignatureSave = (dataUrl: string) => {
    setForm((prev) => ({ ...prev, signatureDataUrl: dataUrl }));
    setHasSig(true);
  };

  const handleSubmit = () => {
    if (!form.nama || !form.nik || !form.noSim || !form.telp || !form.tglLahir || !form.alamat || !form.cabang) {
      showToast("Mohon lengkapi seluruh data identitas dalam Surat Pernyataan");
      return;
    }
    if (!form.setuju) {
      showToast("Anda wajib mencentang persetujuan Surat Pernyataan");
      return;
    }
    if (!hasSig) {
      showToast("Mohon bubuhkan tanda tangan digital Anda");
      return;
    }

    setSubmitted(true);
    onCompleteDriver(form, type);
    showToast("Surat Pernyataan berhasil dikirim ke Head Office");
  };

  const materi: MaterialSlide[] = categoryMaterials[type] || [];
  const steps: RouteStep[] = [
    ...materi.map((m) => ({ id: m.id, title: m.title })),
    { id: "ttd", title: "Surat Pernyataan", flag: true }
  ];

  if (submitted) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center py-10 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full shadow-inner" style={{ background: "#E2EEE6" }}>
          <Flag size={32} style={{ color: "#2F6F4E" }} />
        </div>
        <h2 className="mt-5 font-display text-2xl font-semibold" style={{ color: "#1C2230" }}>
          Perjalanan Onboarding Selesai
        </h2>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: "#6B6558" }}>
          Terima kasih <strong>{form.nama}</strong>! Seluruh materi slide telah dipelajari dan surat pernyataan digital Anda telah resmi ditandatangani. Laporan Anda tercatat secara otomatis di sistem Head Office.
        </p>

        <div className="mt-6 w-full rounded-xl border p-4 text-left" style={{ borderColor: "#D8D3C7", background: "#FBFAF6" }}>
          <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#8A8270", fontFamily: "var(--font-mono)" }}>
            Ringkasan Registrasi Driver
          </p>
          <div className="mt-2 grid gap-1 text-xs sm:grid-cols-2" style={{ color: "#3F3B33" }}>
            <p><strong>Nama Lengkap:</strong> {form.nama}</p>
            <p><strong>NIK KTP:</strong> {form.nik}</p>
            <p><strong>No SIM Aktif:</strong> {form.noSim}</p>
            <p><strong>No HP Aktif:</strong> {form.telp}</p>
            <p><strong>Tanggal Lahir:</strong> {form.tglLahir}</p>
            <p><strong>Cabang Penempatan:</strong> {form.cabang}</p>
            <p className="sm:col-span-2"><strong>Alamat Lengkap:</strong> {form.alamat}</p>
            <p><strong>Tipe Driver:</strong> {activeTypeInfo.label}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setStepIndex(0);
            setSubmitted(false);
            setForm({ nama: '', nik: '', noSim: '', telp: '', tglLahir: '', alamat: '', cabang: '', setuju: false, signatureDataUrl: '' });
            setHasSig(false);
          }}
          className="mt-6 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
          style={{ background: "#1C2230" }}
        >
          Ulangi Demo Alur Driver Baru
        </button>
      </div>
    );
  }

  const onFinalStep = stepIndex === materi.length;
  const current = materi[stepIndex];

  return (
    <div className="space-y-4">
      {/* Simulation Banner indicating driver link */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border bg-amber-50/80 p-4 border-amber-200">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-white font-mono font-bold text-xs">
            LINK
          </span>
          <div>
            <p className="text-xs font-bold text-amber-900">
              Materi Dari Link Operation Lead: <span className="underline">{activeTypeInfo.label}</span>
            </p>
            <p className="text-[11px] text-amber-800">
              Driver baru langsung masuk ke materi sesuai link tanpa memilih tipe driver.
            </p>
          </div>
        </div>

        {/* Link Switcher for Demo Purposes */}
        <div className="flex items-center gap-1 bg-white/80 p-1 rounded-xl border border-amber-200 self-start sm:self-auto">
          <span className="text-[10px] font-bold text-stone-500 uppercase px-2">Simulasi Link:</span>
          {DRIVER_TYPES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => handleTypeSwitch(t.id)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                type === t.id
                  ? 'bg-[#1C2230] text-amber-400 shadow-2xs'
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              {t.label.replace('Driver ', '')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-[230px_1fr]">
        <div className="hidden md:block">
          <div className="sticky top-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider" style={{ color: "#8A8270", fontFamily: "var(--font-mono)" }}>
              Rute Slide Materi
            </p>
            <RouteLine
              steps={steps}
              currentIndex={stepIndex}
              onJump={(i) => {
                if (i <= stepIndex) setStepIndex(i);
                else showToast("Selesaikan slide ini dulu sebelum lanjut");
              }}
            />
          </div>
        </div>

      <div className="rounded-2xl border p-6 sm:p-8 shadow-xs" style={{ borderColor: "#D8D3C7", background: "#fff" }}>
        {!onFinalStep && current ? (
          <>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#E8A33D", fontFamily: "var(--font-mono)" }}>
                SLIDE {String(stepIndex + 1).padStart(2, "0")} / {String(materi.length).padStart(2, "0")}
              </span>
              <span className="text-xs font-medium rounded-md px-2 py-0.5" style={{ background: "#EFEBE1", color: "#6B6558" }}>
                Kategori: Driver {type.toUpperCase()}
              </span>
            </div>

            <h2 className="mt-2 font-display text-2xl font-semibold" style={{ color: "#1C2230" }}>
              {current.title}
            </h2>

            <div className="mt-5">
              <MediaBlock type={current.media} label={current.mediaLabel} />
            </div>

            <p className="mt-5 text-sm leading-relaxed" style={{ color: "#3F3B33" }}>
              {current.body}
            </p>

            {/* Bullet Points */}
            {current.bulletPoints && current.bulletPoints.length > 0 && (
              <div className="mt-4 rounded-xl border p-4" style={{ borderColor: "#EAE6DB", background: "#FBFAF6" }}>
                <span className="text-xs font-semibold text-stone-800 block mb-2">Poin Penting SOP:</span>
                <ul className="space-y-1.5 text-xs text-stone-700">
                  {current.bulletPoints.map((bp, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                      <span>{bp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Callout Warning Banner */}
            {current.calloutText && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-900">
                <AlertTriangle size={16} className="mt-0.5 shrink-0 text-amber-600" />
                <span>{current.calloutText}</span>
              </div>
            )}

            <div className="mt-8 flex items-center justify-between border-t pt-5" style={{ borderColor: "#EAE6DB" }}>
              {stepIndex > 0 ? (
                <button
                  type="button"
                  onClick={() => setStepIndex((i) => i - 1)}
                  className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
                  style={{ color: "#6B6558" }}
                >
                  <ChevronLeft size={16} /> Slide Sebelumnya
                </button>
              ) : <div />}

              <button
                type="button"
                onClick={() => setStepIndex((i) => i + 1)}
                className="inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 shadow-sm"
                style={{ background: "#1C2230" }}
              >
                Sudah saya baca, lanjutkan <ChevronRight size={16} />
              </button>
            </div>
          </>
        ) : (
          <>
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#E8A33D", fontFamily: "var(--font-mono)" }}>
              Langkah Akhir — Pengesahan Digital
            </span>
            <h2 className="mt-2 font-display text-2xl font-semibold" style={{ color: "#1C2230" }}>
              Surat Pernyataan Driver Baru
            </h2>
            <p className="mt-1 text-sm" style={{ color: "#6B6558" }}>
              Isi data identitas diri secara akurat. Pernyataan ini menjadi dokumen resmi penilaian kinerja operasional.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {/* 1. Nama Lengkap (KTP) */}
              <label className="block text-sm">
                <span className="mb-1 block font-medium" style={{ color: "#2A2E35" }}>
                  Nama Lengkap <span className="text-stone-500 font-normal">(Sesuai KTP)</span> *
                </span>
                <input
                  type="text"
                  value={form.nama}
                  onChange={(e) => setForm({ ...form, nama: e.target.value })}
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition"
                  style={{ borderColor: "#D8D3C7" }}
                  placeholder="Contoh: Budi Santoso"
                />
              </label>

              {/* 2. Nomor NIK (KTP) */}
              <label className="block text-sm">
                <span className="mb-1 block font-medium" style={{ color: "#2A2E35" }}>
                  Nomor NIK <span className="text-stone-500 font-normal">(KTP)</span> *
                </span>
                <input
                  type="text"
                  maxLength={16}
                  value={form.nik}
                  onChange={(e) => setForm({ ...form, nik: e.target.value })}
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition"
                  style={{ borderColor: "#D8D3C7", fontFamily: "var(--font-mono)" }}
                  placeholder="32710xxxxxxxxxxx"
                />
              </label>

              {/* 3. No SIM Aktif */}
              <label className="block text-sm">
                <span className="mb-1 block font-medium" style={{ color: "#2A2E35" }}>
                  No. SIM Aktif *
                </span>
                <input
                  type="text"
                  value={form.noSim}
                  onChange={(e) => setForm({ ...form, noSim: e.target.value })}
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition"
                  style={{ borderColor: "#D8D3C7", fontFamily: "var(--font-mono)" }}
                  placeholder="Nomor SIM A / B1 / B2"
                />
              </label>

              {/* 4. No HP Aktif */}
              <label className="block text-sm">
                <span className="mb-1 block font-medium" style={{ color: "#2A2E35" }}>
                  No. HP / WhatsApp Aktif *
                </span>
                <input
                  type="text"
                  value={form.telp}
                  onChange={(e) => setForm({ ...form, telp: e.target.value })}
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition"
                  style={{ borderColor: "#D8D3C7", fontFamily: "var(--font-mono)" }}
                  placeholder="08xx-xxxx-xxxx"
                />
              </label>

              {/* 5. Tanggal Lahir */}
              <label className="block text-sm">
                <span className="mb-1 block font-medium" style={{ color: "#2A2E35" }}>
                  Tanggal Lahir * <span className="text-stone-500 text-xs font-normal">(dd/mm/yyyy)</span>
                </span>
                <input
                  type="text"
                  value={form.tglLahir}
                  onChange={(e) => setForm({ ...form, tglLahir: e.target.value })}
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition"
                  style={{ borderColor: "#D8D3C7", fontFamily: "var(--font-mono)" }}
                  placeholder="15/08/1990"
                />
              </label>

              {/* 6. Alamat Lengkap */}
              <label className="block text-sm sm:col-span-2">
                <span className="mb-1 block font-medium" style={{ color: "#2A2E35" }}>
                  Alamat Lengkap *
                </span>
                <textarea
                  rows={2}
                  value={form.alamat}
                  onChange={(e) => setForm({ ...form, alamat: e.target.value })}
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition"
                  style={{ borderColor: "#D8D3C7" }}
                  placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kota/Kabupaten"
                />
              </label>

              {/* 7. Cabang Penempatan */}
              <label className="block text-sm">
                <span className="mb-1 block font-medium" style={{ color: "#2A2E35" }}>
                  Cabang Penempatan *
                </span>
                <input
                  type="text"
                  value={form.cabang}
                  onChange={(e) => setForm({ ...form, cabang: e.target.value })}
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition"
                  style={{ borderColor: "#D8D3C7" }}
                  placeholder="Contoh: Site Balikpapan / Head Office Jakarta"
                />
              </label>

              {/* 8. Tipe Driver (Otomatis dari link) */}
              <label className="block text-sm sm:col-span-2">
                <span className="mb-1 block font-medium" style={{ color: "#2A2E35" }}>
                  Tipe Driver <span className="text-amber-800 font-semibold text-xs">(Otomatis terisi dari link yang diterima)</span>
                </span>
                <div className="flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50/80 px-3.5 py-2.5 text-sm font-bold text-amber-950">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-amber-500 text-white text-xs">✓</span>
                  <span>{activeTypeInfo.label}</span>
                  <span className="ml-auto text-xs font-mono text-amber-800 font-normal">Kategori Armada Resmi</span>
                </div>
              </label>
            </div>

            <div className="mt-5 rounded-xl border p-4" style={{ borderColor: "#EAE6DB", background: "#FBFAF6" }}>
              <label className="flex items-start gap-3 text-sm cursor-pointer select-none" style={{ color: "#3F3B33" }}>
                <input
                  type="checkbox"
                  checked={form.setuju}
                  onChange={(e) => setForm({ ...form, setuju: e.target.checked })}
                  className="mt-1 h-4 w-4 rounded accent-[#1C2230]"
                />
                <span className="leading-relaxed">
                  Saya menyatakan telah membaca seluruh slide materi onboarding operasional dan bersedia mematuhi seluruh SOP keselamatan, kode etik berkendara, serta aturan tanggap darurat perusahaan.
                </span>
              </label>
            </div>

            <div className="mt-5">
              <span className="mb-1.5 block text-sm font-medium" style={{ color: "#2A2E35" }}>
                Tanda Tangan Digital Driver
              </span>
              <SignaturePad onChange={(ink, url) => {
                setHasSig(ink);
                if (url) setForm(f => ({ ...f, signatureDataUrl: url }));
              }} />
            </div>

            <div className="mt-8 flex items-center justify-between border-t pt-5" style={{ borderColor: "#EAE6DB" }}>
              <button
                type="button"
                onClick={() => setStepIndex((i) => i - 1)}
                className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
                style={{ color: "#6B6558" }}
              >
                <ChevronLeft size={16} /> Kembali ke slide materi
              </button>
              <button
                type="button"
                disabled={!form.nama.trim() || !form.nik.trim() || !form.noSim.trim() || !form.telp.trim() || !form.tglLahir.trim() || !form.alamat.trim() || !form.cabang.trim() || !form.setuju || !hasSig}
                onClick={handleSubmit}
                className="rounded-xl px-6 py-2.5 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-40 shadow-sm"
                style={{ background: "#2F6F4E" }}
              >
                Kirim & Selesai
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  </div>
);
};

