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

