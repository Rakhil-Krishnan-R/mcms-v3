// src/pages/admin/competition/sections/CreateCompetitionForm.tsx
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useCompetitionStore } from "../../../../stores/useCompetitionStore";
import { useNavigate } from "react-router-dom";

type Rubric = { name: string; maxMarks: number };

export default function CreateCompetitionForm({ redirectOnSuccess = false }: { redirectOnSuccess?: boolean }) {
    const { id } = useParams();
    const createCompetition = useCompetitionStore((s) => s.create);
    const navigate = useNavigate();

    // form state
    const [name, setName] = useState("");
    const [collegeName, setCollegeName] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [numberOfTeams, setNumberOfTeams] = useState(0);
    const [numberOfCourtRooms, setNumberOfCourtRooms] = useState(1);
    const [teamPrefix, setTeamPrefix] = useState("T");
    const [rounds, setRounds] = useState<string[]>([]);
    const [rubric, setRubric] = useState<Rubric[]>([]);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");

    const toggleRound = (round: string) => {
        setRounds((prev) =>
            prev.includes(round) ? prev.filter((r) => r !== round) : [...prev, round]
        );
    };

    const addCriterion = () => {
        setRubric([...rubric, { name: "", maxMarks: 0 }]);
    };

    const updateCriterion = (index: number, field: keyof Rubric, value: string | number) => {
        const copy = [...rubric];
        (copy[index] as any)[field] = field === "maxMarks" ? Number(value) : value;
        setRubric(copy);
    };

    const removeCriterion = (index: number) => {
        setRubric(rubric.filter((_, i) => i !== index));
    };

    const totalMarks = rubric.reduce((acc, r) => acc + (r.maxMarks || 0), 0);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setSuccess(false);
        setLoading(true);
        try {
            const newComp = await createCompetition({
                name,
                collegeName,
                startDate,
                endDate,
                numberOfTeams,
                numberOfCourtRooms,
                teamPrefix,
                rounds,
                scoringRubric: rubric
            });

            if (redirectOnSuccess && newComp?._id) {
                navigate(`/admin/competition/${newComp._id}`);
            } else {
                setSuccess(true);
            }
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to create competition");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl">
            <h1 className="mb-6 text-2xl font-bold text-blue-700">Competition Setup</h1>
            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic details */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <input
                        className="rounded border p-2"
                        placeholder="Competition Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    <input
                        className="rounded border p-2"
                        placeholder="College Name"
                        value={collegeName}
                        onChange={(e) => setCollegeName(e.target.value)}
                    />
                    <input
                        type="date"
                        className="rounded border p-2"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                    />
                    <input
                        type="date"
                        className="rounded border p-2"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                    />
                    <input
                        type="number"
                        className="rounded border p-2"
                        placeholder="Number of Teams"
                        value={numberOfTeams}
                        onChange={(e) => setNumberOfTeams(Number(e.target.value))}
                        required
                    />
                    <input
                        type="number"
                        className="rounded border p-2"
                        placeholder="Number of Court Rooms"
                        value={numberOfCourtRooms}
                        onChange={(e) => setNumberOfCourtRooms(Number(e.target.value))}
                    />
                    <input
                        className="rounded border p-2"
                        placeholder="Team Prefix"
                        value={teamPrefix}
                        onChange={(e) => setTeamPrefix(e.target.value)}
                    />
                </div>

                {/* Rounds */}
                <div>
                    <h2 className="mb-2 font-semibold text-gray-700">Rounds</h2>
                    <div className="flex flex-wrap gap-4">
                        {["Prelims 1", "Prelims 2", "Quarterfinals", "Semifinals", "Finals"].map(
                            (round) => (
                                <label key={round} className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={rounds.includes(round)}
                                        onChange={() => toggleRound(round)}
                                    />
                                    {round}
                                </label>
                            )
                        )}
                    </div>
                </div>

                {/* Rubric */}
                <div>
                    <h2 className="mb-2 font-semibold text-gray-700">Scoring Rubric</h2>
                    <div className="space-y-3">
                        {rubric.map((c, i) => (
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

                {/* Error / Success */}
                {error && <p className="text-sm text-red-600">{error}</p>}
                {success && <p className="text-sm text-green-600">Competition created!</p>}

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className="rounded bg-blue-600 px-6 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading ? "Saving..." : "Save Competition"}
                </button>
            </form>
        </div>
    );
}
