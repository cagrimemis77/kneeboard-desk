import { useState } from "react";
import { signIn, signUp, logOut } from "@/lib/auth";
import { toast } from "sonner";
import { Mail, Lock, LogIn, UserPlus, ArrowLeft } from "lucide-react";

export default function LoginForm({ onAuthSuccess }) {
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return toast.error("E-posta ve şifre zorunludur");
    setLoading(true);
    try {
      if (mode === "login") {
        await signIn(email, password);
        toast.success("Hoş geldiniz");
      } else {
        await signUp(email, password);
        toast.success("Hesap oluşturuldu");
      }
      onAuthSuccess();
    } catch (err) {
      toast.error(err.message || "Bir hata oluştu");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center kb-grid-bg">
      <div className="kb-card w-full max-w-md p-6 sm:p-8">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-slate-100">✈️ Kneeboard</h1>
          <p className="text-slate-400 text-sm mt-1">Uçuş Sefer Defteri</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-300">
              <Mail size={16} className="mr-1.5" /> E-posta
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="kb-input w-full"
              placeholder="orcun@example.com"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-300">
              <Lock size={16} className="mr-1.5" /> Şifre
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="kb-input w-full"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`kb-btn kb-btn-primary w-full py-3 disabled:opacity-50 flex items-center justify-center gap-2`}
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Yükleniyor…
              </>
            ) : mode === "login" ? (
              <>
                <LogIn size={18} /> Giriş Yap
              </>
            ) : (
              <>
                <UserPlus size={18} /> Hesap Oluştur
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-[#1E293B]">
          <p className="text-sm text-slate-400 text-center mb-4">
            Henüz hesabınız yok mu?
          </p>
          <button
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
            className="w-full py-2 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors"
          >
            {mode === "login"
              ? "Yeni hesap oluştur"
              : "Zaten hesabınız var mı? Giriş yapın"}
          </button>
        </div>
      </div>
    </div>
  );
}