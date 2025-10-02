import { create } from "zustand";
import type { Competition, Round, Fixture } from "../types";
import { api } from "../services";

type CommonState = {
  competitions: Competition[]; rounds: Round[]; fixtures: Fixture[];
  loadAll: () => Promise<void>;
};

export const useCommon = create<CommonState>((set)=>({
  competitions: [], rounds: [], fixtures: [],
  loadAll: async () => {
    const [c, r, f] = await Promise.all([
      api.listCompetitions(), api.listRounds(), api.listFixtures()
    ]);
    set({ competitions:c, rounds:r, fixtures:f });
  }
}));
