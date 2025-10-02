// src/stores/useAuthStore.ts
import { create } from "zustand";

type Admin = { id: string; name: string; email: string };

type State = {
    admin: Admin | null;
    token: string | null;
    setAuth: (admin: Admin, token: string) => void;
    logout: () => void;
};

function getInitialAuth() {
    const stored = localStorage.getItem("auth");
    if (stored) {
        try {
            return JSON.parse(stored);
        } catch {
            localStorage.removeItem("auth");
        }
    }
    return { admin: null, token: null };
}

export const useAuthStore = create<State>((set) => ({
    ...getInitialAuth(),

    setAuth: (admin, token) => {
        localStorage.setItem("auth", JSON.stringify({ admin, token }));
        set({ admin, token });
    },

    logout: () => {
        localStorage.removeItem("auth");
        set({ admin: null, token: null });
    }
}));
