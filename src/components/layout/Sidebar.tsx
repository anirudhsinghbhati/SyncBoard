import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CheckSquare,
  Calendar,
  Users,
  BarChart3,
  Bell,
  Settings,
  LogOut,
  Grid3X3,
} from "lucide-react";
import { FallbackComponent } from "@/CustomComponents";
import { Button } from "@/components/ui/button";

export default function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "My Tasks", path: "/tasks/my", icon: CheckSquare },
    { name: "Boards", path: "/boards", icon: FallbackComponent },
    { name: "Calendar", path: "/calendar", icon: Calendar },
    { name: "Team", path: "/team", icon: Users },
    { name: "Analytics", path: "/analytics", icon: BarChart3 },
    { name: "Notifications", path: "/notifications", icon: Bell },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  return (
    <aside className="bg-white border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid flex p-6 flex-col justify-between w-60 shrink-0 shadow-sm min-h-screen">
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <div className="size-11 shadow-sm rounded-2xl bg-neutral-900 text-neutral-50 flex justify-center items-center">
            <Grid3X3 className="size-5 text-neutral-50" />
          </div>
          <div className="flex flex-col">
            <span className="leading-none font-semibold text-lg leading-7 text-neutral-950">
              SyncBoard
            </span>
            <span className="text-neutral-500 text-sm leading-5">
              Task management
            </span>
          </div>
        </div>

        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex px-4 py-3 items-center gap-3 rounded-2xl font-medium text-sm leading-5 transition-all text-left ${
                    isActive
                      ? "bg-neutral-900 text-neutral-50 shadow-sm"
                      : "text-neutral-950/70 hover:bg-neutral-100 hover:text-neutral-950"
                  }`
                }
              >
                <IconComponent className="size-4" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-4">
        <div className="shadow-sm rounded-2xl bg-white border-neutral-200 border-1 border-solid flex p-3 items-center gap-3">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
            alt="Alex Morgan"
            className="size-10 object-cover rounded-full"
          />
          <div className="flex flex-col">
            <span className="leading-none font-medium text-sm leading-5 text-neutral-950">
              Alex Morgan
            </span>
            <span className="text-neutral-500 text-xs leading-4">
              Product Manager
            </span>
          </div>
        </div>
        <NavLink to="/login">
          <Button
            variant="ghost"
            className="rounded-2xl text-neutral-500 hover:text-red-600 hover:bg-red-50 justify-start gap-3 h-11 w-full"
          >
            <LogOut className="size-4" />
            Logout
          </Button>
        </NavLink>
      </div>
    </aside>
  );
}
