import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { api } from "../../services";

export default function ManagerTimer(){
  const nav = useNavigate();
  const qs = new URLSearchParams(useLocation().search);
  const fixtureId = qs.get("fixtureId") || "";

  const [total,setTotal]=useState(30);
  const [times,setTimes]=useState({
    petitioner:{speaker1:0,speaker2:0,rebuttal:0},
    respondent:{speaker1:0,speaker2:0,surrebuttal:0}
  });
  const [busy,setBusy]=useState(false);

  const submit = async ()=>{
    setBusy(true);
    try{
      await api.submitTimekeeping({ fixtureId, times:{ totalAllocatedMinutes: total, ...times }});
      nav("/manager/thanks");
    } catch(e:any){ alert(e.message||"Failed"); } finally { setBusy(false); }
  };

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-xl font-semibold">Timekeeping</h1>
      <div className="mt-4 border rounded-xl p-4">
        <label className="text-sm">Total Allocated Minutes</label>
        <input type="number" className="border rounded p-2 w-32 ml-2" value={total} onChange={e=>setTotal(Number(e.target.value))}/>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div>
            <h3 className="font-medium">Petitioner</h3>
            {["speaker1","speaker2","rebuttal"].map(k=>
              <div key={k} className="mt-2 flex items-center gap-2">
                <span className="w-24 text-sm capitalize">{k}</span>
                <input type="number" className="border rounded p-1 w-24"
                  value={(times.petitioner as any)[k]}
                  onChange={e=>setTimes(t=>({ ...t, petitioner:{...t.petitioner, [k]: Number(e.target.value)} }))}/>
                <span className="text-xs text-neutral-500">seconds</span>
              </div>
            )}
          </div>
          <div>
            <h3 className="font-medium">Respondent</h3>
            {["speaker1","speaker2","surrebuttal"].map(k=>
              <div key={k} className="mt-2 flex items-center gap-2">
                <span className="w-24 text-sm capitalize">{k}</span>
                <input type="number" className="border rounded p-1 w-24"
                  value={(times.respondent as any)[k]}
                  onChange={e=>setTimes(t=>({ ...t, respondent:{...t.respondent, [k]: Number(e.target.value)} }))}/>
                <span className="text-xs text-neutral-500">seconds</span>
              </div>
            )}
          </div>
        </div>
        <button disabled={busy} onClick={submit} className="mt-4 rounded-xl bg-[#0A66C2] text-white px-5 py-2">
          {busy?"Saving…":"Submit Timekeeping"}
        </button>
      </div>
    </main>
  );
}
