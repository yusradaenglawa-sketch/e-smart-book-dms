import React from 'react';
import { CheckCircle2, Flag, Lock } from 'lucide-react';

export interface RouteStep {
  id: string;
  title: string;
  flag?: boolean;
}

interface RouteLineProps {
  steps: RouteStep[];
  currentIndex: number;
  onJump: (index: number) => void;
}

export const RouteLine: React.FC<RouteLineProps> = ({ steps, currentIndex, onJump }) => {
  return (
    <div className="flex flex-col">
      {steps.map((s, i) => {
        const state = i < currentIndex ? "done" : i === currentIndex ? "current" : "locked";
        const isLast = i === steps.length - 1;
        return (
          <div key={s.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <button
                type="button"
                onClick={() => onJump(i)}
                disabled={state === "locked"}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold transition"
                style={
                  state === "done"
                    ? { background: "#2F6F4E", borderColor: "#2F6F4E", color: "#fff" }
                    : state === "current"
                    ? { background: "#1C2230", borderColor: "#E8A33D", color: "#E8A33D", boxShadow: "0 0 0 3px rgba(232,163,61,0.25)" }
                    : { background: "#EFEBE1", borderColor: "#D8D3C7", color: "#B3AC98" }
                }
                title={s.title}
              >
                {state === "done" ? (
                  <CheckCircle2 size={16} />
                ) : s.flag ? (
                  <Flag size={14} />
                ) : state === "locked" ? (
                  <Lock size={13} />
                ) : (
                  String(i + 1).padStart(2, "0")
                )}
              </button>
              {!isLast && (
                <div
                  className="w-[2px] flex-1"
                  style={{
                    minHeight: 28,
                    background:
                      state === "done"
                        ? "#2F6F4E"
                        : "repeating-linear-gradient(to bottom, #D8D3C7 0, #D8D3C7 4px, transparent 4px, transparent 8px)",
                  }}
                />
              )}
            </div>
            <div className="pb-7 pt-1.5">
              <p
                className="text-sm font-medium leading-tight"
                style={{ color: state === "locked" ? "#B3AC98" : "#2A2E35" }}
              >
                {s.title}
              </p>
              <p className="mt-0.5 text-xs" style={{ color: "#A79F8C" }}>
                {state === "done" ? "Sudah dibaca" : state === "current" ? "Sedang dibaca" : "Terkunci"}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
