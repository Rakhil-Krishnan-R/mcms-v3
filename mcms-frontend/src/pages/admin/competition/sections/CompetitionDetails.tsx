// src/pages/admin/competition/sections/CompetitionDetails.tsx
import { useParams } from "react-router-dom";
import { useCompetitionStore } from "../../../../stores/useCompetitionStore";
import { useState } from "react";

type Rubric = { name: string; maxMarks: number };

export default function CompetitionDetails() {
    const { id } = useParams();
    const { competitions, updateCompetition } = useCompetitionStore();
    const comp = competitions.find((c) => c._id === id);

    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({
        name: comp?.name || "",
        collegeName: comp?.collegeName || "",
        startDate: comp?.startDate ? comp.startDate.slice(0, 10) : "",
        endDate: comp?.endDate ? comp.endDate.slice(0, 10) : "",
        numberOfTeams: comp?.numberOfTeams || 0,
        numberOfCourtRooms: comp?.numberOfCourtRooms || 1,
        teamPrefix: comp?.teamPrefix || "T",
        rounds: comp?.rounds || [],
        scoringRubric: comp?.scoringRubric || []
    });

    if (!comp) return <p className="text-gray-500">Competition not found</p>;

    const toggleRound = (round: string) => {
        setForm((prev) => ({
            ...prev,
            rounds: prev.rounds.includes(round)
                ? prev.rounds.filter((r) => r !== round)
                : [...prev.rounds, round]
        }));
    };

    const addCriterion = () => {
        setForm((prev) => ({
            ...prev,
            scoringRubric: [...prev.scoringRubric, { name: "", maxMarks: 0 }]
        }));
    };

    const updateCriterion = (index: number, field: keyof Rubric, value: string | number) => {
        setForm((prev) => {
            const copy = [...prev.scoringRubric];
            (copy[index] as any)[field] = field === "maxMarks" ? Number(value) : value;
            return { ...prev, scoringRubric: copy };
        });
    };

    const removeCriterion = (index: number) => {
        setForm((prev) => ({
            ...prev,
            scoringRubric: prev.scoringRubric.filter((_, i) => i !== index)
        }));
    };

    const totalMarks = form.scoringRubric.reduce((acc, r) => acc + (r.maxMarks || 0), 0);

    const handleSave = async () => {
        await updateCompetition(comp._id, form);
        setEditing(false);
    };

    return (
        <div className="max-w-3xl">
            <h1 className="mb-6 text-2xl font-bold text-blue-700">Competition Details</h1>

            {!editing ? (
                <div className="space-y-4">
                    <p><span className="font-semibold">Name:</span> {comp.name}</p>
                    <p><span className="font-semibold">College:</span> {comp.collegeName}</p>
                    <p><span className="font-semibold">Dates:</span> {comp.startDate?.slice(0, 10)} → {comp.endDate?.slice(0, 10)}</p>
                    <p><span className="font-semibold">Teams:</span> {comp.numberOfTeams}</p>
                    <p><span className="font-semibold">Court Rooms:</span> {comp.numberOfCourtRooms}</p>
                    <p><span className="font-semibold">Team Prefix:</span> {comp.teamPrefix}</p>
                    <p><span className="font-semibold">Rounds:</span> {comp.rounds.join(", ")}</p>
                    <div>
                        <p className="font-semibold">Scoring Rubric:</p>
                        <ul className="list-disc pl-6 text-gray-700">
                            {comp.scoringRubric.map((r, i) => (
                                <li key={i}>
                                    {r.name} ({r.maxMarks})
                                </li>
                            ))}
                        </ul>
                        <p className="mt-2 text-sm text-gray-600">Total Marks: {comp.totalMarks}</p>
                    </div>

                    <button
                        onClick={() => setEditing(true)}
                        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                    >
                        Edit
                    </button>
                </div>
            ) : (
                <div className="space-y-6">
                    {/* Basic info */}
                    <input
                        className="w-full rounded border p-2"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                    <input
                        className="w-full rounded border p-2"
                        value={form.collegeName}
                        onChange={(e) => setForm({ ...form, collegeName: e.target.value })}
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <input
                            type="date"
                            className="rounded border p-2"
                            value={form.startDate}
                            onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                        />
                        <input
                            type="date"
                            className="rounded border p-2"
                            value={form.endDate}
                            onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                        />
                    </div>
                    <input
                        type="number"
                        className="w-full rounded border p-2"
                        value={form.numberOfTeams}
                        onChange={(e) => setForm({ ...form, numberOfTeams: Number(e.target.value) })}
                    />
                    <input
                        type="number"
                        className="w-full rounded border p-2"
                        value={form.numberOfCourtRooms}
                        onChange={(e) => setForm({ ...form, numberOfCourtRooms: Number(e.target.value) })}
                    />
                    <input
                        className="w-full rounded border p-2"
                        value={form.teamPrefix}
                        onChange={(e) => setForm({ ...form, teamPrefix: e.target.value })}
                    />

                    {/* Rounds */}
                    <div>
                        <h2 className="mb-2 font-semibold text-gray-700">Rounds</h2>
                        <div className="flex flex-wrap gap-4">
                            {["Prelims 1", "Prelims 2", "Quarterfinals", "Semifinals", "Finals"].map((round) => (
                                <label key={round} className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={form.rounds.includes(round)}
                                        onChange={() => toggleRound(round)}
                                    />
                                    {round}
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Rubric */}
                    <div>
                        <h2 className="mb-2 font-semibold text-gray-700">Scoring Rubric</h2>
                        <div className="space-y-3">
                            {form.scoringRubric.map((c, i) => (
                                <div key={i} className="flex items-center gap-2">
                                    <input
                                        className="flex-1 rounded border p-2"
                                        placeholder="Criterion Name"
                                        value={c.name}
                                        onChange={(e) => updateCriterion(i, "name", e.target.value)}
                                    />
                                    <input
                                        type="number"
                                        className="w-32 rounded border p-2"
                                        placeholder="Max Marks"
                                        value={c.maxMarks}
                                        onChange={(e) => updateCriterion(i, "maxMarks", e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeCriterion(i)}
                                        className="rounded bg-red-500 px-3 py-1 text-white hover:bg-red-600"
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))}
                        </div>
                        <button
                            type="button"
                            onClick={addCriterion}
                            className="mt-2 rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
                        >
                            + Add Criterion
                        </button>
                        <p className="mt-2 text-sm text-gray-600">Total Marks: {totalMarks}</p>
                    </div>

                    <div className="flex gap-4">
                        <button
                            onClick={handleSave}
                            className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                        >
                            Save
                        </button>
                        <button
                            onClick={() => setEditing(false)}
                            className="rounded bg-gray-300 px-4 py-2 text-black hover:bg-gray-400"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
