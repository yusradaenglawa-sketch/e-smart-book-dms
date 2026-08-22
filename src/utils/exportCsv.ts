import { DriverReport } from '../types';

const spreadsheetFormulaPrefix = /^[=+\-@]/;

function escapeCsvValue(value: unknown): string {
  const raw = String(value ?? '');
  const safe = spreadsheetFormulaPrefix.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function exportDriverReportsToCsv(reports: DriverReport[], fileName = 'Rekap_Report_Driver'): void {
  const rows = reports.map((report, index) => [
    index + 1,
    report.name,
    report.nik || '-',
    report.type,
    report.oplead,
    report.noSim || '-',
    report.telp || '-',
    report.tglLahir || '-',
    report.alamat || '-',
    report.cabang || '-',
    report.joined,
    report.signedAt || '-',
    report.status,
  ]);
  const headers = [
    'No',
    'Nama Lengkap (KTP)',
    'NIK (KTP)',
    'Tipe Driver',
    'Supervisor / OpLead',
    'No SIM Aktif',
    'No HP / WhatsApp',
    'Tanggal Lahir',
    'Alamat Lengkap',
    'Cabang Penempatan',
    'Tanggal Join',
    'Tanggal Pengesahan TTD',
    'Status Onboarding',
  ];

  const csv = [headers, ...rows]
    .map((row) => row.map(escapeCsvValue).join(','))
    .join('\r\n');
  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const timestamp = new Date().toISOString().slice(0, 10);
  anchor.href = url;
  anchor.download = `${fileName}_${timestamp}.csv`;
  anchor.click();
  URL.revokeObjectURL(url);
}
