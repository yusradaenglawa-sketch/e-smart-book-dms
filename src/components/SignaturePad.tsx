import React, { useRef, useEffect } from 'react';
import { RotateCcw } from 'lucide-react';

interface SignaturePadProps {
  onChange: (hasInk: boolean, dataUrl?: string) => void;
}

export const SignaturePad: React.FC<SignaturePadProps> = ({ onChange }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);
  const hasInk = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ratio = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(ratio, ratio);
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#1C2230';
    }
  }, []);

  const pos = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return { x: 0, y: 0 };
    const rect = canvasRef.current.getBoundingClientRect();
    const touchEvent = e as React.TouchEvent<HTMLCanvasElement>;
    const mouseEvent = e as React.MouseEvent<HTMLCanvasElement>;
    const clientX = touchEvent.touches ? touchEvent.touches[0].clientX : mouseEvent.clientX;
    const clientY = touchEvent.touches ? touchEvent.touches[0].clientY : mouseEvent.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const start = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    drawing.current = true;
    const { x, y } = pos(e);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.beginPath();
      ctx.moveTo(x, y);
    }
  };

  const move = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!drawing.current || !canvasRef.current) return;
    if ('touches' in e) {
      // prevent scrolling while signing on mobile
      e.preventDefault();
    }
    const { x, y } = pos(e);
    const ctx = canvasRef.current.getContext('2d');
    if (ctx) {
      ctx.lineTo(x, y);
      ctx.stroke();
      if (!hasInk.current) {
        hasInk.current = true;
      }
      onChange(true, canvasRef.current.toDataURL());
    }
  };

  const end = () => {
    drawing.current = false;
    if (canvasRef.current && hasInk.current) {
      onChange(true, canvasRef.current.toDataURL());
    }
  };

  const clear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      hasInk.current = false;
      onChange(false, undefined);
    }
  };

  return (
    <div>
      <div
        className="relative rounded-xl border-2 border-dashed transition-colors"
        style={{ borderColor: "#C9C2AE", background: "#FBFAF6" }}
      >
        <canvas
          ref={canvasRef}
          className="h-40 w-full cursor-crosshair touch-none rounded-xl"
          onMouseDown={start}
          onMouseMove={move}
          onMouseUp={end}
          onMouseLeave={end}
          onTouchStart={start}
          onTouchMove={move}
          onTouchEnd={end}
        />
        <span
          className="pointer-events-none absolute bottom-2.5 left-3 text-[11px] font-medium select-none"
          style={{ color: "#B3AC98", fontFamily: "var(--font-mono)" }}
        >
          [ Area Tanda Tangan ] Bubuhkan tanda tangan digital di sini
        </span>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <button
          type="button"
          onClick={clear}
          className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline"
          style={{ color: "#6B6558" }}
        >
          <RotateCcw size={13} /> Hapus tanda tangan
        </button>
        <span className="text-[11px]" style={{ color: "#8A8270" }}>
          Format TTD Digital Legitimasi Internal
        </span>
      </div>
    </div>
  );
};
