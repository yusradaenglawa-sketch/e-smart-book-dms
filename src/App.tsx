import React, { useState } from 'react';
import { BookOpen, MapPin, Send, ShieldCheck, Circle } from 'lucide-react';
import { DriverReport, DriverFormData, DriverTypeId, CategoryMaterialsMap, OpLeadUser } from './types';
import { INITIAL_REPORT, INITIAL_CATEGORY_MATERIALS, INITIAL_OPLEAD_USERS } from './data/mockData';
import { DriverFlow } from './components/DriverFlow';
import { OpLeadFlow } from './components/OpLeadFlow';
import { AdminFlow } from './components/AdminFlow';
import { DriverDetailModal } from './components/DriverDetailModal';
import { Toast, useToast } from './components/Toast';

const ROLES = [
  { id: "driver", label: "Driver Baru", icon: MapPin, sub: "Baca materi & tanda tangan" },
  { id: "oplead", label: "Operation Lead", icon: Send, sub: "Bagikan link & pantau" },
  { id: "admin", label: "Admin Head Office", icon: ShieldCheck, sub: "Kelola materi & report" },
];

export default function App() {
  const [role, setRole] = useState<string>("driver");
  const [reports, setReports] = useState<DriverReport[]>(INITIAL_REPORT);
  const [categoryMaterials, setCategoryMaterials] = useState<CategoryMaterialsMap>(INITIAL_CATEGORY_MATERIALS);
  const [opLeadUsers, setOpLeadUsers] = useState<OpLeadUser[]>(INITIAL_OPLEAD_USERS);
  const [selectedDriverForModal, setSelectedDriverForModal] = useState<DriverReport | null>(null);
  const [toast, showToast] = useToast();

  const handleCompleteDriver = (data: DriverFormData, typeId: DriverTypeId) => {
    const typeLabelMap: Record<DriverTypeId, string> = {
      passenger: "Driver Passenger",
      trade: "Driver Trade Assistant",
      mining: "Driver Mining"
    };

    const newReportItem: DriverReport = {
      id: reports.length + 1,
      name: data.nama,
      nik: data.nik,
      type: typeLabelMap[typeId],
      typeId: typeId,
      oplead: "Andi Prasetyo",
      joined: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: "Selesai",
      noSim: data.noSim,
      telp: data.telp,
      tglLahir: data.tglLahir,
      alamat: data.alamat,
      cabang: data.cabang,
      signedAt: new Date().toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + " WIB",
      signatureDataUrl: data.signatureDataUrl
    };

    setReports((prev) => [newReportItem, ...prev]);
  };

  const currentRoleObj = ROLES.find((r) => r.id === role) || ROLES[0];

  return (
    <div style={{ fontFamily: "var(--font-body)", background: "#F7F5F0", minHeight: "100vh" }} className="min-h-screen w-full">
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
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl shadow-xs" style={{ background: "#1C2230" }}>
              <BookOpen size={20} style={{ color: "#E8A33D" }} />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold leading-none tracking-tight" style={{ color: "#1C2230" }}>
                e-Smart Book
              </h1>
              <p className="mt-1 text-xs font-medium" style={{ color: "#8A8270" }}>
                Onboarding &amp; Surat Pernyataan Driver Baru
              </p>
            </div>
          </div>

          <div className="flex rounded-xl border p-1 shadow-2xs" style={{ borderColor: "#D8D3C7", background: "#fff" }}>
            {ROLES.map((r) => {
              const Icon = r.icon;
              const active = role === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className="flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all"
                  style={active ? { background: "#1C2230", color: "#fff" } : { color: "#6B6558" }}
                >
                  <Icon size={14} /> {r.label}
                </button>
              );
            })}
          </div>
        </header>

        {/* Demo Indicator Pill */}
        <div className="mt-4 flex items-center justify-between">
          <span
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium"
            style={{ background: "#FBEBD2", color: "#8A5B14" }}
          >
            <Circle size={6} fill="#E8A33D" style={{ color: "#E8A33D" }} /> Mode Demo — Menampilkan alur {currentRoleObj.sub.toLowerCase()}
          </span>

          <span className="text-xs font-mono hidden sm:inline" style={{ color: "#8A8270" }}>
            v2.4.0 • PT Logistics Fleet System
          </span>
        </div>

        {/* Dynamic View Role Content */}
        <main className="mt-6">
          {role === "driver" && (
            <DriverFlow 
              categoryMaterials={categoryMaterials}
              showToast={showToast} 
              onCompleteDriver={handleCompleteDriver} 
            />
          )}

          {role === "oplead" && (
            <OpLeadFlow 
              report={reports} 
              opLeadUsers={opLeadUsers}
              showToast={showToast} 
              onSelectDriver={(d) => setSelectedDriverForModal(d)}
            />
          )}

          {role === "admin" && (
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

      {/* Floating Toast Notification */}
      <Toast toast={toast} />
    </div>
  );
}

