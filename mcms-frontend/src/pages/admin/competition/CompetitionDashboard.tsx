import { NavLink, Routes, Route, useParams, Navigate } from "react-router-dom";
import CreateCompetitionForm from "./sections/CreateCompetitionForm";
import TeamManagement from "./sections/TeamManagement";
import CompetitionDetails from "./sections/CompetitionDetails";
import TieBreakers from "./sections/TieBreakers";

export default function CompetitionDashboard() {
  const { id } = useParams();

  const navItems = [
    { name: "Competition Setup", path: "create" },
    { name: "Team Management", path: "teams" },
    { name: "Tie-breaker Scores", path: "tie-breakers" },
    { name: "Assign Courts", path: "assign" },
    { name: "Manage Courts", path: "manage" },
    { name: "Live Court Data", path: "live" },
    { name: "Awards & Results", path: "awards" }
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-blue-600">Competition</h2>
          <p className="text-sm text-gray-500">ID: {id}</p>
        </div>
        <nav className="mt-4 flex flex-col">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={`/admin/competition/${id}/${item.path}`}
              className={({ isActive }) =>
                `px-4 py-2 text-sm ${isActive
                  ? "bg-blue-100 text-blue-700 font-semibold"
                  : "text-gray-700 hover:bg-gray-50"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 p-6">
        <Routes>
          <Route index element={<CompetitionDetails />} />
          <Route path="create" element={<CreateCompetitionForm />} />
          <Route path="teams" element={<TeamManagement />} />
          <Route path="tie-breakers" element={<TieBreakers />} /> {/* ✅ */}
          <Route path="assign" element={<div>Assign Courts (TODO)</div>} />
          <Route path="manage" element={<div>Manage Courts (TODO)</div>} />
          <Route path="live" element={<div>Live Court Data (TODO)</div>} />
          <Route path="awards" element={<div>Awards & Results (TODO)</div>} />
        </Routes>
      </main>
    </div>
  );
}
