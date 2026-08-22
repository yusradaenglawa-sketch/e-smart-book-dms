import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Smartphone, Monitor, Flag, Eye, AlertTriangle, CheckCircle2, Video, Image as ImageIcon } from 'lucide-react';
import { MaterialSlide, DriverTypeId } from '../types';
import { MediaBlock } from './MediaBlock';

interface DriverPreviewModalProps {
  categoryName: string;
  typeId: DriverTypeId;
  slides: MaterialSlide[];
  onClose: () => void;
}

export const DriverPreviewModal: React.FC<DriverPreviewModalProps> = ({
  categoryName,
  typeId,
  slides,
  onClose
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'mobile' | 'desktop'>('mobile');

  const totalSlides = slides.length;
  const isFinalStep = currentSlideIndex === totalSlides;
  const currentSlide = slides[currentSlideIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
      <div className="flex max-h-[92vh] w-full max-w-4xl flex-col rounded-2xl bg-[#1C2230] text-white shadow-2xl overflow-hidden">
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-stone-700 px-5 py-3.5 bg-[#141824]">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E8A33D] text-[#1C2230] font-bold">
              <Eye size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-sm font-semibold text-white">
                  Pratinjau Tampilan Driver Baru
                </h3>
                <span className="rounded-md bg-amber-400/20 px-2 py-0.5 text-[11px] font-mono text-amber-300">
                  {categoryName}
                </span>
              </div>
              <p className="text-xs text-stone-400">
                Layar simulasi real-time sebelum menyebarkan link ke driver
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* View Mode Switcher */}
            <div className="flex items-center rounded-lg bg-stone-800 p-1">
              <button
                type="button"
                onClick={() => setViewMode('mobile')}
                className={`flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  viewMode === 'mobile' ? 'bg-[#E8A33D] text-[#1C2230]' : 'text-stone-400 hover:text-white'
                }`}
              >
                <Smartphone size={13} /> HP Driver
              </button>
              <button
                type="button"
                onClick={() => setViewMode('desktop')}
                className={`flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  viewMode === 'desktop' ? 'bg-[#E8A33D] text-[#1C2230]' : 'text-stone-400 hover:text-white'
                }`}
              >
                <Monitor size={13} /> Tablet / PC
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-stone-700 text-stone-400 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Main Simulated Screen Viewport */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#2A2E35]">
          <div
            className={`mx-auto transition-all duration-300 ${
              viewMode === 'mobile' ? 'max-w-md rounded-3xl border-4 border-stone-700 p-4 shadow-xl bg-[#F7F5F0]' : 'w-full rounded-2xl p-6 bg-[#F7F5F0]'
            }`}
            style={{ color: '#1C2230' }}
          >
            {/* Simulated App Header */}
            <div className="mb-4 flex items-center justify-between border-b pb-3 border-stone-300">
              <span className="text-xs font-mono font-bold text-amber-700 uppercase tracking-wider">
                e-Smart Book DMS Driver
              </span>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-semibold text-amber-800">
                {isFinalStep ? "Langkah 2: Surat Pernyataan" : `Slide ${currentSlideIndex + 1} dari ${totalSlides}`}
              </span>
            </div>

            {!isFinalStep && currentSlide ? (
              <div className="space-y-4">
                {/* Slide Title */}
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-stone-500">
                    SLIDE MODULE #{currentSlide.slideNumber} • {typeId.toUpperCase()}
                  </span>
                  <h2 className="font-display text-lg font-bold text-[#1C2230]">
                    {currentSlide.title}
                  </h2>
                </div>

                {/* Media Component */}
                <MediaBlock type={currentSlide.media} label={currentSlide.mediaLabel} mediaUrl={currentSlide.mediaUrl} />

                {/* Body Text */}
                <p className="text-xs leading-relaxed text-stone-800">
                  {currentSlide.body}
                </p>

                {/* Bullet Points if present */}
                {currentSlide.bulletPoints && currentSlide.bulletPoints.length > 0 && (
                  <div className="rounded-xl border border-stone-200 bg-white p-3 shadow-2xs">
                    <span className="text-[11px] font-bold text-stone-700 block mb-1">Poin Penting SOP Slide Ini:</span>
                    <ul className="space-y-1 text-xs text-stone-700">
                      {currentSlide.bulletPoints.map((bp, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                          <span>{bp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Callout Text if present */}
                {currentSlide.calloutText && (
                  <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                    <AlertTriangle size={15} className="mt-0.5 shrink-0 text-amber-600" />
                    <span>{currentSlide.calloutText}</span>
                  </div>
                )}
              </div>
            ) : (
              /* Simulated Statement Letter / Signature Step */
              <div className="space-y-4 text-xs">
                <div className="rounded-xl bg-amber-500/10 p-3 border border-amber-300">
                  <span className="font-bold text-amber-800 uppercase block text-[11px]">Surat Pernyataan Resmi</span>
                  <p className="text-stone-700 mt-1">
                    Driver baru akan mengisi Nama, SIM, No HP, mencentang persetujuan SOP, dan membubuhkan Tanda Tangan Digital langsung di layar ponsel ini.
                  </p>
                </div>

                <div className="space-y-2 rounded-xl border border-stone-300 bg-white p-3">
                  <p className="font-bold text-stone-800">Preview Form Pendaftaran & TTD Driver:</p>
                  <div className="h-8 rounded-lg bg-stone-100 border border-stone-200 px-3 flex items-center text-stone-400">
                    [ Form Nama Lengkap ]
                  </div>
                  <div className="h-8 rounded-lg bg-stone-100 border border-stone-200 px-3 flex items-center text-stone-400">
                    [ Form Nomor SIM ]
                  </div>
                  <div className="h-16 rounded-lg border-2 border-dashed border-stone-300 bg-stone-50 flex items-center justify-center text-stone-400 font-mono text-[11px]">
                    [ Area Pad Tanda Tangan Digital Driver ]
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Slide Controller Navigation */}
            <div className="mt-6 flex items-center justify-between border-t border-stone-300 pt-3">
              <button
                type="button"
                disabled={currentSlideIndex === 0}
                onClick={() => setCurrentSlideIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 disabled:opacity-40"
              >
                <ChevronLeft size={14} /> Slide Sebelumnya
              </button>

              <span className="text-[11px] font-mono text-stone-500">
                {currentSlideIndex + 1} / {totalSlides + 1}
              </span>

              <button
                type="button"
                disabled={isFinalStep}
                onClick={() => setCurrentSlideIndex((i) => Math.min(totalSlides, i + 1))}
                className="inline-flex items-center gap-1 rounded-lg bg-[#1C2230] px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-40"
              >
                Lanjut <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-stone-700 bg-[#141824] px-5 py-3">
          <p className="text-xs text-stone-400">
            ✅ Materi ini siap dikirimkan via link WhatsApp oleh Operation Lead.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#E8A33D] px-4 py-2 text-xs font-bold text-[#1C2230] hover:bg-amber-400 transition"
          >
            Selesai Review Pratinjau
          </button>
        </div>
      </div>
    </div>
  );
};
