import { useEffect, useMemo, useState } from "react";
import { useCommon } from "../../state/common.store";
import { api } from "../../services";
import { useAuth } from "../../state/auth.store";

export default function JudgeLogin(){
  const setAuth = useAuth(s=>s.setAuth);
  const { competitions, rounds, fixtures, loadAll } = useCommon();
  const [form,setForm]=useState({ competitionId:"", roundId:"", courtroomNumber:"", judgeName:"", password:"" });
  const [busy,setBusy]=useState(false);

  useEffect(()=>{ loadAll(); },[loadAll]);

  const availableRounds = useMemo(()=> rounds.filter(r=>r.competitionId===form.competitionId),[rounds,form.competitionId]);
  const availableFixtures = useMemo(()=> fixtures.filter(f=>f.competitionId===form.competitionId && f.roundId===form.roundId),[fixtures,form]);
  const availableCourts = useMemo(()=> Array.from(new Set(availableFixtures.map(f=>f.courtroomNumber))),[availableFixtures]);
  const judges = useMemo(()=>{
    const fx = availableFixtures.find(f=>f.courtroomNumber===Number(form.courtroomNumber));
    return fx?.judges || [];
  },[availableFixtures,form.courtroomNumber]);

  const submit = async (e:React.FormEvent)=>{
    e.preventDefault(); setBusy(true);
    try{
      const res = await api.loginJudge({ ...form, courtroomNumber:Number(form.courtroomNumber) });
      setAuth(res.token,"judge",res.user);
      const params = new URLSearchParams({ fixtureId: res.fixtureId!, judge: form.judgeName });
      window.location.href = `/judge/scoring?${params.toString()}`;
    }catch(e:any){ alert(e.message||"Login failed"); } finally{ setBusy(false); }
  };

  return (
    <main className="min-h-screen grid place-items-center bg-neutral-50 p-6">
      <form onSubmit={submit} className="w-full max-w-lg bg-white border rounded-xl p-6 shadow-sm">
        <h1 className="text-xl font-semibold">Judge Login</h1>
        <div className="grid md:grid-cols-2 gap-3 mt-4">
          <select className="border rounded-lg p-2" value={form.competitionId} onChange={e=>setForm(f=>({...f,competitionId:e.target.value,roundId:"",courtroomNumber:"",judgeName:""}))}>
            <option value="">Select Competition</option>
            {competitions.map(c=><option key={c.id} value={c.id}>{c.competitionName}</option>)}
          </select>
          <select className="border rounded-lg p-2" value={form.roundId} onChange={e=>setForm(f=>({...f,roundId:e.target.value,courtroomNumber:"",judgeName:""}))} disabled={!form.competitionId}>
            <option value="">Select Round</option>
            {availableRounds.map(r=><option key={r.id} value={r.id}>{r.label}</option>)}
          </select>
          <select className="border rounded-lg p-2" value={form.courtroomNumber} onChange={e=>setForm(f=>({...f,courtroomNumber:e.target.value,judgeName:""}))} disabled={!form.roundId}>
            <option value="">Courtroom</option>
            {availableCourts.map(c=> <option key={c} value={c}>{c}</option>)}
          </select>
          <select className="border rounded-lg p-2" value={form.judgeName} onChange={e=>setForm(f=>({...f,judgeName:e.target.value}))} disabled={!form.courtroomNumber}>
            <option value="">Judge Name</option>
            {judges.map(j=> <option key={j.name} value={j.name}>{j.name}</option>)}
          </select>
        </div>
        <input className="mt-3 w-full border rounded-lg p-2" type="password" placeholder="Court Password" value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))}/>
        <button disabled={busy} className="mt-4 w-full rounded-xl bg-[#0A66C2] text-white py-2">{busy?"Verifying…":"Enter Scoring Portal"}</button>
      </form>
    </main>
  );
}
