// /frontend/src/socket.ts
import { io } from "socket.io-client";
import { useAuthStore } from "./stores/useAuthStore.tsx";

export const socket = io(import.meta.env.VITE_API_WS || "http://localhost:5000", {
    autoConnect: false
});

export function connectSocket() {
    // const { admin } = useAuthStore.getState();
    // if (!admin) return;
    // socket.connect();
    // socket.emit("admin:join", admin.id);
}
