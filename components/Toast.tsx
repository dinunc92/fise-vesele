"use client";
import { createContext, useContext, useState, useCallback } from "react";

type Toast = { id: number; text: string };
type Ctx = { show: (text: string) => void };

const ToastCtx = createContext<Ctx | null>(null);
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const show = useCallback((text: string) => {
    const id = Date.now();
    setToasts(t => [...t, { id, text }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 1800);
  }, []);
  return (
    <ToastCtx.Provider value={{ show }}>
      {children}
      <div className="fixed top-4 right-4 space-y-2 z-[60]">
        {toasts.map(t => (
          <div key={t.id} className="toast-enter rounded-xl border bg-white/90 px-4 py-2 shadow">
            {t.text}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
export const useToast = () => {
  const ctx = useContext(ToastCtx);
  if (!ctx) throw new Error("ToastProvider missing");
  return ctx;
};
