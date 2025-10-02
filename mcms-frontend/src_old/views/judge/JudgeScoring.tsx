import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { api } from "../../services";
import { useCommon } from "../../state/common.store";
import type { RubricItem } from "../../types";

export default function JudgeScoring() {
  const nav = useNavigate();
  const qs = new URLSearchParams(useLocation().search);
  const fixtureId = qs.get("fixtureId") || "";
  const judge = qs.get("judge") || "";
  const { competitions, fixtures, loadAll } = useCommon();
  const [rubric, setRubric] = useState<RubricItem[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => { loadAll(); }, [loadAll]);

  const fixture = useMemo(() => fixtures.find(f => f.id === fixtureId), [fixtures, fixtureId]);
  const comp = useMemo(() => competitions.find(c => c.id === fixture?.competitionId), [competitions, fixture]);

  useEffect(() => {
    if (comp) api.getRubricByCompetition(comp.id).then(setRubric);
  }, [comp]);

  // simple per-speaker score sheet
  const [scoresP1, setP1] = useState<Record<string, number>>({});
  const [scoresP2, setP2] = useState<Record<string, number>>({});
  const [scoresR1, setR1] = useState<Record<string, number>>({});
  const [scoresR2, setR2] = useState<Record<string, number>>({});

  const onSubmit = async () => {
    setBusy(true);
    try {
      await api.submitBallot({ fixtureId, judgeName: judge, scores: { scoresP1, scoresP2, scoresR1, scoresR2 } });
      nav("/judge/thanks");
    } catch (e: any) { alert(e.message || "Submit failed"); } finally { setBusy(false); }
  };

  if (!fixture || !comp) return <div className="p-6">Loading…</div>;

  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-xl font-semibold">Scoring — {comp.competitionName}</h1>
      <p className="text-sm text-neutral-600">Round: {fixture.roundLabel} · Court: {fixture.courtroomNumber} · Judge: {judge}</p>

      <div className="grid md:grid-cols-2 gap-4 mt-6">
        <div className="border rounded-xl p-4">
          <h2 className="font-semibold">Petitioner — {fixture.petitionerTeamCode}</h2>
          <h3 className="mt-2 text-sm font-medium">Speaker 1</h3>
          {rubric.map(r =>
            <div key={r.label} className="flex justify-between items-center mt-1">
              <span>{r.label} <span className="text-xs text-neutral-500">(Max {r.max})</span></span>
              <input type="number" className="w-24 border rounded p-1" min={0} max={r.max}
                value={scoresP1[r.label] || 0} onChange={e => setP1(s => ({ ...s, [r.label]: Number(e.target.value) }))} />
            </div>
          )}
          <h3 className="mt-4 text-sm font-medium">Speaker 2</h3>
          {rubric.map(r =>
            <div key={r.label} className="flex justify-between items-center mt-1">
              <span>{r.label} <span className="text-xs text-neutral-500">(Max {r.max})</span></span>
              <input type="number" className="w-24 border rounded p-1" min={0} max={r.max}
                value={scoresP2[r.label] || 0} onChange={e => setP2(s => ({ ...s, [r.label]: Number(e.target.value) }))} />
            </div>
          )}
        </div>

        <div className="border rounded-xl p-4">
          <h2 className="font-semibold">Respondent — {fixture.respondentTeamCode}</h2>
          <h3 className="mt-2 text-sm font-medium">Speaker 1</h3>
          {rubric.map(r =>
            <div key={r.label} className="flex justify-between items-center mt-1">
              <span>{r.label} <span className="text-xs text-neutral-500">(Max {r.max})</span></span>
              <input type="number" className="w-24 border rounded p-1" min={0} max={r.max}
                value={scoresR1[r.label] || 0} onChange={e => setR1(s => ({ ...s, [r.label]: Number(e.target.value) }))} />
            </div>
          )}
          <h3 className="mt-4 text-sm font-medium">Speaker 2</h3>
          {rubric.map(r =>
            <div key={r.label} className="flex justify-between items-center mt-1">
              <span>{r.label} <span className="text-xs text-neutral-500">(Max {r.max})</span></span>
              <input type="number" className="w-24 border rounded p-1" min={0} max={r.max}
                value={scoresR2[r.label] || 0} onChange={e => setR2(s => ({ ...s, [r.label]: Number(e.target.value) }))} />
            </div>
          )}
        </div>
      </div>

      <button disabled={busy} onClick={onSubmit} className="mt-6 rounded-xl bg-[#0A66C2] text-white px-5 py-2">
        {busy ? "Submitting…" : "Submit Ballot"}
      </button>
    </main>
  );
}
