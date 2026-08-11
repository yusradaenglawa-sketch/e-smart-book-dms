import React, { useState } from 'react';
import { LayoutDashboard, BookOpen, Search, Plus, Pencil, Trash2, Eye, Video, Image as ImageIcon, Filter, ChevronUp, ChevronDown, Sparkles, AlertTriangle, Layers, PlayCircle, Smartphone, FileSpreadsheet, UserPlus, Key, Users, CheckCircle2, XCircle, Copy, MessageSquare, EyeOff, UserCheck, ShieldAlert } from 'lucide-react';
import { DriverReport, DriverTypeId, MaterialSlide, CategoryMaterialsMap, OpLeadUser } from '../types';
import { DRIVER_TYPES, INITIAL_CATEGORY_MATERIALS } from '../data/mockData';
import { StatusBadge } from './StatusBadge';
import { DriverPreviewModal } from './DriverPreviewModal';
import { exportDriverReportsToExcel } from '../utils/exportExcel';

interface AdminFlowProps {
  report: DriverReport[];
  categoryMaterials: CategoryMaterialsMap;
  setCategoryMaterials: React.Dispatch<React.SetStateAction<CategoryMaterialsMap>>;
  opLeadUsers: OpLeadUser[];
  setOpLeadUsers: React.Dispatch<React.SetStateAction<OpLeadUser[]>>;
  showToast: (msg: string) => void;
  onSelectDriver: (driver: DriverReport) => void;
}

export const AdminFlow: React.FC<AdminFlowProps> = ({
  report,
  categoryMaterials,
  setCategoryMaterials,
  opLeadUsers,
  setOpLeadUsers,
  showToast,
  onSelectDriver
}) => {
  const [tab, setTab] = useState<'report' | 'materi' | 'users'>('report');
  const [activeCategory, setActiveCategory] = useState<DriverTypeId>('passenger');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Slide Editing State
  const [editingSlideId, setEditingSlideId] = useState<string | null>(null);
  const [slideDraft, setSlideDraft] = useState<Partial<MaterialSlide>>({});

  // Filtering state for reports
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Master User OpLead Management State
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<OpLeadUser | null>(null);
  const [showPasswordMap, setShowPasswordMap] = useState<Record<string, boolean>>({});

  const [userForm, setUserForm] = useState<{
    name: string;
    username: string;
    password: string;
    cabang: string;
    status: 'Aktif' | 'Nonaktif';
  }>({
    name: '',
    username: '',
    password: '',
    cabang: '',
    status: 'Aktif'
  });

  const activeCategoryInfo = DRIVER_TYPES.find((t) => t.id === activeCategory)!;
  const currentSlides = categoryMaterials[activeCategory] || [];

  const counts = {
    total: report.length,
    selesai: report.filter((r) => r.status === "Selesai").length,
    proses: report.filter((r) => r.status === "Sedang Membaca" || r.status === "Menunggu TTD").length,
    belum: report.filter((r) => r.status === "Belum Mulai").length,
  };

  const filteredReports = report.filter((r) => {
    const matchName = r.name.toLowerCase().includes(query.toLowerCase()) || r.oplead.toLowerCase().includes(query.toLowerCase());
    const matchStatus = statusFilter === 'all' || r.status === statusFilter;
    return matchName && matchStatus;
  });

  const filteredOpLeadUsers = opLeadUsers.filter((u) => {
    return (
      u.name.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
      u.username.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
      u.cabang.toLowerCase().includes(userSearchQuery.toLowerCase())
    );
  });

  // OpLead User Handlers
  const handleOpenCreateUser = () => {
    setEditingUser(null);
    const randomSuffix = Math.floor(100 + Math.random() * 900);
    setUserForm({
      name: '',
      username: '',
      password: `OpLead#2026!${randomSuffix}`,
      cabang: 'Head Office Jakarta',
      status: 'Aktif'
    });
    setIsUserModalOpen(true);
  };

  const handleOpenEditUser = (u: OpLeadUser) => {
    setEditingUser(u);
    setUserForm({
      name: u.name,
      username: u.username,
      password: u.password || '',
      cabang: u.cabang,
      status: u.status
    });
    setIsUserModalOpen(true);
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userForm.name.trim() || !userForm.username.trim() || !userForm.password.trim()) {
      showToast("Mohon lengkapi Nama, Username, dan Password!");
      return;
    }

    const cleanedUsername = userForm.username.trim().toLowerCase().replace(/\s+/g, '.');

    if (editingUser) {
      setOpLeadUsers((prev) =>
        prev.map((u) =>
          u.id === editingUser.id
            ? {
                ...u,
                name: userForm.name.trim(),
                username: cleanedUsername,
                password: userForm.password.trim(),
                cabang: userForm.cabang.trim() || 'Cabang Umum',
                status: userForm.status
              }
            : u
        )
      );
      showToast(`Master User ${userForm.name} berhasil diperbarui!`);
    } else {
      const newUser: OpLeadUser = {
        id: `op-${Date.now()}`,
        name: userForm.name.trim(),
        username: cleanedUsername,
        password: userForm.password.trim(),
        cabang: userForm.cabang.trim() || 'Cabang Umum',
        status: userForm.status,
        createdAt: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
      };
      setOpLeadUsers((prev) => [newUser, ...prev]);
      showToast(`Master User OpLead baru "${newUser.name}" (Username: ${newUser.username}) berhasil dibuat!`);
    }

    setIsUserModalOpen(false);
  };

  const handleDeleteUser = (id: string, name: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus akun Operation Lead "${name}"?`)) {
      setOpLeadUsers((prev) => prev.filter((u) => u.id !== id));
      showToast(`Akun OpLead ${name} berhasil dihapus`);
    }
  };

  const handleToggleUserStatus = (id: string) => {
    setOpLeadUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          const nextStatus = u.status === 'Aktif' ? 'Nonaktif' : 'Aktif';
          showToast(`Status user ${u.name} diubah menjadi ${nextStatus}`);
          return { ...u, status: nextStatus };
        }
        return u;
      })
    );
  };

  const togglePasswordVisibility = (id: string) => {
    setShowPasswordMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyCredentials = (u: OpLeadUser) => {
    const appUrl = window.location.href;
    const text = `AKSES E-SMART BOOK OPERATION LEAD\nURL Aplikasi: ${appUrl}\nNama: ${u.name}\nUsername: ${u.username}\nPassword: ${u.password}\nCabang: ${u.cabang}`;
    try {
      navigator.clipboard.writeText(text);
    } catch (e) {}
    showToast(`Akun login & Link e-Smart Book ${u.name} berhasil disalin!`);
  };

  const handleShareWaCredentials = (u: OpLeadUser) => {
    const appUrl = window.location.href;
    const message = encodeURIComponent(
      `Halo Bapak/Ibu ${u.name},\n\nBerikut adalah Akun Login Akses Resmi e-Smart Book (Master User Operation Lead):\n\n🌐 Link Aplikasi: ${appUrl}\n👤 Username: ${u.username}\n🔑 Password: ${u.password}\n🏢 Cabang/Area: ${u.cabang}\n\nSilakan gunakan akun ini untuk masuk ke dashboard e-Smart Book, membagikan link materi onboarding ke driver baru, dan memantau status persetujuan.\n\nTerima kasih!`
    );
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  const startEditSlide = (slide: MaterialSlide) => {
    setEditingSlideId(slide.id);
    setSlideDraft({ ...slide });
  };

  const saveSlide = () => {
    if (!editingSlideId) return;
    setCategoryMaterials((prev) => ({
      ...prev,
      [activeCategory]: prev[activeCategory].map((s) =>
        s.id === editingSlideId ? ({ ...s, ...slideDraft } as MaterialSlide) : s
      ),
    }));
    setEditingSlideId(null);
    showToast("Slide materi PowerPoint berhasil disimpan");
  };

  const deleteSlide = (id: string) => {
    setCategoryMaterials((prev) => ({
      ...prev,
      [activeCategory]: prev[activeCategory]
        .filter((s) => s.id !== id)
        .map((s, idx) => ({ ...s, slideNumber: idx + 1 })),
    }));
    showToast("Slide materi berhasil dihapus");
  };

  const moveSlide = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= currentSlides.length) return;

    const updated = [...currentSlides];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;

    // re-number
    const renumbered = updated.map((s, i) => ({ ...s, slideNumber: i + 1 }));

    setCategoryMaterials((prev) => ({
      ...prev,
      [activeCategory]: renumbered,
    }));
    showToast("Urutan slide berhasil diperbarui");
  };

  const addSlide = () => {
    const newSlideNum = currentSlides.length + 1;
    const newSlide: MaterialSlide = {
      id: `${activeCategory}-${Date.now()}`,
      slideNumber: newSlideNum,
      title: `Slide #${newSlideNum}: SOP Operasional Baru`,
      body: "Tuliskan penjelasan materi lengkap untuk slide PowerPoint ini di sini...",
      bulletPoints: [
        "Poin penting SOP pertama untuk dipatuhi driver",
        "Poin penting SOP kedua"
      ],
      media: "image",
      mediaLabel: "Ilustrasi Panduan Operasional",
      calloutText: "PENTING: Pastikan driver memahami aturan ini sebelum bertugas.",
      layout: "standard"
    };

    setCategoryMaterials((prev) => ({
      ...prev,
      [activeCategory]: [...prev[activeCategory], newSlide],
    }));

    startEditSlide(newSlide);
    showToast(`Slide #${newSlideNum} berhasil ditambahkan`);
  };

  return (
    <div className="space-y-6">
      {/* Top Main Tabs */}
      <div className="flex gap-2 border-b" style={{ borderColor: "#D8D3C7" }}>
        {[
          { id: "report", label: "Rekap Report Driver", icon: LayoutDashboard },
          { id: "materi", label: "Kelola Materi Onboarding (3 Kategori)", icon: BookOpen },
          { id: "users", label: "Master User OpLead", icon: Users },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as 'report' | 'materi' | 'users')}
              className="flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-all"
              style={{
                borderColor: active ? "#E8A33D" : "transparent",
                color: active ? "#1C2230" : "#8A8270",
              }}
            >
              <Icon size={16} /> {t.label}
            </button>
          );
        })}
      </div>

      {tab === "report" ? (
        <div className="space-y-6">
          <div className="grid gap-3 sm:grid-cols-4">
            {[
              { label: "Total Driver Baru", value: counts.total, color: "#1C2230", sub: "Semua pendaftaran" },
              { label: "Selesai (TTD Valid)", value: counts.selesai, color: "#2F6F4E", sub: "Siap beroperasi" },
              { label: "Dalam Proses", value: counts.proses, color: "#3E5C76", sub: "Membaca / TTD" },
              { label: "Belum Mulai", value: counts.belum, color: "#8A5B14", sub: "Menunggu akses" },
            ].map((c) => (
              <div key={c.label} className="rounded-2xl border p-4 shadow-xs" style={{ borderColor: "#D8D3C7", background: "#fff" }}>
                <p className="font-display text-3xl font-bold" style={{ color: c.color }}>{c.value}</p>
                <p className="mt-1 font-semibold text-xs" style={{ color: "#1C2230" }}>{c.label}</p>
                <p className="text-[11px]" style={{ color: "#8A8270" }}>{c.sub}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border bg-white p-5 shadow-xs" style={{ borderColor: "#D8D3C7" }}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-lg font-semibold" style={{ color: "#1C2230" }}>
                  Rekapitulasi Onboarding Head Office
                </h3>
                <p className="text-xs" style={{ color: "#8A8270" }}>
                  Pantau seluruh pengajuan surat pernyataan driver dari semua wilayah kerja
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1.5 rounded-xl border px-3 py-1.5" style={{ borderColor: "#D8D3C7", background: "#FBFAF6" }}>
                  <Filter size={13} style={{ color: "#8A8270" }} />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="text-xs outline-none bg-transparent"
                  >
                    <option value="all">Semua Status</option>
                    <option value="Selesai">Selesai</option>
                    <option value="Sedang Membaca">Sedang Membaca</option>
                    <option value="Menunggu TTD">Menunggu TTD</option>
                    <option value="Belum Mulai">Belum Mulai</option>
                  </select>
                </div>

                <div className="flex items-center gap-1.5 rounded-xl border px-3 py-1.5" style={{ borderColor: "#D8D3C7", background: "#FBFAF6" }}>
                  <Search size={14} style={{ color: "#8A8270" }} />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Cari driver / Lead..."
                    className="w-36 text-xs outline-none bg-transparent"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    exportDriverReportsToExcel(filteredReports);
                    showToast(`Rekap ${filteredReports.length} driver berhasil di-export ke Excel`);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-800 shadow-2xs"
                  style={{ background: "#2F6F4E" }}
                  title="Export Data Rekap Report Driver ke Excel"
                >
                  <FileSpreadsheet size={15} /> Export Excel
                </button>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border" style={{ borderColor: "#EAE6DB" }}>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr style={{ background: "#F0EDE4" }}>
                      <th className="px-4 py-3 font-medium" style={{ color: "#6B6558" }}>Nama Driver</th>
                      <th className="px-4 py-3 font-medium" style={{ color: "#6B6558" }}>Tipe Armada</th>
                      <th className="px-4 py-3 font-medium" style={{ color: "#6B6558" }}>Operation Lead</th>
                      <th className="px-4 py-3 font-medium" style={{ color: "#6B6558" }}>Tanggal Join</th>
                      <th className="px-4 py-3 font-medium" style={{ color: "#6B6558" }}>Status</th>
                      <th className="px-4 py-3 text-right font-medium" style={{ color: "#6B6558" }}>Dokumen</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredReports.length > 0 ? (
                      filteredReports.map((r, i) => (
                        <tr key={r.id} style={{ borderTop: "1px solid #EAE6DB", background: i % 2 ? "#FDFCFA" : "#fff" }}>
                          <td className="px-4 py-3 font-semibold" style={{ color: "#2A2E35" }}>
                            {r.name}
                          </td>
                          <td className="px-4 py-3" style={{ color: "#6B6558" }}>{r.type}</td>
                          <td className="px-4 py-3" style={{ color: "#6B6558" }}>{r.oplead}</td>
                          <td className="px-4 py-3 font-mono text-xs" style={{ color: "#6B6558" }}>{r.joined}</td>
                          <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                          <td className="px-4 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => onSelectDriver(r)}
                              className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold hover:bg-stone-50"
                              style={{ borderColor: "#D8D3C7", color: "#1C2230" }}
                            >
                              <Eye size={12} /> Detail TTD
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="px-4 py-8 text-center text-xs text-stone-500">
                          Tidak ada data driver yang sesuai filter.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Kelola Materi Onboarding (3 Categories Slide Deck) */
        <div className="space-y-6">
          {/* Category Tabs Selector */}
          <div className="rounded-2xl border bg-white p-4 shadow-xs" style={{ borderColor: "#D8D3C7" }}>
            <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#8A8270", fontFamily: "var(--font-mono)" }}>
              Pilih Kategori Driver Kategori Admin Head Office
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              {DRIVER_TYPES.map((t) => {
                const active = activeCategory === t.id;
                const slideCount = (categoryMaterials[t.id] || []).length;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setActiveCategory(t.id);
                      setEditingSlideId(null);
                    }}
                    className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
                      active ? 'ring-2 ring-amber-500 bg-amber-50/50 border-amber-300' : 'hover:bg-stone-50 border-stone-200'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-bold text-sm text-[#1C2230]">{t.label}</span>
                      <span className="rounded-full bg-amber-100 text-amber-900 px-2 py-0.5 text-[10px] font-mono font-bold">
                        {slideCount} Slide
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-stone-500 line-clamp-1">{t.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sub-Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border bg-[#1C2230] text-white p-5 shadow-sm">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-amber-400 text-[#1C2230] text-[10px] font-mono font-bold px-2 py-0.5 uppercase">
                  PowerPoint Slide Deck
                </span>
                <h3 className="font-display text-lg font-bold">
                  Materi {activeCategoryInfo.label}
                </h3>
              </div>
              <p className="text-xs text-stone-300 mt-1">
                Edit slide presentasi, teks, gambar, video, dan poin penting untuk kategori ini.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPreviewOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E8A33D] px-4 py-2.5 text-xs font-bold text-[#1C2230] hover:bg-amber-400 transition shadow-sm"
              >
                <Smartphone size={15} /> Review Tampilan Driver Baru
              </button>

              <button
                type="button"
                onClick={addSlide}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-600 bg-stone-800 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-stone-700 transition"
              >
                <Plus size={15} /> Tambah Slide
              </button>
            </div>
          </div>

          {/* Slide List */}
          <div className="space-y-4">
            {currentSlides.map((slide, index) => {
              const isEditing = editingSlideId === slide.id;

              return (
                <div
                  key={slide.id}
                  className="rounded-2xl border bg-white p-5 shadow-xs transition"
                  style={{ borderColor: isEditing ? "#E8A33D" : "#D8D3C7" }}
                >
                  {isEditing ? (
                    /* Slide Editor Form */
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border-b pb-2">
                        <span className="text-xs font-bold font-mono text-amber-700 uppercase">
                          Editor PowerPoint Slide #{slide.slideNumber}
                        </span>
                        <span className="text-xs text-stone-400">Kategori: {activeCategoryInfo.label}</span>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold text-stone-600 mb-1">
                            Judul Slide Presentasi
                          </label>
                          <input
                            type="text"
                            value={slideDraft.title || ''}
                            onChange={(e) => setSlideDraft({ ...slideDraft, title: e.target.value })}
                            className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm font-semibold outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-stone-600 mb-1">
                            Jenis Media Slide
                          </label>
                          <select
                            value={slideDraft.media || 'image'}
                            onChange={(e) => setSlideDraft({ ...slideDraft, media: e.target.value as 'image' | 'video' })}
                            className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm outline-none"
                          >
                            <option value="image">Gambar / Grafik Ilustrasi</option>
                            <option value="video">Video Peragaan / Simulasi</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-stone-600 mb-1">
                          Keterangan / Judul Media (Image or Video)
                        </label>
                        <input
                          type="text"
                          value={slideDraft.mediaLabel || ''}
                          onChange={(e) => setSlideDraft({ ...slideDraft, mediaLabel: e.target.value })}
                          className="w-full rounded-xl border border-stone-300 px-3 py-2 text-xs outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-stone-600 mb-1">
                          Isi Paragraf Penjelasan Slide
                        </label>
                        <textarea
                          value={slideDraft.body || ''}
                          onChange={(e) => setSlideDraft({ ...slideDraft, body: e.target.value })}
                          rows={3}
                          className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-stone-600 mb-1">
                          Poin-Poin Penting SOP (Pisahkan tiap poin dengan baris baru)
                        </label>
                        <textarea
                          value={(slideDraft.bulletPoints || []).join('\n')}
                          onChange={(e) =>
                            setSlideDraft({
                              ...slideDraft,
                              bulletPoints: e.target.value.split('\n').filter((line) => line.trim().length > 0)
                            })
                          }
                          rows={3}
                          placeholder="Poin 1&#10;Poin 2&#10;Poin 3"
                          className="w-full rounded-xl border border-stone-300 px-3 py-2 text-xs font-mono outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-stone-600 mb-1">
                          Teks Kotak Peringatan / Imbauan Khusus (Callout Box)
                        </label>
                        <input
                          type="text"
                          value={slideDraft.calloutText || ''}
                          onChange={(e) => setSlideDraft({ ...slideDraft, calloutText: e.target.value })}
                          className="w-full rounded-xl border border-amber-300 bg-amber-50/50 px-3 py-2 text-xs text-amber-900 outline-none"
                          placeholder="Penting: SOP Wajib..."
                        />
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-2 border-t">
                        <button
                          type="button"
                          onClick={() => setEditingSlideId(null)}
                          className="rounded-lg px-3 py-1.5 text-xs font-semibold text-stone-600 hover:bg-stone-100"
                        >
                          Batal
                        </button>
                        <button
                          type="button"
                          onClick={saveSlide}
                          className="rounded-lg px-4 py-1.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800"
                        >
                          Simpan Slide PowerPoint
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Slide Display View */
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div className="flex gap-3">
                        <div className="flex flex-col items-center gap-1">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-stone-900 text-amber-400 font-mono font-bold text-xs">
                            #{slide.slideNumber}
                          </span>

                          {/* Order buttons */}
                          <div className="flex flex-col gap-0.5">
                            <button
                              type="button"
                              disabled={index === 0}
                              onClick={() => moveSlide(index, 'up')}
                              className="p-1 text-stone-400 hover:text-stone-800 disabled:opacity-20"
                              title="Pindah Ke Atas"
                            >
                              <ChevronUp size={14} />
                            </button>
                            <button
                              type="button"
                              disabled={index === currentSlides.length - 1}
                              onClick={() => moveSlide(index, 'down')}
                              className="p-1 text-stone-400 hover:text-stone-800 disabled:opacity-20"
                              title="Pindah Ke Bawah"
                            >
                              <ChevronDown size={14} />
                            </button>
                          </div>
                        </div>

                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-base text-[#1C2230]">
                              {slide.title}
                            </h4>
                            <span className="inline-flex items-center gap-1 rounded-md bg-stone-100 px-2 py-0.5 text-[10px] font-mono text-stone-600">
                              {slide.media === 'video' ? <Video size={11} /> : <ImageIcon size={11} />}
                              {slide.mediaLabel}
                            </span>
                          </div>

                          <p className="text-xs text-stone-700 leading-relaxed">
                            {slide.body}
                          </p>

                          {/* Bullet points display */}
                          {slide.bulletPoints && slide.bulletPoints.length > 0 && (
                            <ul className="list-disc list-inside text-xs text-stone-600 space-y-0.5 bg-stone-50 p-2.5 rounded-lg border border-stone-200">
                              {slide.bulletPoints.map((bp, bpIdx) => (
                                <li key={bpIdx}>{bp}</li>
                              ))}
                            </ul>
                          )}

                          {/* Callout box display */}
                          {slide.calloutText && (
                            <div className="flex items-center gap-2 text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-2">
                              <AlertTriangle size={13} className="text-amber-600 shrink-0" />
                              <span>{slide.calloutText}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-2 shrink-0 self-end md:self-start">
                        <button
                          type="button"
                          onClick={() => startEditSlide(slide)}
                          className="inline-flex items-center gap-1 rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                        >
                          <Pencil size={13} /> Edit Slide
                        </button>
                        {currentSlides.length > 1 && (
                          <button
                            type="button"
                            onClick={() => deleteSlide(slide.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                            title="Hapus Slide"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Master User OpLead Tab View */}
      {tab === "users" && (
        <div className="space-y-6">
          {/* Top Banner & Stat Cards */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border p-5 shadow-xs" style={{ borderColor: "#D8D3C7", background: "#fff" }}>
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-900 font-bold">
                  <Key size={18} />
                </span>
                <h2 className="font-display text-lg font-bold" style={{ color: "#1C2230" }}>
                  Master User Operation Lead
                </h2>
              </div>
              <p className="mt-1 text-xs" style={{ color: "#8A8270" }}>
                Kelola hak akses, username, dan password untuk Operation Lead / Supervisor cabang agar dapat mengakses e-Smart Book.
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenCreateUser}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white transition hover:opacity-95 shadow-xs shrink-0"
              style={{ background: "#1C2230" }}
            >
              <UserPlus size={16} /> + Buat User OpLead Baru
            </button>
          </div>

          {/* User Stat Summary */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border p-4 shadow-2xs" style={{ borderColor: "#D8D3C7", background: "#fff" }}>
              <p className="font-display text-2xl font-bold" style={{ color: "#1C2230" }}>
                {opLeadUsers.length}
              </p>
              <p className="mt-1 text-xs font-semibold" style={{ color: "#1C2230" }}>Total Akun OpLead</p>
              <p className="text-[11px]" style={{ color: "#8A8270" }}>Terdaftar di Master User</p>
            </div>
            <div className="rounded-2xl border p-4 shadow-2xs" style={{ borderColor: "#D8D3C7", background: "#fff" }}>
              <p className="font-display text-2xl font-bold" style={{ color: "#2F6F4E" }}>
                {opLeadUsers.filter((u) => u.status === 'Aktif').length}
              </p>
              <p className="mt-1 text-xs font-semibold" style={{ color: "#1C2230" }}>Status Akses Aktif</p>
              <p className="text-[11px]" style={{ color: "#8A8270" }}>Siap login &amp; bagikan link</p>
            </div>
            <div className="rounded-2xl border p-4 shadow-2xs" style={{ borderColor: "#D8D3C7", background: "#fff" }}>
              <p className="font-display text-2xl font-bold" style={{ color: "#3E5C76" }}>
                {Array.from(new Set(opLeadUsers.map((u) => u.cabang))).length}
              </p>
              <p className="mt-1 text-xs font-semibold" style={{ color: "#1C2230" }}>Cabang / Site Tercover</p>
              <p className="text-[11px]" style={{ color: "#8A8270" }}>Penempatan supervisor</p>
            </div>
          </div>

          {/* Search & User List Table */}
          <div className="rounded-2xl border p-5 shadow-xs" style={{ borderColor: "#D8D3C7", background: "#fff" }}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pb-4 border-b" style={{ borderColor: "#EAE6DB" }}>
              <h3 className="font-display text-base font-bold" style={{ color: "#1C2230" }}>
                Daftar Akun Operation Lead ({filteredOpLeadUsers.length})
              </h3>

              <div className="flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs shadow-2xs" style={{ borderColor: "#D8D3C7", background: "#FAF8F5" }}>
                <Search size={14} style={{ color: "#8A8270" }} />
                <input
                  type="text"
                  placeholder="Cari nama, username, cabang..."
                  value={userSearchQuery}
                  onChange={(e) => setUserSearchQuery(e.target.value)}
                  className="w-52 text-xs outline-none bg-transparent"
                />
              </div>
            </div>

            {filteredOpLeadUsers.length === 0 ? (
              <div className="py-12 text-center text-stone-500">
                <Users size={36} className="mx-auto text-stone-300 mb-2" />
                <p className="text-sm font-semibold">Tidak ada akun Operation Lead ditemukan</p>
                <p className="text-xs text-stone-400 mt-1">Coba kata kunci pencarian lain atau buat user baru.</p>
              </div>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b text-[11px] font-bold uppercase tracking-wider text-stone-500" style={{ borderColor: "#EAE6DB" }}>
                      <th className="py-3 px-3">Nama Supervisor</th>
                      <th className="py-3 px-3">Username Akses</th>
                      <th className="py-3 px-3">Password</th>
                      <th className="py-3 px-3">Cabang / Penempatan</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-3">Dibuat Pada</th>
                      <th className="py-3 px-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {filteredOpLeadUsers.map((u) => {
                      const isShowPass = showPasswordMap[u.id];
                      return (
                        <tr key={u.id} className="hover:bg-stone-50/80 transition-colors">
                          <td className="py-3 px-3 font-bold text-stone-900">
                            <div className="flex items-center gap-2">
                              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-stone-100 text-stone-700 font-semibold text-xs border border-stone-200">
                                {u.name.charAt(0)}
                              </span>
                              <span>{u.name}</span>
                            </div>
                          </td>
                          <td className="py-3 px-3 font-mono font-semibold text-stone-800">
                            <span className="bg-stone-100 px-2 py-1 rounded text-[11px] text-stone-900 border border-stone-200">
                              @{u.username}
                            </span>
                          </td>
                          <td className="py-3 px-3 font-mono">
                            <div className="flex items-center gap-1.5">
                              <span className="bg-amber-50 px-2 py-1 rounded text-[11px] text-amber-900 border border-amber-200 font-bold">
                                {isShowPass ? u.password : '••••••••••••'}
                              </span>
                              <button
                                type="button"
                                onClick={() => togglePasswordVisibility(u.id)}
                                className="p-1 text-stone-500 hover:text-stone-900 rounded"
                                title={isShowPass ? "Sembunyikan Password" : "Lihat Password"}
                              >
                                {isShowPass ? <EyeOff size={14} /> : <Eye size={14} />}
                              </button>
                            </div>
                          </td>
                          <td className="py-3 px-3 text-stone-700 font-medium">
                            {u.cabang}
                          </td>
                          <td className="py-3 px-3">
                            <button
                              type="button"
                              onClick={() => handleToggleUserStatus(u.id)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${
                                u.status === 'Aktif'
                                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                                  : 'bg-stone-100 text-stone-600 border-stone-200 hover:bg-stone-200'
                              }`}
                              title="Klik untuk mengubah status akses"
                            >
                              {u.status === 'Aktif' ? <CheckCircle2 size={12} className="text-emerald-600" /> : <XCircle size={12} className="text-stone-400" />}
                              {u.status}
                            </button>
                          </td>
                          <td className="py-3 px-3 text-stone-500 font-mono text-[11px]">
                            {u.createdAt}
                          </td>
                          <td className="py-3 px-3 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleCopyCredentials(u)}
                                className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2 py-1 text-[11px] font-semibold text-stone-700 hover:bg-stone-50 transition"
                                title="Salin Akses Credentials"
                              >
                                <Copy size={12} /> Salin
                              </button>

                              <button
                                type="button"
                                onClick={() => handleShareWaCredentials(u)}
                                className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100 transition"
                                title="Kirim Akun via WhatsApp"
                              >
                                <MessageSquare size={12} /> Kirim WA
                              </button>

                              <button
                                type="button"
                                onClick={() => handleOpenEditUser(u)}
                                className="p-1 text-stone-600 hover:text-stone-900 rounded border border-stone-200 hover:bg-stone-50"
                                title="Edit Akun"
                              >
                                <Pencil size={13} />
                              </button>

                              <button
                                type="button"
                                onClick={() => handleDeleteUser(u.id, u.name)}
                                className="p-1 text-red-600 hover:text-red-800 rounded border border-red-200 hover:bg-red-50"
                                title="Hapus Akun"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Driver Preview Modal */}
      {isPreviewOpen && (
        <DriverPreviewModal
          categoryName={activeCategoryInfo.label}
          typeId={activeCategory}
          slides={currentSlides}
          onClose={() => setIsPreviewOpen(false)}
        />
      )}

      {/* Modal Form Master User OpLead */}
      {isUserModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border animate-in fade-in" style={{ borderColor: "#D8D3C7" }}>
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: "#EAE6DB" }}>
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-900 font-bold">
                  <UserPlus size={16} />
                </span>
                <h3 className="font-display text-base font-bold" style={{ color: "#1C2230" }}>
                  {editingUser ? "Edit Master User OpLead" : "Buat Master User OpLead Baru"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsUserModalOpen(false)}
                className="rounded-lg p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-600"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveUser} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Nama Lengkap Supervisor / OpLead *
                </label>
                <input
                  type="text"
                  value={userForm.name}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (!editingUser) {
                      const autoUsername = val.toLowerCase().trim().replace(/[^a-z0-9]/g, '.').replace(/\.+/g, '.');
                      setUserForm({ ...userForm, name: val, username: autoUsername });
                    } else {
                      setUserForm({ ...userForm, name: val });
                    }
                  }}
                  placeholder="Contoh: Budi Prasetyo"
                  className="w-full rounded-xl border px-3.5 py-2 text-sm outline-none transition"
                  style={{ borderColor: "#D8D3C7" }}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Username Akses e-Smart Book *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs text-stone-400 font-mono">@</span>
                  <input
                    type="text"
                    value={userForm.username}
                    onChange={(e) => setUserForm({ ...userForm, username: e.target.value })}
                    placeholder="budi.prasetyo"
                    className="w-full rounded-xl border pl-7 pr-3.5 py-2 text-sm font-mono outline-none transition"
                    style={{ borderColor: "#D8D3C7" }}
                    required
                  />
                </div>
                <p className="mt-1 text-[11px] text-stone-500">
                  Gunakan huruf kecil tanpa spasi. Digunakan untuk login ke sistem.
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-medium text-stone-700">
                    Password Akses *
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      const randomNum = Math.floor(1000 + Math.random() * 9000);
                      setUserForm({ ...userForm, password: `OpLead#2026!${randomNum}` });
                      showToast("Password acak berhasil dibuat");
                    }}
                    className="text-[11px] font-semibold text-amber-700 hover:text-amber-900 hover:underline"
                  >
                    🎲 Acak Password
                  </button>
                </div>
                <input
                  type="text"
                  value={userForm.password}
                  onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                  placeholder="Password aman"
                  className="w-full rounded-xl border px-3.5 py-2 text-sm font-mono font-bold outline-none transition bg-amber-50/50"
                  style={{ borderColor: "#D8D3C7" }}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Cabang / Area Penempatan *
                </label>
                <input
                  type="text"
                  value={userForm.cabang}
                  onChange={(e) => setUserForm({ ...userForm, cabang: e.target.value })}
                  placeholder="Contoh: Site Balikpapan / Head Office Jakarta"
                  className="w-full rounded-xl border px-3.5 py-2 text-sm outline-none transition"
                  style={{ borderColor: "#D8D3C7" }}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Status Akses
                </label>
                <select
                  value={userForm.status}
                  onChange={(e) => setUserForm({ ...userForm, status: e.target.value as 'Aktif' | 'Nonaktif' })}
                  className="w-full rounded-xl border px-3.5 py-2 text-sm outline-none transition bg-white"
                  style={{ borderColor: "#D8D3C7" }}
                >
                  <option value="Aktif">Aktif — Boleh login &amp; bagikan materi</option>
                  <option value="Nonaktif">Nonaktif — Akses ditangguhkan sementara</option>
                </select>
              </div>

              <div className="mt-6 flex items-center justify-end gap-2 border-t pt-4" style={{ borderColor: "#EAE6DB" }}>
                <button
                  type="button"
                  onClick={() => setIsUserModalOpen(false)}
                  className="rounded-xl border border-stone-300 px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl px-5 py-2 text-xs font-bold text-white transition hover:opacity-95 shadow-xs"
                  style={{ background: "#2F6F4E" }}
                >
                  {editingUser ? "Simpan Perubahan" : "Buat Master User OpLead"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

