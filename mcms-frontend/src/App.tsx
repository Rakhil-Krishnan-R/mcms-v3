// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import SignIn from "./pages/auth/SignIn";
import SignUp from "./pages/auth/SignUp";
import Dashboard from "./pages/admin/Dashboard";
import CompetitionDashboard from "./pages/admin/competition/CompetitionDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import NewCompetition from "./pages/admin/NewCompetition";

function App() {

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/signin" element={<SignIn />} />
                <Route path="/signup" element={<SignUp />} />

                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/new-competition"
                    element={
                        <ProtectedRoute>
                            <NewCompetition />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/competition/:id/*"
                    element={
                        <ProtectedRoute>
                            <CompetitionDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route path="*" element={<Navigate to="/signin" />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
