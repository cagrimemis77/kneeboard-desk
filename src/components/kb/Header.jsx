import { useEffect, useState } from "react";
import { Settings, Printer, LogOut } from "lucide-react";

const LOGO_URL = "https://customer-assets-jt897jd0.emergentagent.net/job_kneeboard-desk--1sakhxhy/artifacts/a803df9d9feea476_Gemini_Generated_Image_2f9ba2f9ba2f9ba2__1_-removebg-preview.png";
import { toast } from "sonner";
import { logOut } from "@/lib/auth";

const ZuluClock = () => {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="hidden items-center gap-2 rounded-md border border-[#1E293B] bg-[#0B0F19] px-3 py-2 md:flex" data-testid="zulu-clock">
      <span className="h-2 w-2 rounded-full bg-emerald-400 kb-blink" />
      <span className="font-mono text-sm text-emerald-400">{now.toISOString().slice(11, 19)}Z</span>
      <span className="kb-label">UTC</span>
    </div>
  );
};

export default function Header({ onOpenSettings, user }) {
  const handleLogout = () => {
    logOut();
    toast.success("Hesaptan çıkış yapıldı");
  };

  return (
    <header className="border-b border-[#1E293B] bg-[#0B0F19]">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-3 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <img src={LOGO_URL} alt="Digital Kneeboard Logo" className="w-9 h-9 rounded-xl object-cover shrink-0" data-testid="app-logo" />
          <div>
            <h1 className="text-lg font-bold leading-tight tracking-tight text-slate-100 sm:text-xl" data-testid="app-title">Dijital Kneeboard</h1>
            <p className="kb-label">Simülasyon Brifing Masası</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ZuluClock />
          <div className="flex items-center gap-2 rounded-md border border-[#1E293B] bg-[#0B0F19] px-3 py-1.5">
            <div className="hidden sm:flex flex-col items-end text-right">
              <p className="text-sm font-semibold text-slate-100">{user?.email}</p>
              <p className="text-xs text-slate-400">Uçuş Sefer Defteri</p>
            </div>
            <button onClick={handleLogout} className="kb-btn !px-2.5 text-slate-300 hover:text-rose-400 transition-colors" title="Hesaptan çıkış yap" data-testid="btn-logout">
              <LogOut size={16} /><span className="hidden sm:inline">Çıkış</span>
            </button>
          </div>
          <button className="kb-btn" onClick={() => window.print()} title="Aktif kontrol listesi ve METAR brifingini yazdır" data-testid="btn-print-kneeboard">
            <Printer size={18} /><span className="hidden lg:inline">Kneeboard Yazdır</span>
          </button>
          <button className="kb-btn" onClick={onOpenSettings} title="Limit ve kokpit ayarları" data-testid="btn-open-settings">
            <Settings size={18} /><span className="hidden lg:inline">Ayarlar</span>
          </button>
        </div>
      </div>
    </header>
  );
}
