import { useEffect } from "react";
import { useCommon } from "../../state/common.store";

export default function AdminDashboard(){
  const { competitions, rounds, fixtures, loadAll } = useCommon();
  useEffect(()=>{ loadAll(); },[loadAll]);

  return (
    <main className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-4 mt-6">
        <a href="/admin/manage-courts" className="border rounded-xl p-4 hover:shadow">Manage Courts</a>
        <a href="/admin/team-management" className="border rounded-xl p-4 hover:shadow">Team Management</a>
        <a href="/admin/tie-breaker" className="border rounded-xl p-4 hover:shadow">Tie Breaker</a>
      </div>

      <section className="mt-8">
        <h2 className="font-semibold">Overview</h2>
        <div className="text-sm text-neutral-600 mt-2">Competitions: {competitions.length}, Rounds: {rounds.length}, Fixtures: {fixtures.length}</div>
      </section>
    </main>
  );
}
