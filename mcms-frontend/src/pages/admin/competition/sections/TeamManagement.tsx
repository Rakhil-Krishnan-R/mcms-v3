import { useParams } from "react-router-dom";
import { useCompetitionStore } from "../../../../stores/useCompetitionStore";

export default function TeamManagement() {
    const { id } = useParams();
    const { competitions, updateTeam } = useCompetitionStore();

    const comp = competitions.find((c) => c._id === id);
    if (!comp) return <p className="text-gray-500">Competition not found.</p>;

    return (
        <div>
            <h1 className="mb-6 text-2xl font-bold text-blue-700">Team Management</h1>
            <div className="space-y-4">
                {comp.teams.map((team) => (
                    <div
                        key={team.code}
                        className="rounded-lg border bg-white p-4 shadow-sm"
                    >
                        <h2 className="mb-2 font-semibold text-gray-700">{team.code}</h2>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {/* Speaker 1 */}
                            <div>
                                <input
                                    className="mb-2 w-full rounded border p-2"
                                    placeholder="Speaker 1 Name"
                                    value={team.speaker1Name || ""}
                                    onChange={(e) =>
                                        updateTeam(comp._id, team.code, {
                                            ...team,
                                            speaker1Name: e.target.value
                                        })
                                    }
                                />
                                <div className="flex gap-4 text-sm">
                                    <label>
                                        <input
                                            type="radio"
                                            name={`${team.code}-s1gender`}
                                            value="Male"
                                            checked={team.speaker1Gender === "Male"}
                                            onChange={() =>
                                                updateTeam(comp._id, team.code, {
                                                    ...team,
                                                    speaker1Gender: "Male"
                                                })
                                            }
                                        />
                                        Male
                                    </label>
                                    <label>
                                        <input
                                            type="radio"
                                            name={`${team.code}-s1gender`}
                                            value="Female"
                                            checked={team.speaker1Gender === "Female"}
                                            onChange={() =>
                                                updateTeam(comp._id, team.code, {
                                                    ...team,
                                                    speaker1Gender: "Female"
                                                })
                                            }
                                        />
                                        Female
                                    </label>
                                </div>
                            </div>

                            {/* Speaker 2 */}
                            <div>
                                <input
                                    className="mb-2 w-full rounded border p-2"
                                    placeholder="Speaker 2 Name"
                                    value={team.speaker2Name || ""}
                                    onChange={(e) =>
                                        updateTeam(comp._id, team.code, {
                                            ...team,
                                            speaker2Name: e.target.value
                                        })
                                    }
                                />
                                <div className="flex gap-4 text-sm">
                                    <label>
                                        <input
                                            type="radio"
                                            name={`${team.code}-s2gender`}
                                            value="Male"
                                            checked={team.speaker2Gender === "Male"}
                                            onChange={() =>
                                                updateTeam(comp._id, team.code, {
                                                    ...team,
                                                    speaker2Gender: "Male"
                                                })
                                            }
                                        />
                                        Male
                                    </label>
                                    <label>
                                        <input
                                            type="radio"
                                            name={`${team.code}-s2gender`}
                                            value="Female"
                                            checked={team.speaker2Gender === "Female"}
                                            onChange={() =>
                                                updateTeam(comp._id, team.code, {
                                                    ...team,
                                                    speaker2Gender: "Female"
                                                })
                                            }
                                        />
                                        Female
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
