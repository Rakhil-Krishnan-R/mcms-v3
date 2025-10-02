// src/components/CompetitionCard.tsx
import type { Competition } from "../stores/useCompetitionStore";
import { useNavigate } from "react-router-dom";

export default function CompetitionCard({ competition }: { competition: Competition }) {
  const navigate = useNavigate();
  return (
    <div className="rounded-xl bg-white p-6 shadow hover:shadow-md transition">
      <h2 className="mb-2 text-lg font-bold text-blue-600">{competition.name}</h2>
      {competition.collegeName && (
        <p className="mb-2 text-sm text-gray-600">{competition.collegeName}</p>
      )}
      <p className="text-sm text-gray-500">
        {competition.numberOfTeams} teams • {competition.teamPrefix}
      </p>
      <button
        onClick={() => navigate(`/admin/competition/${competition._id}`)}
        className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Go to Competition Dashboard
      </button>
    </div>
  );
}
