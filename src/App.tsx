import { HashRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";

// Import Auth (no layout)
import Login from "@/pages/auth/Login";
import SignUp from "@/pages/auth/Sign-up";

// Import pages (with layout)
import AuditLogs from "@/pages/Audit-Logs";
import Notifications from "@/pages/Notifications";
import RedesigningOnboardFlow from "@/pages/Redesigning-onboardflow";
import RolesPermission from "@/pages/Roles-Permission";
import SettingsSecurity from "@/pages/Settings-Security";
import Settings from "@/pages/Settings";
import UserDetails from "@/pages/User-Details";
import UserManagement from "@/pages/User-Management";
import WorkspaceMembers from "@/pages/Workspace-members";
import WorkspaceSettings from "@/pages/Workspace-Setttings";
import ActivityFeed from "@/pages/analytics/Activity-Feed";
import AnalyticsDashboard from "@/pages/analytics/Analytics-Dashboard";
import BoardsDashboard from "@/pages/boards/Boards-Dashboard";
import Boards from "@/pages/boards/Boards";
import Boards2 from "@/pages/boards/Boards2";
import Boards3 from "@/pages/boards/Boards3";
import MyBoard from "@/pages/boards/My-Board";
import Calendar from "@/pages/calendar/Calendar";
import AdminDashboard from "@/pages/dashboard/Admin-Dashboard";
import PersonalDashboard from "@/pages/dashboard/Personal-Dashboard";
import Redesign from "@/pages/dashboard/Redesign";
import AllTasks from "@/pages/tasks/All-Tasks";
import ArchivedTasks from "@/pages/tasks/Archived-Tasks";
import CreateTasks from "@/pages/tasks/Create-Tasks";
import MyTasks from "@/pages/tasks/My-Tasks";
import TeamDashboard from "@/pages/team/Team-Dashboard";
import TeamMembers from "@/pages/team/Team-Members";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Layout routes */}
        <Route
          path="/*"
          element={
            <AppLayout>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<PersonalDashboard />} />
                <Route path="/dashboard/redesign" element={<Redesign />} />
                <Route path="/dashboard/admin" element={<AdminDashboard />} />
                
                <Route path="/tasks" element={<Navigate to="/tasks/all" replace />} />
                <Route path="/tasks/all" element={<AllTasks />} />
                <Route path="/tasks/my" element={<MyTasks />} />
                <Route path="/tasks/archived" element={<ArchivedTasks />} />
                <Route path="/tasks/create" element={<CreateTasks />} />

                <Route path="/boards" element={<Boards />} />
                <Route path="/boards/dashboard" element={<BoardsDashboard />} />
                <Route path="/boards/my" element={<MyBoard />} />
                <Route path="/boards/2" element={<Boards2 />} />
                <Route path="/boards/3" element={<Boards3 />} />

                <Route path="/calendar" element={<Calendar />} />

                <Route path="/team" element={<Navigate to="/team/members" replace />} />
                <Route path="/team/members" element={<TeamMembers />} />
                <Route path="/team/dashboard" element={<TeamDashboard />} />

                <Route path="/analytics" element={<Navigate to="/analytics/dashboard" replace />} />
                <Route path="/analytics/dashboard" element={<AnalyticsDashboard />} />
                <Route path="/analytics/activity" element={<ActivityFeed />} />

                <Route path="/notifications" element={<Notifications />} />

                <Route path="/settings" element={<Settings />} />
                <Route path="/settings/security" element={<SettingsSecurity />} />
                <Route path="/settings/workspace" element={<WorkspaceSettings />} />
                <Route path="/settings/roles" element={<RolesPermission />} />
                <Route path="/settings/members" element={<WorkspaceMembers />} />
                <Route path="/settings/audit" element={<AuditLogs />} />

                <Route path="/users/details" element={<UserDetails />} />
                <Route path="/users/management" element={<UserManagement />} />
                
                <Route path="/onboarding/redesign" element={<RedesigningOnboardFlow />} />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </AppLayout>
          }
        />
      </Routes>
    </Router>
  );
}
