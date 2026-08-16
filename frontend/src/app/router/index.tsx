import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import DashboardLayout from "../../layouts/DashboardLayout";
import ProtectedRoute from "../../features/auth/components/ProtectedRoute";
import LoginPage from "../../features/auth/pages/LoginPage";
import DashboardPage from "../../features/dashboard/pages/DashboardPage";
import GuardiansPage from "../../features/guardians/pages/GuardiansPage";
import StudentsPage from "../../features/students/pages/StudentsPage";
import InvitationsPage from "../../features/invitations/pages/InvitationsPage";
import ScannerPage from "../../features/scanner/pages/ScannerPage";
import AttendancePage from "../../features/attendance/pages/AttendancePage";
import ReportsPage from "../../features/reports/pages/ReportsPage";
import SettingsPage from "../../features/settings/pages/SettingsPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/dashboard",
        element: <DashboardLayout />,
        children: [
          {
            index: true,
            element: <DashboardPage />,
          },
          {
            path: "guardians",
            element: <GuardiansPage />,
          },
          {
            path: "students",
            element: <StudentsPage />,
          },
          {
            path: "invitations",
            element: <InvitationsPage />,
          },
          {
            path: "scanner",
            element: <ScannerPage />,
          },
          {
            path: "attendance",
            element: <AttendancePage />,
          },
          {
            path: "reports",
            element: <ReportsPage />,
          },
          {
            path: "settings",
            element: <SettingsPage />,
          },
        ],
      },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
