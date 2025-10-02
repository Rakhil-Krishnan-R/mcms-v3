import { createBrowserRouter, RouterProvider } from "react-router";
import Landing from "./views/Landing";
import AdminLogin from "./views/admin/AdminLogin";
import AdminDashboard from "./views/admin/AdminDashboard";
import JudgeLogin from "./views/judge/JudgeLogin";
import JudgeScoring from "./views/judge/JudgeScoring";
import JudgeThanks from "./views/judge/JudgeThanks";
import ManagerLogin from "./views/manager/ManagerLogin";
import ManagerTimer from "./views/manager/ManagerTimer";
import ManagerThanks from "./views/manager/ManagerThanks";

const router = createBrowserRouter([
  { path: "/", element: <Landing /> },
  { path: "/admin/login", element: <AdminLogin /> },
  { path: "/admin", element: <AdminDashboard /> },

  { path: "/judge/login", element: <JudgeLogin /> },
  { path: "/judge/scoring", element: <JudgeScoring /> },
  { path: "/judge/thanks", element: <JudgeThanks /> },

  { path: "/manager/login", element: <ManagerLogin /> },
  { path: "/manager/timer", element: <ManagerTimer /> },
  { path: "/manager/thanks", element: <ManagerThanks /> },
]);

export default function AppRouter(){ return <RouterProvider router={router} />; }
