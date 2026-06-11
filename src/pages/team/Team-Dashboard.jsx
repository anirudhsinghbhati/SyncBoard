import { useEffect } from "react";
import {
  Activity,
  BarChart3,
  Bell,
  Calendar,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  LayoutDashboard,
  Loader,
  LogOut,
  Plus,
  Search,
  Settings,
  Sun,
  UserPlus,
  Users,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";
import {
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";
import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
      <div className="bg-[oklch(0.93_0.04_264)] text-[oklch(0.45_0.2_264)] cursor-pointer font-semibold rounded-lg text-sm leading-5 flex px-3 py-2 items-center gap-3">
                <Users className="size-4" />
                <span>Team</span>
              </div>
    );
}
