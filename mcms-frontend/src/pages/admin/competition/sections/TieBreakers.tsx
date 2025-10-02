// src/pages/admin/competition/sections/TieBreakers.tsx
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useCompetitionStore } from "../../../../stores/useCompetitionStore";

export default function TieBreakers() {
    const { id } = useParams();
    const { competitions, saveTieBreaker } = useCompetitionStore();
    const comp = competitions.find((c) => c._id === id);

    const [type, setType] = useState<"Memorial Scores" | "Researcher Test">("Memorial Scores");
    const [scores, setScores] = useState<Record<string, number>>({});
    const [saving, setSaving] = useState(false);
    const [success, setSuccess] = useState(false);

    if (!comp) return <p className="text-gray-500">Competition not found.</p>;

    const handleScoreChange = (teamCode: string, value: string) => {
        setScores((prev) => ({ ...prev, [teamCode]: Number(value) }));
    };

    const handleSave = async () => {
        setSaving(true);
        setSuccess(false);
        const payload = Object.entries(scores).map(([teamCode, score]) => ({
            teamCode,
            score
        }));
        await saveTieBreaker(comp._id, type, payload);
        setSaving(false);
        setSuccess(true);
    };

    return (
        <div>
            <h1 className="mb-6 text-2xl font-bold text-blue-700">Tie-breaker Scores</h1>

            <div className="mb-4">
                <label className="flex items-center gap-2">
                    <input
                        type="radio"
                        value="Memorial Scores"
                        checked={type === "Memorial Scores"}
                        onChange={() => setType("Memorial Scores")}
                    />
                    Memorial Scores
                </label>
                <label className="ml-6 flex items-center gap-2">
                    <input
                        type="radio"
                        value="Researcher Test"
                        checked={type === "Researcher Test"}
                        onChange={() => setType("Researcher Test")}
                    />
                    Researcher Test
                </label>
            </div>

            <div className="space-y-3">
                {comp.teams.map((team) => (
                    <div key={team.code} className="flex items-center gap-4 rounded border bg-white p-3 shadow-sm">
                        <span className="w-24 font-semibold text-gray-700">{team.code}</span>
                        <input
                            type="number"
                            className="w-32 rounded border p-2"
                            value={scores[team.code] ?? ""}
                            onChange={(e) => handleScoreChange(team.code, e.target.value)}
                        />
                    </div>
                ))}
            </div>

            {success && <p className="mt-4 text-green-600">Scores saved!</p>}

            <button
                onClick={handleSave}
                disabled={saving}
                className="mt-6 rounded bg-blue-600 px-6 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
            >
                {saving ? "Saving..." : "Save Scores"}
            </button>
        </div>
    );
}
