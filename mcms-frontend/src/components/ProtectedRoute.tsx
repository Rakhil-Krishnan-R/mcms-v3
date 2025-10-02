// src/components/ProtectedRoute.tsx
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../stores/useAuthStore";
import type { JSX } from "react";

export default function ProtectedRoute({ children }: { children: JSX.Element }) {
    const { admin } = useAuthStore();
    if (!admin) {
        return <Navigate to="/signin" replace />;
    }
    return children;
}
