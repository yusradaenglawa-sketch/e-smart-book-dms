import * as XLSX from 'xlsx';
import { DriverReport } from '../types';

export const exportDriverReportsToExcel = (reports: DriverReport[], fileName = 'Rekap_Report_Driver') => {
  const excelData = reports.map((r, index) => ({
    "No": index + 1,
    "Nama Lengkap (KTP)": r.name,
    "NIK (KTP)": r.nik || "-",
    "Tipe Driver": r.type,
    "Supervisor / OpLead": r.oplead,
    "No SIM Aktif": r.noSim || "-",
    "No HP / WhatsApp": r.telp || "-",
    "Tanggal Lahir": r.tglLahir || "-",
    "Alamat Lengkap": r.alamat || "-",
    "Cabang Penempatan": r.cabang || "-",
    "Tanggal Join": r.joined,
    "Tanggal Pengesahan TTD": r.signedAt || "-",
    "Status Onboarding": r.status
  }));

  // Create worksheet & workbook
  const worksheet = XLSX.utils.json_to_sheet(excelData);

  // Set column widths for nice formatting in Excel
  worksheet['!cols'] = [
    { wch: 5 },  // No
    { wch: 25 }, // Nama
    { wch: 20 }, // NIK
    { wch: 22 }, // Tipe
    { wch: 20 }, // OpLead
    { wch: 18 }, // SIM
    { wch: 18 }, // HP
    { wch: 15 }, // Tgl Lahir
    { wch: 40 }, // Alamat
    { wch: 25 }, // Cabang
    { wch: 15 }, // Joined
    { wch: 22 }, // SignedAt
    { wch: 18 }  // Status
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Rekap Driver Baru");

  // Format filename with timestamp
  const timestamp = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(workbook, `${fileName}_${timestamp}.xlsx`);
};
