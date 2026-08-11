import React, { useState, useCallback } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  toast: string | null;
}

export const Toast: React.FC<ToastProps> = ({ toast }) => {
  if (!toast) return null;
  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-white shadow-lg"
      style={{ background: "#1C2230", animation: "esb-toast-in .25s ease-out" }}
    >
      <CheckCircle2 size={16} style={{ color: "#E8A33D" }} />
      {toast}
    </div>
  );
};

export function useToast(): [string | null, (msg: string) => void] {
  const [toast, setToast] = useState<string | null>(null);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback((msg: string) => {
    setToast(msg);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToast(null), 2800);
  }, []);

  return [toast, show];
}
