import { create } from "zustand";
import api from "../api/axiosInstance";

export type Criterion = { name: string; maxMarks: number };
type TieBreaker = {
    type: "Memorial Scores" | "Researcher Test";
    scores: { teamCode: string; score: number }[];
};

type Team = {
    code: string;
    speaker1Name?: string;
    speaker1Gender?: string;
    speaker2Name?: string;
    speaker2Gender?: string;
};
export type Competition = {
    _id: string;
    name: string;
    collegeName?: string;
    numberOfTeams: number;
    teamPrefix: string;
    startDate: string,
    endDate: string,
    numberOfCourtRooms: number,
    tieBreakers?: TieBreaker[];

    teamCodes: string[];
    teams: Team[]; // NEW
    rounds: string[];
    scoringRubric: Criterion[];
    totalMarks: number;
};

type State = {
    competitions: Competition[];
    saveTieBreaker: (compId: string, type: string, scores: { teamCode: string; score: number }[]) => Promise<void>;
    fetchMine: () => Promise<void>;
    create: (payload: Partial<Competition> & { numberOfTeams: number }) => Promise<Competition | null>;
    updateTeam: (compId: string, teamCode: string, update: Partial<Team>) => Promise<void>;
    updateCompetition: (compId: string, update: Partial<Competition>) => Promise<void>; // NEW
};

export const useCompetitionStore = create<State>((set, get) => ({
    competitions: [],
    fetchMine: async () => {
        const res = await api.get<Competition[]>("/competitions");
        set({ competitions: res.data });
    },
    create: async (payload) => {
        const res = await api.post<Competition>("/competitions", payload);
        set({ competitions: [res.data, ...get().competitions] });
        return res.data;
    },
    updateTeam: async (compId, teamCode, update) => {
        const res = await api.put<Competition>(`/competitions/${compId}/teams/${teamCode}`, update);
        set((state) => ({
            competitions: state.competitions.map((c) => (c._id === compId ? res.data : c))
        }));
    },
    updateCompetition: async (compId, update) => {
        const res = await api.put<Competition>(`/competitions/${compId}`, update);
        set((state) => ({
            competitions: state.competitions.map((c) => (c._id === compId ? res.data : c))
        }));
    },
    saveTieBreaker: async (compId, type, scores) => {
        const res = await api.post<Competition>(`/competitions/${compId}/tiebreakers`, { type, scores });
        set((state) => ({
            competitions: state.competitions.map((c) => (c._id === compId ? res.data : c))
        }));
    }
}));