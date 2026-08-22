export type DriverTypeId = 'passenger' | 'trade' | 'mining';

export interface DriverTypeOption {
  id: DriverTypeId;
  label: string;
  iconName: string;
  desc: string;
}

export type SlideLayout = 'standard' | 'split-media' | 'full-media' | 'bullet-list';

export interface MaterialSlide {
  id: string;
  slideNumber: number;
  title: string;
  body: string;
  bulletPoints?: string[];
  media: 'image' | 'video';
  mediaLabel: string;
  mediaUrl?: string;
  calloutText?: string;
  layout?: SlideLayout;
}

export type CategoryMaterialsMap = Record<DriverTypeId, MaterialSlide[]>;

export type DriverStatus = 'Belum Mulai' | 'Sedang Membaca' | 'Menunggu TTD' | 'Selesai';

export interface DriverReport {
  id: number;
  name: string;
  nik?: string;
  type: string;
  typeId: DriverTypeId;
  oplead: string;
  joined: string;
  status: DriverStatus;
  noSim?: string;
  telp?: string;
  tglLahir?: string;
  alamat?: string;
  cabang?: string;
  signedAt?: string;
  signatureDataUrl?: string;
}

export interface DriverFormData {
  nama: string;
  nik: string;
  noSim: string;
  telp: string;
  tglLahir: string;
  alamat: string;
  cabang: string;
  setuju: boolean;
  signatureDataUrl?: string;
}

export interface OpLeadUser {
  id: string;
  name: string;
  username: string;
  password?: string;
  cabang: string;
  status: 'Aktif' | 'Nonaktif';
  createdAt: string;
}

export type UserRole = 'DRIVER' | 'OPERATION_LEAD' | 'ADMIN_HEAD_OFFICE';

export interface AuthUser {
  id: string;
  username: string;
  role: 'OPERATION_LEAD' | 'ADMIN_HEAD_OFFICE';
  displayName: string;
  cabang: string;
}

export interface AuthSession {
  token: string;
  user: AuthUser;
  expiresAt: number; // epoch ms
}

export interface MaterialPage {
  pageNumber: number;
  title: string;
  body: string;
  bulletPoints?: string[];
  mediaType?: 'image' | 'video';
  mediaLabel?: string;
  mediaUrl?: string;
  calloutText?: string;
  layout?: SlideLayout;
}

export interface MaterialModuleData {
  id?: string;
  title: string;
  description: string;
  driverTypes: string[] | string;
  externalLinkUrl?: string | null;
  externalLinkLabel?: string | null;
  pages: MaterialPage[];
  updatedAt?: string;
  updatedBy: string;
}

export interface DriverSubmissionData {
  id?: string;
  refCode: string;
  driverName: string;
  nikKtp: string;
  noHp: string;
  driverType: string;
  cabangHub: string;
  tanggalLahir?: string | null;
  alamatLengkap?: string | null;
  jabatan?: string | null;
  kotaPenempatan?: string | null;
  operationLeadName?: string | null;
  progressPercent: number;
  currentPageIndex: number;
  totalPages: number;
  isCompleted: boolean;
  isSigned: boolean;
  signedAt?: string | null;
  signatureUrl?: string | null;
  startedAt: string;
  completedAt?: string | null;
  readingDurationMinutes?: number | null;
  suratPernyataanData?: Record<string, boolean> | null;
}

export interface OperationLeadLinkData {
  id?: string;
  token: string;
  operationLeadName: string;
  cabangHub: string;
  driverType: string;
  selectedModuleIds?: string[] | null;
  selectedModuleTitles?: string[] | null;
  targetDriverName?: string | null;
  targetDriverHp?: string | null;
  createdAt: string;
  status: string;
  submissionCount: number;
}
