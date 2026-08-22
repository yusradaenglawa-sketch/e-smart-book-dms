import React, { useState } from 'react';
import { Video, Image as ImageIcon, Maximize2, X, AlertCircle } from 'lucide-react';

interface MediaBlockProps {
  type: 'video' | 'image';
  label: string;
  mediaUrl?: string;
  allowZoom?: boolean;
}

export const MediaBlock: React.FC<MediaBlockProps> = ({
  type,
  label,
  mediaUrl,
  allowZoom = true,
}) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const isVideo = type === 'video';
  const hasUrl = Boolean(mediaUrl && mediaUrl.trim().length > 0 && !imgError);

  return (
    <>
      <div
        className="group relative overflow-hidden rounded-2xl border transition-all shadow-xs"
        style={{ borderColor: '#D8D3C7', background: '#F7F5F0' }}
      >
        {/* Render Image if URL is present and not video */}
        {!isVideo && hasUrl ? (
          <div className="relative aspect-[16/10] sm:aspect-video w-full overflow-hidden bg-slate-900">
            {!isLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-stone-200 animate-pulse text-stone-400">
                <ImageIcon size={32} className="opacity-50" />
              </div>
            )}
            <img
              src={mediaUrl}
              alt={label}
              referrerPolicy="no-referrer"
              onLoad={() => setIsLoaded(true)}
              onError={() => setImgError(true)}
              className={`h-full w-full object-contain bg-slate-950 transition-transform duration-300 group-hover:scale-[1.01] ${
                isLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {/* Gradient Overlay for Caption */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none pt-8" />

            {/* Top Badge */}
            <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 rounded-lg bg-black/70 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-amber-300 shadow-sm">
              <ImageIcon size={13} />
              <span>Visual Materi ASSA</span>
            </div>

            {/* Expand button */}
            {allowZoom && (
              <button
                type="button"
                onClick={() => setIsZoomed(true)}
                className="absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-lg bg-black/70 text-white backdrop-blur-md hover:bg-amber-500 hover:text-stone-950 transition shadow-sm cursor-pointer"
                title="Perbesar Gambar (Layar Penuh)"
              >
                <Maximize2 size={14} />
              </button>
            )}

            {/* Bottom Caption Bar */}
            <div className="absolute bottom-0 inset-x-0 p-3 text-white">
              <p className="text-xs font-semibold leading-snug drop-shadow-sm line-clamp-1">
                {label}
              </p>
              {allowZoom && (
                <p className="text-[10px] text-amber-200/90 mt-0.5">
                  Klik tombol perbesar (pojok kanan atas) untuk melihat detail gambar
                </p>
              )}
            </div>
          </div>
        ) : isVideo && hasUrl ? (
          /* Video Player / Link */
          <div className="relative aspect-video w-full overflow-hidden bg-stone-950 flex flex-col items-center justify-center p-4 text-white">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-500 text-stone-900 shadow-lg mb-2">
              <Video size={28} />
            </div>
            <p className="text-xs font-bold text-center px-4">{label}</p>
            <p className="text-[11px] text-stone-400 mt-1">Video peragaan simulasi operasional</p>
          </div>
        ) : (
          /* Placeholder Fallback */
          <div className="flex min-h-48 flex-col items-center justify-center gap-3 p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-800 shadow-xs">
              {isVideo ? <Video size={24} /> : <ImageIcon size={24} />}
            </div>
            <div>
              <span className="inline-block rounded-md bg-stone-200/80 px-2 py-0.5 text-[10px] font-mono font-bold uppercase text-stone-700">
                {type === 'video' ? 'Video Simulasi' : 'Ilustrasi / Diagram'}
              </span>
              <h4 className="mt-1.5 text-xs font-bold text-stone-800">
                {label}
              </h4>
              <p className="mt-0.5 text-[11px] text-stone-500">
                {imgError ? 'Gambar eksternal sedang diproses' : 'Materi visual panduan kerja e-Smart Book'}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Lightbox / Zoom Modal */}
      {isZoomed && !isVideo && hasUrl && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm animate-fadeIn"
          onClick={() => setIsZoomed(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl bg-[#1C2230] p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-3 py-2 border-b border-stone-700">
              <span className="text-xs font-semibold text-amber-400 flex items-center gap-1.5">
                <ImageIcon size={14} /> {label}
              </span>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-stone-400 hover:bg-stone-800 hover:text-white transition"
              >
                <X size={18} />
              </button>
            </div>
            <div className="overflow-auto max-h-[78vh] flex items-center justify-center p-2">
              <img
                src={mediaUrl}
                alt={label}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

