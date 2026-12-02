import { useState, useEffect } from "react";
import { toast } from "sonner";
import { uid, matchProfile } from "@/lib/store";
import { getFlightLogs, saveFlightLog, updateFlightLog, deleteFlightLog } from "@/lib/firestore";
import LogForm from "./LogForm";
import AircraftStats from "./AircraftStats";
import KpiCards from "./KpiCards";
import LogTable from "./LogTable";
import LandingChart from "./LandingChart";

export default function LogbookTab({ state, setState, userId }) {
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

  // --- SAYFA AÇILDIĞINDA FIREBASE'DEN VERİLERİ ÇEK ---
  useEffect(() => {
    if (!userId) return;
    const loadLogs = async () => {
      try {
        const logs = await getFlightLogs(userId);
        // Firebase'den gelen veriyi state'e yaz
        setState((s) => ({ ...s, logs }));
      } catch (err) {
        toast.error("Kayıtlar yüklenemedi: " + err.message);
      } finally {
        setLoading(false);
      }
    };
    loadLogs();
  }, [userId, setState]);

  const autoProfile = (type) => {
    const p = matchProfile(type, state.settings.aircraftProfiles);
    if (!p || p.id === state.settings.activeProfileId) return;
    setState((s) => ({ ...s, settings: { ...s.settings, activeProfileId: p.id } }));
    toast.info(`Limit profili otomatik seçildi: ${p.name}`, { id: "auto-profile" });
  };

  // --- KAYDET (Yeni veya Güncelle) ---
  const save = async (entry) => {
    if (!userId) return;
    try {
      if (editing) {
        // Mevcut kaydı Firebase'te güncelle
        await updateFlightLog(editing.id, entry, userId);

        // Yerel state'i de güncelle
        setState((s) => ({
          ...s,
          logs: s.logs.map((l) => (l.id === editing.id ? { ...entry, id: l.id } : l)),
        }));
        setEditing(null);
        toast.success("Kayıt güncellendi");
      } else {
        // Yeni kaydı Firebase'e ekle
        const docRef = await saveFlightLog(entry, userId);

        // Firebase'den dönen ID'yi yerel kayda ekle
        const entryWithId = { ...entry, id: docRef.id };

        setState((s) => ({
          ...s,
          logs: [entryWithId, ...s.logs],
        }));
        toast.success("Kayıt deftere eklendi");
      }
    } catch (err) {
      toast.error("Kaydetme hatası: " + err.message);
    }
  };

  // --- SİL ---
  const remove = async (id) => {
    if (!window.confirm("Bu kayıt silinsin mi?")) return;
    if (!userId) return;
    try {
      // Firebase'ten sil
      await deleteFlightLog(id, userId);

      // Yerel state'den de sil
      setState((s) => ({ ...s, logs: s.logs.filter((l) => l.id !== id) }));
      if (editing?.id === id) setEditing(null);
      toast.success("Kayıt silindi");
    } catch (err) {
      toast.error("Silme hatası: " + err.message);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-400">
        Firebase'den kayıtlar yükleniyor…
      </div>
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[380px_minmax(0,1fr)] kb-rise" data-testid="logbook-tab">
      <LogForm
        key={editing?.id || "new"}
        initial={editing}
        onSave={save}
        onCancel={() => setEditing(null)}
        onTypeChange={autoProfile}
        profiles={state.settings.aircraftProfiles || []}
      />
      <div className="min-w-0 space-y-5">
        <KpiCards logs={state.logs} settings={state.settings} />
        <LandingChart logs={state.logs} settings={state.settings} />
        <AircraftStats logs={state.logs} settings={state.settings} />
        <LogTable
          logs={state.logs}
          settings={state.settings}
          onDelete={remove}
          onEdit={setEditing}
          editingId={editing?.id}
        />
      </div>
    </div>
  );
}
