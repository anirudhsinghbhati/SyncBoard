import { useEffect } from "react";
import {
  Activity,
  AlertCircle,
  AlignLeft,
  ArrowUpCircle,
  BarChart2,
  BarChart3,
  Bell,
  Bold,
  Calendar,
  CheckSquare,
  ChevronRight,
  Circle,
  Clock,
  Download,
  FileImage,
  FileText,
  Flag,
  Grid3X3,
  Image,
  Italic,
  LayoutDashboard,
  Link,
  Link2,
  List,
  ListOrdered,
  LogOut,
  MessageSquare,
  MoreHorizontal,
  Paperclip,
  Plus,
  Reply,
  Save,
  Search,
  Send,
  Settings,
  Share2,
  Smile,
  Star,
  Sun,
  Tag,
  ThumbsUp,
  Timer,
  Trash2,
  Underline,
  Users,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
      <div className="bg-[oklch(0.93_0.05_264)] text-[oklch(0.45_0.2_264)] cursor-pointer font-medium rounded-lg text-sm leading-5 flex px-3 py-2 items-center gap-3">
                <CheckSquare className="size-4" />
                <span>My Tasks</span>
              </div>
    );
}
