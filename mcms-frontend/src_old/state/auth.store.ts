import { create } from "zustand";
import { ENV } from "../config/env";
import type { User } from "../types";

type Role = "admin"|"judge"|"court_manager"|null;

type AuthState = {
  token: string | null;
  role: Role;
  user: User | null;
  setAuth: (token:string, role:Role, user:User|null) => void;
  clear: () => void;
};

export const useAuth = create<AuthState>((set) => ({
  token: localStorage.getItem(ENV.JWT_STORAGE_KEY),
  role: null,
  user: null,
  setAuth: (token, role, user) => {
    if (token) localStorage.setItem(ENV.JWT_STORAGE_KEY, token);
    set({ token, role, user });
  },
  clear: () => {
    localStorage.removeItem(ENV.JWT_STORAGE_KEY);
    set({ token:null, role:null, user:null });
  }
}));
