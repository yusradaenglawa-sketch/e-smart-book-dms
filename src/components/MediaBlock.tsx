import React from 'react';
import { Video, Image as ImageIcon } from 'lucide-react';

interface MediaBlockProps {
  type: 'video' | 'image';
  label: string;
}

export const MediaBlock: React.FC<MediaBlockProps> = ({ type, label }) => {
  const Icon = type === 'video' ? Video : ImageIcon;
  return (
    <div
      className="flex h-44 flex-col items-center justify-center gap-2 rounded-xl border p-4 transition-all"
      style={{ borderColor: "#D8D3C7", background: "#EFEBE1" }}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 shadow-sm">
        <Icon size={24} style={{ color: "#3E5C76" }} />
      </div>
      <span className="text-xs font-medium text-center" style={{ color: "#6B6558", fontFamily: "var(--font-mono)" }}>
        [{type.toUpperCase()}] {label}
      </span>
      <span className="text-[11px] text-center" style={{ color: "#8A8270" }}>
        Pratinjau media operasional internal
      </span>
    </div>
  );
};
