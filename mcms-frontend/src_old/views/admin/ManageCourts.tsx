import { useState } from "react";
import { api } from "@/services";
import { useCommon } from "@/state/common.store";

export default function ManageCourts() {
  const { competitions, rounds, loadAll } = useCommon();
  const [competitionId, setComp] = useState("c1");
  const [roundId, setRound] = useState("r1");
  const [courts, setCourts] = useState<any[]>([]);
  const [busy, setBusy] = useState(false);

  const loadCourts = async () => { const res = await api.listCourts(competitionId); setCourts(res); };

  const assign = async () => {
    setBusy(true);
    try {
      await api.assignCourt({
        id: Date.now().toString(), competitionId, roundId, courtroomNumber: Math.floor(Math.random() * 10) + 1,
        petitionerTeamCode: "SCLMCC1", respondentTeamCode: "SCLMCC2",
        judges: [{ title: "Mr", name: "Judge Test" }], managerName: "CM-Temp", courtPassword: "123"
      });
      await loadCourts();
    } finally { setBusy(false); }
  };

  const remove = async (id: string) => { await api.deleteCourt(id); await loadCourts(); };

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-xl font-semibold">Manage Courts</h1>
      <div className="mt-4 flex gap-2">
        <button onClick={assign} disabled={busy} className="px-4 py-2 rounded bg-[#0A66C2] text-white">Assign New Court</button>
        <button onClick={loadCourts} className="px-4 py-2 rounded border">Refresh</button>
      </div>
      <ul className="mt-6 space-y-2">
        {courts.map(c =>
          <li key={c.id} className="border rounded p-3 flex justify-between">
            <div>Court {c.courtroomNumber} — {c.petitionerTeamCode} vs {c.respondentTeamCode}</div>
            <button onClick={() => remove(c.id)} className="text-red-500 text-sm">Delete</button>
          </li>
        )}
      </ul>
    </main>
  );
}
