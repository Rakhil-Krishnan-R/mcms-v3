// src/pages/admin/Dashboard.tsx
import { useEffect } from "react";
import { useCompetitionStore } from "../../stores/useCompetitionStore";
import CompetitionCard from "../../components/CompetitionCard.tsx";
import { useAuthStore } from "../../stores/useAuthStore.tsx";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { competitions, fetchMine } = useCompetitionStore();
  const { admin, logout } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    fetchMine();
  }, [fetchMine]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-blue-700">
          {admin?.name}’s Competitions
        </h1>
        <button
          onClick={() => navigate("/admin/new-competition")}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          + New Competition
        </button>
        <button
          onClick={() => {
            logout();
            navigate("/signin");
          }}
          className="rounded bg-gray-200 px-4 py-2 text-sm hover:bg-gray-300"
        >
          Logout
        </button>
      </div>

      {competitions.length === 0 ? (
        <p className="text-gray-500">No competitions yet.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {competitions.map((c) => (
            <CompetitionCard key={c._id} competition={c} />
          ))}
        </div>
      )}
    </div>
  );
}
