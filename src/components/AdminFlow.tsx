import React, { useState } from 'react';
import { LayoutDashboard, BookOpen, Search, Plus, Pencil, Trash2, Eye, Video, Image as ImageIcon, Filter, ChevronUp, ChevronDown, Sparkles, AlertTriangle, Layers, PlayCircle, Smartphone, FileSpreadsheet, UserPlus, Key, Users, CheckCircle2, XCircle, Copy, MessageSquare, EyeOff, UserCheck, ShieldAlert, Upload, Save, Maximize2 } from 'lucide-react';
import { DriverReport, DriverTypeId, MaterialSlide, CategoryMaterialsMap, OpLeadUser } from '../types';
import { DRIVER_TYPES, INITIAL_CATEGORY_MATERIALS } from '../data/mockData';
import { StatusBadge } from './StatusBadge';
import { DriverPreviewModal } from './DriverPreviewModal';
import { exportDriverReportsToExcel } from '../utils/exportExcel';
import { saveUserApi, deleteUserApi, resetUserPasswordApi, changeAdminPasswordApi, updateMaterials } from '../services/api';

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
  const [userStatusFilter, setUserStatusFilter] = useState<string>('all');
  const [userCabangFilter, setUserCabangFilter] = useState<string>('all');
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<OpLeadUser | null>(null);
  const [showPasswordMap, setShowPasswordMap] = useState<Record<string, boolean>>({});

  // Reset Password Modal State
  const [resetPasswordUser, setResetPasswordUser] = useState<OpLeadUser | null>(null);
  const [newResetPassword, setNewResetPassword] = useState('');

  // Admin Change Password Modal State
  const [isChangeAdminPassOpen, setIsChangeAdminPassOpen] = useState(false);
  const [adminPassForm, setAdminPassForm] = useState({ currentPass: '', newPass: '', confirmPass: '' });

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

  // Password strength helper
  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return { label: 'Kosong', color: '#D8D3C7', width: '0%', text: 'Masukkan password' };
    let score = 0;
    if (pwd.length >= 6) score += 1;
    if (pwd.length >= 10) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

    if (score <= 2) return { label: 'Lemah', color: '#EF4444', width: '33%', text: 'Sangat lemah, tambahkan kombinasi angka/simbol' };
    if (score <= 3) return { label: 'Sedang', color: '#F59E0B', width: '66%', text: 'Password lumayan, bisa ditingkatkan lagi' };
    return { label: 'Sangat Kuat', color: '#10B981', width: '100%', text: 'Password sangat kuat & aman' };
  };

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
    const matchSearch =
      u.name.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
      u.username.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
      u.cabang.toLowerCase().includes(userSearchQuery.toLowerCase());
    const matchStatus = userStatusFilter === 'all' || u.status === userStatusFilter;
    const matchCabang = userCabangFilter === 'all' || u.cabang === userCabangFilter;
    return matchSearch && matchStatus && matchCabang;
  });

  // Unique list of cabang for dropdown filter
  const availableCabangList = Array.from(new Set(opLeadUsers.map((u) => u.cabang)));

  // Quick Reset Password Handlers
  const handleOpenResetPassword = (u: OpLeadUser) => {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const generatedPass = `OpLead#2026!${randomSuffix}`;
    setResetPasswordUser(u);
    setNewResetPassword(generatedPass);
  };

  const handleConfirmResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetPasswordUser || !newResetPassword.trim()) return;

    try {
      await resetUserPasswordApi(resetPasswordUser.id, newResetPassword.trim());
      setOpLeadUsers((prev) =>
        prev.map((u) =>
          u.id === resetPasswordUser.id
            ? { ...u, password: newResetPassword.trim() }
            : u
        )
      );
      showToast(`Password untuk ${resetPasswordUser.name} (@${resetPasswordUser.username}) berhasil diperbarui!`);
    } catch (err: any) {
      showToast(`Gagal mereset password: ${err.message}`);
    }
    setResetPasswordUser(null);
  };

  const handleSaveAdminPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminPassForm.currentPass.trim()) {
      showToast("Masukkan password saat ini!");
      return;
    }
    if (adminPassForm.newPass.length < 6) {
      showToast("Password baru minimal 6 karakter!");
      return;
    }
    if (adminPassForm.newPass !== adminPassForm.confirmPass) {
      showToast("Konfirmasi password baru tidak cocok!");
      return;
    }

    try {
      await changeAdminPasswordApi(adminPassForm.currentPass, adminPassForm.newPass);
      showToast("Password Master Admin Head Office berhasil diperbarui di database!");
      setIsChangeAdminPassOpen(false);
      setAdminPassForm({ currentPass: '', newPass: '', confirmPass: '' });
    } catch (err: any) {
      showToast(`Gagal mengubah password Admin: ${err.message}`);
    }
  };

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

  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userForm.name.trim() || !userForm.username.trim() || !userForm.password.trim()) {
      showToast("Mohon lengkapi Nama, Username, dan Password!");
      return;
    }

    const cleanedUsername = userForm.username.trim().toLowerCase().replace(/^@+/, '').replace(/\s+/g, '.').replace(/[^a-z0-9._-]/g, '');

    try {
      const savedUser = await saveUserApi({
        id: editingUser ? editingUser.id : undefined,
        name: userForm.name.trim(),
        username: cleanedUsername,
        password: userForm.password.trim(),
        cabang: userForm.cabang.trim() || 'Cabang Umum',
        status: userForm.status,
      });

      if (editingUser) {
        setOpLeadUsers((prev) =>
          prev.map((u) => (u.id === editingUser.id ? savedUser : u))
        );
        showToast(`Master User ${userForm.name} berhasil diperbarui di database!`);
      } else {
        setOpLeadUsers((prev) => [savedUser, ...prev]);
        showToast(`Master User OpLead baru "${savedUser.name}" (Username: ${savedUser.username}) berhasil dibuat & tersimpan di DB!`);
      }
      setIsUserModalOpen(false);
    } catch (err: any) {
      showToast(`Gagal menyimpan user: ${err.message}`);
    }
  };

  const handleDeleteUser = async (id: string, name: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus akun Operation Lead "${name}"?`)) {
      try {
        await deleteUserApi(id);
        setOpLeadUsers((prev) => prev.filter((u) => u.id !== id));
        showToast(`Akun OpLead ${name} berhasil dihapus dari database`);
      } catch (err: any) {
        showToast(`Gagal menghapus user: ${err.message}`);
      }
    }
  };

  const handleToggleUserStatus = async (id: string) => {
    const targetUser = opLeadUsers.find((u) => u.id === id);
    if (!targetUser) return;

    const nextStatus = targetUser.status === 'Aktif' ? 'Nonaktif' : 'Aktif';
    try {
      const updated = await saveUserApi({
        id: targetUser.id,
        name: targetUser.name,
        username: targetUser.username,
        password: targetUser.password,
        cabang: targetUser.cabang,
        status: nextStatus,
      });
      setOpLeadUsers((prev) =>
        prev.map((u) => (u.id === id ? updated : u))
      );
      showToast(`Status user ${targetUser.name} diubah menjadi ${nextStatus} di database`);
    } catch (err: any) {
      showToast(`Gagal mengubah status: ${err.message}`);
    }
  };

  const togglePasswordVisibility = (id: string) => {
    setShowPasswordMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyCredentials = (u: OpLeadUser) => {
    const appUrl = window.location.href;
    const text = `AKSES E-SMART BOOK DMS OPERATION LEAD\nURL Aplikasi: ${appUrl}\nNama: ${u.name}\nUsername: ${u.username}\nPassword: ${u.password}\nCabang: ${u.cabang}`;
    try {
      navigator.clipboard.writeText(text);
    } catch (e) {}
    showToast(`Akun login & Link e-Smart Book DMS ${u.name} berhasil disalin!`);
  };

  const handleShareWaCredentials = (u: OpLeadUser) => {
    const appUrl = window.location.href;
    const message = encodeURIComponent(
      `Halo Bapak/Ibu ${u.name},\n\nBerikut adalah Akun Login Akses Resmi e-Smart Book DMS (Master User Operation Lead):\n\n🌐 Link Aplikasi: ${appUrl}\n👤 Username: ${u.username}\n🔑 Password: ${u.password}\n🏢 Cabang/Area: ${u.cabang}\n\nSilakan gunakan akun ini untuk masuk ke dashboard e-Smart Book DMS, membagikan link materi onboarding ke driver baru, dan memantau status persetujuan.\n\nTerima kasih!`
    );
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  const [isSavingMaterials, setIsSavingMaterials] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast("File harus berupa gambar (JPG, PNG, WebP)!");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast("Ukuran file maksimal 5MB!");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setSlideDraft((prev) => ({
        ...prev,
        media: 'image',
        mediaUrl: dataUrl,
      }));
      showToast("Gambar materi berhasil diunggah ke slide!");
    };
    reader.readAsDataURL(file);
  };

  const handleSaveAllMaterialsToDatabase = async () => {
    setIsSavingMaterials(true);
    try {
      const modulesToSave = [
        {
          id: "mod-passenger-01",
          title: "SOP & Etika Driver Passenger",
          description: "Panduan standar operasional, etika pelayanan, keselamatan, dan tata tertib pengantaran penumpang/karyawan.",
          driverTypes: ["passenger"],
          externalLinkUrl: "https://esmartbook.company.id/sop-passenger.pdf",
          externalLinkLabel: "Unduh Dokumen SOP Passenger PDF",
          updatedBy: "Admin Head Office",
          pages: (categoryMaterials.passenger || []).map((s, idx) => ({
            pageNumber: s.slideNumber || idx + 1,
            title: s.title,
            body: s.body,
            bulletPoints: s.bulletPoints || [],
            mediaType: s.media,
            mediaLabel: s.mediaLabel,
            mediaUrl: s.mediaUrl || '',
            calloutText: s.calloutText || '',
            layout: s.layout || 'standard',
          })),
        },
        {
          id: "mod-trade-01",
          title: "Buku Panduan Pelayanan Trade Assistant (SMART DRIVER)",
          description: "Modul resmi pelatihan e-Smart Book Trade Assistant (PT Duta Mitra Solusindo - ASSA Driver Services) mencakup Visi Misi, Panca Dharma, Standar SMART Driver, Pre-Drive Check BALOK, Job Desc TA REE/WEE, Pencegahan Fraud, Defensive Driving 3-Second Rule, Disiplin UULAJ No. 22/2009, dan Pengisian WSF & BASTK.",
          driverTypes: ["trade"],
          externalLinkUrl: "https://esmartbook.company.id/sop-trade.pdf",
          externalLinkLabel: "Unduh Dokumen Panduan Trade Assistant PDF",
          updatedBy: "Admin Head Office",
          pages: (categoryMaterials.trade || []).map((s, idx) => ({
            pageNumber: s.slideNumber || idx + 1,
            title: s.title,
            body: s.body,
            bulletPoints: s.bulletPoints || [],
            mediaType: s.media,
            mediaLabel: s.mediaLabel,
            mediaUrl: s.mediaUrl || '',
            calloutText: s.calloutText || '',
            layout: s.layout || 'standard',
          })),
        },
        {
          id: "mod-mining-01",
          title: "K3LH & Safety Operational Driver Mining",
          description: "Modul standar K3LH, APD wajib tambang, radio komunikasi, fatigue management, dan lisensi KIMPER di site operasional.",
          driverTypes: ["mining"],
          externalLinkUrl: "https://esmartbook.company.id/sop-mining.pdf",
          externalLinkLabel: "Unduh Dokumen K3LH Tambang PDF",
          updatedBy: "Admin Head Office",
          pages: (categoryMaterials.mining || []).map((s, idx) => ({
            pageNumber: s.slideNumber || idx + 1,
            title: s.title,
            body: s.body,
            bulletPoints: s.bulletPoints || [],
            mediaType: s.media,
            mediaLabel: s.mediaLabel,
            mediaUrl: s.mediaUrl || '',
            calloutText: s.calloutText || '',
            layout: s.layout || 'standard',
          })),
        },
      ];

      await updateMaterials(modulesToSave);
      showToast("Seluruh materi & gambar e-Smart Book berhasil disimpan ke database PostgreSQL!");
    } catch (err: any) {
      showToast(`Gagal menyimpan modul materi ke database: ${err.message}`);
    } finally {
      setIsSavingMaterials(false);
    }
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
                Edit slide presentasi, teks SOP, unggah gambar/ilustrasi peraga, dan sinkronkan ke database e-Smart Book.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSaveAllMaterialsToDatabase}
                disabled={isSavingMaterials}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-bold text-white hover:bg-emerald-500 transition shadow-sm disabled:opacity-50"
                title="Simpan seluruh materi dan gambar ke database PostgreSQL"
              >
                <Save size={15} />
                {isSavingMaterials ? 'Menyimpan...' : 'Simpan ke Database'}
              </button>

              <button
                type="button"
                onClick={() => setIsPreviewOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E8A33D] px-4 py-2.5 text-xs font-bold text-[#1C2230] hover:bg-amber-400 transition shadow-sm"
              >
                <Smartphone size={15} /> Review Driver Baru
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
                            <option value="image">Gambar / Foto Ilustrasi SOP</option>
                            <option value="video">Video Peragaan / Simulasi</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-stone-600 mb-1">
                          Keterangan / Caption Media
                        </label>
                        <input
                          type="text"
                          value={slideDraft.mediaLabel || ''}
                          onChange={(e) => setSlideDraft({ ...slideDraft, mediaLabel: e.target.value })}
                          placeholder="Contoh: Ilustrasi Penataan Barang / Seragam Driver"
                          className="w-full rounded-xl border border-stone-300 px-3 py-2 text-xs outline-none"
                        />
                      </div>

                      {/* Image / Media URL & Upload Section */}
                      <div className="rounded-xl border border-stone-200 bg-stone-50/80 p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <label className="block text-xs font-bold text-stone-700">
                            🖼️ Gambar Materi Driver Trade Assistant
                          </label>
                          <span className="text-[10px] text-stone-500 font-mono">Bisa URL Online atau Upload File</span>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              Unggah dari Perangkat (Foto/Diagram)
                            </label>
                            <label className="flex items-center justify-center gap-2 w-full rounded-xl border-2 border-dashed border-stone-300 bg-white px-3 py-2.5 text-xs font-medium text-stone-700 cursor-pointer hover:border-amber-500 hover:bg-amber-50/30 transition">
                              <Upload size={14} className="text-amber-600" />
                              <span>Pilih File Gambar (Max 5MB)</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="hidden"
                              />
                            </label>
                          </div>

                          <div>
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              Atau Tautan URL Gambar Online
                            </label>
                            <input
                              type="url"
                              value={slideDraft.mediaUrl || ''}
                              onChange={(e) => setSlideDraft({ ...slideDraft, mediaUrl: e.target.value })}
                              placeholder="https://images.unsplash.com/..."
                              className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs outline-none"
                            />
                          </div>
                        </div>

                        {/* Live Image Preview Card */}
                        {slideDraft.mediaUrl && (
                          <div className="flex items-center gap-4 rounded-xl border border-stone-200 bg-white p-3 shadow-2xs">
                            <div className="h-20 w-28 shrink-0 overflow-hidden rounded-lg border border-stone-200 bg-stone-100">
                              <img
                                src={slideDraft.mediaUrl}
                                alt="Preview Slide"
                                className="h-full w-full object-cover"
                                onError={(e) => {
                                  (e.target as HTMLElement).style.display = 'none';
                                }}
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                                <CheckCircle2 size={13} /> Gambar Aktif di Slide Ini
                              </span>
                              <p className="text-[10px] text-stone-500 truncate mt-0.5 font-mono">
                                {slideDraft.mediaUrl.startsWith('data:') ? 'File Gambar Lokal (Base64)' : slideDraft.mediaUrl}
                              </p>
                              <button
                                type="button"
                                onClick={() => setSlideDraft({ ...slideDraft, mediaUrl: '' })}
                                className="mt-1.5 text-[10px] font-semibold text-red-600 hover:text-red-700 underline"
                              >
                                Hapus Gambar dari Slide
                              </button>
                            </div>
                          </div>
                        )}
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
                      <div className="flex gap-3 flex-1 min-w-0">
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

                        {/* Slide Image Thumbnail if present */}
                        {slide.mediaUrl && (
                          <div className="hidden sm:block shrink-0">
                            <div className="relative h-24 w-32 overflow-hidden rounded-xl border border-stone-200 bg-stone-100 shadow-2xs group">
                              <img
                                src={slide.mediaUrl}
                                alt={slide.title}
                                className="h-full w-full object-cover transition duration-200 group-hover:scale-105"
                                onError={(e) => {
                                  (e.target as HTMLElement).style.display = 'none';
                                }}
                              />
                              <span className="absolute bottom-1 right-1 rounded bg-black/60 px-1 py-0.5 text-[9px] font-mono text-white">
                                {slide.media === 'video' ? 'VIDEO' : 'GAMBAR'}
                              </span>
                            </div>
                          </div>
                        )}

                        <div className="space-y-2 flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-semibold text-base text-[#1C2230]">
                              {slide.title}
                            </h4>
                            <span className="inline-flex items-center gap-1 rounded-md bg-stone-100 px-2 py-0.5 text-[10px] font-mono text-stone-600">
                              {slide.media === 'video' ? <Video size={11} /> : <ImageIcon size={11} />}
                              {slide.mediaLabel}
                            </span>
                            {slide.mediaUrl && (
                              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 text-emerald-700 px-2 py-0.5 text-[10px] font-medium border border-emerald-200">
                                <CheckCircle2 size={10} /> Ada Gambar
                              </span>
                            )}
                          </div>

                          {/* Mobile-only image preview */}
                          {slide.mediaUrl && (
                            <div className="sm:hidden h-28 w-full overflow-hidden rounded-xl border border-stone-200 bg-stone-100 my-2">
                              <img
                                src={slide.mediaUrl}
                                alt={slide.title}
                                className="h-full w-full object-cover"
                              />
                            </div>
                          )}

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
                  Master User Operation Lead &amp; Keamanan Password
                </h2>
              </div>
              <p className="mt-1 text-xs" style={{ color: "#8A8270" }}>
                Kelola hak akses, username, password OpLead cabang, serta amankan kredensial login Admin Head Office.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIsChangeAdminPassOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2 text-xs font-bold text-stone-800 transition hover:bg-stone-100 shadow-2xs"
              >
                <Key size={14} className="text-amber-700" /> Ubah Password Admin
              </button>

              <button
                type="button"
                onClick={handleOpenCreateUser}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-white transition hover:opacity-95 shadow-xs shrink-0"
                style={{ background: "#1C2230" }}
              >
                <UserPlus size={16} /> + Buat User OpLead Baru
              </button>
            </div>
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
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between pb-4 border-b" style={{ borderColor: "#EAE6DB" }}>
              <h3 className="font-display text-base font-bold" style={{ color: "#1C2230" }}>
                Daftar Akun Operation Lead ({filteredOpLeadUsers.length})
              </h3>

              <div className="flex flex-wrap items-center gap-2">
                {/* Status Filter */}
                <div className="flex rounded-xl border p-0.5 text-xs bg-stone-50" style={{ borderColor: "#D8D3C7" }}>
                  {['all', 'Aktif', 'Nonaktif'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setUserStatusFilter(st)}
                      className={`px-2.5 py-1 font-semibold rounded-lg text-[11px] transition ${
                        userStatusFilter === st
                          ? 'bg-stone-900 text-white shadow-2xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {st === 'all' ? 'Semua Status' : st}
                    </button>
                  ))}
                </div>

                {/* Cabang Filter */}
                {availableCabangList.length > 0 && (
                  <select
                    value={userCabangFilter}
                    onChange={(e) => setUserCabangFilter(e.target.value)}
                    className="rounded-xl border border-stone-300 bg-stone-50 px-2.5 py-1.5 text-xs font-medium text-stone-800 outline-none"
                  >
                    <option value="all">Semua Cabang ({availableCabangList.length})</option>
                    {availableCabangList.map((cb) => (
                      <option key={cb} value={cb}>
                        {cb}
                      </option>
                    ))}
                  </select>
                )}

                {/* Search Bar */}
                <div className="flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs shadow-2xs" style={{ borderColor: "#D8D3C7", background: "#FAF8F5" }}>
                  <Search size={14} style={{ color: "#8A8270" }} />
                  <input
                    type="text"
                    placeholder="Cari nama, username, cabang..."
                    value={userSearchQuery}
                    onChange={(e) => setUserSearchQuery(e.target.value)}
                    className="w-44 text-xs outline-none bg-transparent"
                  />
                </div>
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
                                onClick={() => handleOpenResetPassword(u)}
                                className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50/80 px-2 py-1 text-[11px] font-semibold text-amber-900 hover:bg-amber-100 transition"
                                title="Reset Password Akses OpLead"
                              >
                                <Key size={12} /> Reset Pass
                              </button>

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
                  Username Akses e-Smart Book DMS *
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
                
                {/* Live Password Strength Meter */}
                {userForm.password && (
                  <div className="mt-2 space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-stone-500 font-medium">Kekuatan Password:</span>
                      <span className="font-bold" style={{ color: getPasswordStrength(userForm.password).color }}>
                        {getPasswordStrength(userForm.password).label}
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-stone-100 rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all duration-300 rounded-full"
                        style={{
                          width: getPasswordStrength(userForm.password).width,
                          backgroundColor: getPasswordStrength(userForm.password).color
                        }}
                      />
                    </div>
                    <p className="text-[10px] text-stone-500">
                      {getPasswordStrength(userForm.password).text}
                    </p>
                  </div>
                )}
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

      {/* Modal Quick Reset Password OpLead */}
      {resetPasswordUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border animate-in fade-in" style={{ borderColor: "#D8D3C7" }}>
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: "#EAE6DB" }}>
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-900 font-bold">
                  <Key size={16} />
                </span>
                <h3 className="font-display text-base font-bold" style={{ color: "#1C2230" }}>
                  Reset Password Operation Lead
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setResetPasswordUser(null)}
                className="rounded-lg p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-600"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleConfirmResetPassword} className="mt-4 space-y-4">
              <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-3 text-xs">
                <p className="font-bold text-amber-900">User Target:</p>
                <p className="text-stone-800 font-semibold">{resetPasswordUser.name} (@{resetPasswordUser.username})</p>
                <p className="text-stone-500 text-[11px]">Cabang: {resetPasswordUser.cabang}</p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-medium text-stone-700">
                    Password Baru *
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      const num = Math.floor(1000 + Math.random() * 9000);
                      setNewResetPassword(`OpLead#2026!${num}`);
                    }}
                    className="text-[11px] font-semibold text-amber-700 hover:text-amber-900 hover:underline"
                  >
                    🎲 Generasi Ulang
                  </button>
                </div>
                <input
                  type="text"
                  value={newResetPassword}
                  onChange={(e) => setNewResetPassword(e.target.value)}
                  className="w-full rounded-xl border px-3.5 py-2 text-sm font-mono font-bold outline-none transition bg-amber-50"
                  style={{ borderColor: "#D8D3C7" }}
                  required
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyCredentials({ ...resetPasswordUser, password: newResetPassword })}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                >
                  <Copy size={14} /> Salin Kredensial &amp; Link
                </button>
                <button
                  type="button"
                  onClick={() => handleShareWaCredentials({ ...resetPasswordUser, password: newResetPassword })}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                >
                  <MessageSquare size={14} /> Kirim via WA
                </button>
              </div>

              <div className="mt-6 flex items-center justify-end gap-2 border-t pt-4" style={{ borderColor: "#EAE6DB" }}>
                <button
                  type="button"
                  onClick={() => setResetPasswordUser(null)}
                  className="rounded-xl border border-stone-300 px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl px-5 py-2 text-xs font-bold text-white transition hover:opacity-95 shadow-xs"
                  style={{ background: "#2F6F4E" }}
                >
                  Konfirmasi Reset Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Change Admin Master Password */}
      {isChangeAdminPassOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border animate-in fade-in" style={{ borderColor: "#D8D3C7" }}>
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: "#EAE6DB" }}>
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-900 text-white font-bold">
                  <ShieldAlert size={16} />
                </span>
                <h3 className="font-display text-base font-bold" style={{ color: "#1C2230" }}>
                  Ubah Password Master Admin HO
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsChangeAdminPassOpen(false)}
                className="rounded-lg p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-600"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveAdminPassword} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Password Admin Saat Ini *
                </label>
                <input
                  type="password"
                  value={adminPassForm.currentPass}
                  onChange={(e) => setAdminPassForm({ ...adminPassForm, currentPass: e.target.value })}
                  placeholder="Password admin sekarang"
                  className="w-full rounded-xl border px-3.5 py-2 text-sm outline-none transition"
                  style={{ borderColor: "#D8D3C7" }}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Password Baru *
                </label>
                <input
                  type="password"
                  value={adminPassForm.newPass}
                  onChange={(e) => setAdminPassForm({ ...adminPassForm, newPass: e.target.value })}
                  placeholder="Minimal 6 karakter"
                  className="w-full rounded-xl border px-3.5 py-2 text-sm outline-none transition"
                  style={{ borderColor: "#D8D3C7" }}
                  required
                />
                {adminPassForm.newPass && (
                  <div className="mt-1.5 space-y-1">
                    <div className="h-1.5 w-full bg-stone-100 rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all duration-300 rounded-full"
                        style={{
                          width: getPasswordStrength(adminPassForm.newPass).width,
                          backgroundColor: getPasswordStrength(adminPassForm.newPass).color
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
                  value={adminPassForm.confirmPass}
                  onChange={(e) => setAdminPassForm({ ...adminPassForm, confirmPass: e.target.value })}
                  placeholder="Ulangi password baru"
                  className="w-full rounded-xl border px-3.5 py-2 text-sm outline-none transition"
                  style={{ borderColor: "#D8D3C7" }}
                  required
                />
              </div>

              <div className="mt-6 flex items-center justify-end gap-2 border-t pt-4" style={{ borderColor: "#EAE6DB" }}>
                <button
                  type="button"
                  onClick={() => setIsChangeAdminPassOpen(false)}
                  className="rounded-xl border border-stone-300 px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl px-5 py-2 text-xs font-bold text-white transition hover:opacity-95 shadow-xs"
                  style={{ background: "#1C2230" }}
                >
                  Simpan Password Baru Admin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

