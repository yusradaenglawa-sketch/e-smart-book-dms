import React, { useState, useEffect, useCallback } from 'react';
import { BookOpen, Circle, RefreshCw, AlertTriangle } from 'lucide-react';
import { DriverReport, DriverFormData, DriverTypeId, CategoryMaterialsMap, OpLeadUser, AuthSession, UserRole, MaterialSlide } from './types';
import { DriverFlow } from './components/DriverFlow';
import { OpLeadFlow } from './components/OpLeadFlow';
import { AdminFlow } from './components/AdminFlow';
import { DriverDetailModal } from './components/DriverDetailModal';
import { Toast, useToast } from './components/Toast';
import { Navbar } from './components/Navbar';
import { LoginPage } from './components/LoginPage';
import { getStoredSession, logout as apiLogout, fetchMaterials, fetchSubmissions, saveDriverSubmission, fetchUsers } from './services/api';

export default function App() {
  const [role, setRole] = useState<UserRole>('DRIVER');
  const [authSession, setAuthSession] = useState<AuthSession | null>(() => getStoredSession());
  const [pendingLoginRole, setPendingLoginRole] = useState<UserRole | null>(null);

  const [reports, setReports] = useState<DriverReport[]>([]);
  const [categoryMaterials, setCategoryMaterials] = useState<CategoryMaterialsMap>({
    passenger: [],
    trade: [],
    mining: [],
  });
  const [opLeadUsers, setOpLeadUsers] = useState<OpLeadUser[]>([]);
  const [selectedDriverForModal, setSelectedDriverForModal] = useState<DriverReport | null>(null);

  const [isLoadingData, setIsLoadingData] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [toast, showToast] = useToast();

  // User management data is loaded only for an authenticated Admin session.
  const loadAllData = useCallback(async () => {
    setIsLoadingData(true);
    setLoadError(null);
    try {
      const [modulesData, submissionsData, usersData] = await Promise.all([
        fetchMaterials().catch((err) => {
          console.warn('Failed to load materials from DB:', err);
          return [];
        }),
        authSession?.user.role === 'OPERATION_LEAD' || authSession?.user.role === 'ADMIN_HEAD_OFFICE'
          ? fetchSubmissions().catch((err) => {
              console.warn('Failed to load submissions from DB:', err);
              return [];
            })
          : Promise.resolve([]),
        authSession?.user.role === 'ADMIN_HEAD_OFFICE'
          ? fetchUsers().catch((err) => {
              console.warn('Failed to load users from DB:', err);
              return [];
            })
          : Promise.resolve([]),
      ]);

      setOpLeadUsers(usersData || []);

      // Map DB MaterialModules into CategoryMaterialsMap
      const mappedCategoryMaterials: CategoryMaterialsMap = {
        passenger: [],
        trade: [],
        mining: [],
      };

      modulesData.forEach((mod) => {
        const dTypes = Array.isArray(mod.driverTypes) ? mod.driverTypes : [mod.driverTypes];
        const slides: MaterialSlide[] = (mod.pages || []).map((p, idx) => ({
          id: `${mod.id || 'mod'}-slide-${p.pageNumber || idx + 1}`,
          slideNumber: p.pageNumber || idx + 1,
          title: p.title || mod.title,
          body: p.body || '',
          bulletPoints: p.bulletPoints || [],
          media: p.mediaType === 'video' ? 'video' : 'image',
          mediaLabel: p.mediaLabel || mod.title,
          mediaUrl: p.mediaUrl || '',
          calloutText: p.calloutText || '',
          layout: p.layout || 'standard',
        }));

        if (dTypes.includes('passenger') || dTypes.includes('ALL')) {
          mappedCategoryMaterials.passenger.push(...slides);
        }
        if (dTypes.includes('trade') || dTypes.includes('ALL')) {
          mappedCategoryMaterials.trade.push(...slides);
        }
        if (dTypes.includes('mining') || dTypes.includes('ALL')) {
          mappedCategoryMaterials.mining.push(...slides);
        }
      });

      setCategoryMaterials(mappedCategoryMaterials);

      // Map DB DriverSubmissions into DriverReport[]
      const mappedReports: DriverReport[] = submissionsData.map((sub, idx) => {
        const typeLabelMap: Record<string, string> = {
          passenger: 'Driver Passenger',
          trade: 'Driver Trade Assistant',
          mining: 'Driver Mining',
        };

        const typeId: DriverTypeId = (sub.driverType as DriverTypeId) || 'passenger';

        let status: DriverReport['status'] = 'Belum Mulai';
        if (sub.isSigned) {
          status = 'Selesai';
        } else if (sub.isCompleted) {
          status = 'Menunggu TTD';
        } else if (sub.progressPercent > 0) {
          status = 'Sedang Membaca';
        }

        return {
          id: idx + 1,
          name: sub.driverName,
          nik: sub.nikKtp,
          type: typeLabelMap[typeId] || sub.driverType,
          typeId,
          oplead: sub.operationLeadName || 'Andi Prasetyo',
          joined: sub.startedAt ? new Date(sub.startedAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) : '-',
          status,
          noSim: '-',
          telp: sub.noHp,
          tglLahir: sub.tanggalLahir || undefined,
          alamat: sub.alamatLengkap || undefined,
          cabang: sub.cabangHub,
          signedAt: sub.signedAt || undefined,
          signatureDataUrl: sub.signatureUrl || undefined,
        };
      });

      setReports(mappedReports);
    } catch (err: any) {
      console.error('Error loading data:', err);
      setLoadError(err.message || 'Gagal terhubung ke database aplikasi.');
    } finally {
      setIsLoadingData(false);
    }
  }, [authSession?.token, authSession?.user.role]);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  // Handle Role Selection (Triggers Login if unauthenticated)
  const handleSelectRole = (targetRole: UserRole) => {
    if (targetRole === 'DRIVER') {
      setRole('DRIVER');
      setPendingLoginRole(null);
      return;
    }

    // Check if session exists and role matches
    if (authSession && authSession.user.role === targetRole) {
      setRole(targetRole);
      setPendingLoginRole(null);
      return;
    }

    // Otherwise show login modal for target role
    setPendingLoginRole(targetRole);
  };

  const handleLoginSuccess = (session: AuthSession) => {
    setAuthSession(session);
    if (pendingLoginRole) {
      setRole(pendingLoginRole);
      setPendingLoginRole(null);
    }
    showToast(`Selamat datang, ${session.user.displayName}!`);
  };

  const handleLogout = async () => {
    await apiLogout();
    setAuthSession(null);
    setOpLeadUsers([]);
    setRole('DRIVER');
    setPendingLoginRole(null);
    showToast('Sesi telah berakhir. Anda telah keluar.');
  };

  const handleCompleteDriver = async (data: DriverFormData, typeId: DriverTypeId) => {
    const typeLabelMap: Record<DriverTypeId, string> = {
      passenger: 'Driver Passenger',
      trade: 'Driver Trade Assistant',
      mining: 'Driver Mining',
    };

    const newReportItem: DriverReport = {
      id: reports.length + 1,
      name: data.nama,
      nik: data.nik,
      type: typeLabelMap[typeId],
      typeId: typeId,
      oplead: 'Andi Prasetyo',
      joined: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: 'Selesai',
      noSim: data.noSim,
      telp: data.telp,
      tglLahir: data.tglLahir,
      alamat: data.alamat,
      cabang: data.cabang,
      signedAt: new Date().toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' WIB',
      signatureDataUrl: data.signatureDataUrl,
    };

    setReports((prev) => [newReportItem, ...prev]);

    // Save to the server-side database SSOT.
    try {
      await saveDriverSubmission({
        driverName: data.nama,
        nikKtp: data.nik,
        noHp: data.telp,
        driverType: typeId,
        cabangHub: data.cabang,
        tanggalLahir: data.tglLahir,
        alamatLengkap: data.alamat,
        isCompleted: true,
        isSigned: true,
        signedAt: newReportItem.signedAt,
        signatureUrl: data.signatureDataUrl,
        progressPercent: 100,
      });
      showToast('Surat Pernyataan berhasil disimpan ke Database Postgres!');
    } catch (err: any) {
      showToast(`Warning: Gagal menyimpan ke server: ${err.message}`);
    }
  };

  return (
    <div style={{ fontFamily: 'var(--font-body)', background: '#F7F5F0', minHeight: '100vh' }} className="min-h-screen w-full">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        :root {
          --font-display: 'Space Grotesk', sans-serif;
          --font-body: 'Inter', sans-serif;
          --font-mono: 'JetBrains Mono', monospace;
        }
        .font-display { font-family: var(--font-display); }
        @keyframes esb-toast-in { from { opacity:0; transform: translateY(6px);} to {opacity:1; transform:translateY(0);} }
        input:focus, textarea:focus, select:focus { outline: none; box-shadow: 0 0 0 3px rgba(62,92,118,0.18); border-color:#3E5C76; }
        button { cursor: pointer; }
      `}</style>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {/* Top Header Navigation */}
        <Navbar
          currentRole={role}
          onSelectRole={handleSelectRole}
          authSession={authSession}
          onLogout={handleLogout}
        />

        {/* System Info Banner & Reload Button (Visible to Staff) */}
        {role !== 'DRIVER' && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium"
              style={{ background: '#FBEBD2', color: '#8A5B14' }}
            >
              <Circle size={6} fill="#E8A33D" style={{ color: '#E8A33D' }} />
              <span>
                SSOT Mode — Postgres DB Connected ({`Logged in as ${authSession?.user.displayName || 'Staff'}`})
              </span>
            </span>

            <div className="flex items-center gap-3 text-xs font-mono" style={{ color: '#8A8270' }}>
              <button
                type="button"
                onClick={loadAllData}
                disabled={isLoadingData}
                className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1 font-sans font-semibold text-stone-700 hover:bg-stone-50 transition"
              >
                <RefreshCw size={12} className={isLoadingData ? 'animate-spin text-amber-600' : ''} />
                <span>SINKRONISASI DB</span>
              </button>
              <span className="hidden sm:inline"></span>
            </div>
          </div>
        )}

        {/* Database Load Error Alert */}
        {loadError && (
          <div className="mt-4 flex items-center justify-between rounded-xl border border-rose-300 bg-rose-50 p-3.5 text-xs text-rose-900 shadow-2xs">
            <div className="flex items-center gap-2">
              <AlertTriangle size={18} className="text-rose-600 shrink-0" />
              <span><strong>Koneksi Database Gagal:</strong> {loadError}</span>
            </div>
            <button
              type="button"
              onClick={loadAllData}
              className="rounded-lg bg-rose-700 px-3 py-1 font-bold text-white hover:bg-rose-800 transition"
            >
              Coba Lagi
            </button>
          </div>
        )}

        {/* Dynamic View Role Content */}
        <main className="mt-6">
          {role === 'DRIVER' && (
            <DriverFlow
              categoryMaterials={categoryMaterials}
              showToast={showToast}
              onCompleteDriver={handleCompleteDriver}
            />
          )}

          {role === 'OPERATION_LEAD' && (
            <OpLeadFlow
              report={reports}
              opLeadUsers={opLeadUsers}
              authSession={authSession}
              showToast={showToast}
              onSelectDriver={(d) => setSelectedDriverForModal(d)}
            />
          )}

          {role === 'ADMIN_HEAD_OFFICE' && (
            <AdminFlow
              report={reports}
              categoryMaterials={categoryMaterials}
              setCategoryMaterials={setCategoryMaterials}
              opLeadUsers={opLeadUsers}
              setOpLeadUsers={setOpLeadUsers}
              showToast={showToast}
              onSelectDriver={(d) => setSelectedDriverForModal(d)}
            />
          )}
        </main>
      </div>

      {/* Driver Detail Statement Letter Modal */}
      <DriverDetailModal
        driver={selectedDriverForModal}
        onClose={() => setSelectedDriverForModal(null)}
      />

      {/* Login Modal for OpLead / Admin Authentication */}
      {pendingLoginRole && (
        <LoginPage
          targetRole={pendingLoginRole as 'OPERATION_LEAD' | 'ADMIN_HEAD_OFFICE'}
          onLoginSuccess={handleLoginSuccess}
          onCancel={() => setPendingLoginRole(null)}
        />
      )}

      {/* Floating Toast Notification */}
      <Toast toast={toast} />
    </div>
  );
}
