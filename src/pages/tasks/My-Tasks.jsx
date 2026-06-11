import { useEffect } from "react";
import {
  BarChart3,
  Bell,
  Calendar,
  CalendarDays,
  CheckSquare,
  Filter,
  Grid2x2,
  LayoutDashboard,
  LogOut,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";

import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
      <main className="min-w-0 flex flex-col flex-1">
            <header className="bg-white border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid flex px-8 justify-between items-center h-20">
              <div className="flex items-center gap-4">
                <div className="flex flex-col">
                  <h1 className="font-semibold text-neutral-950 text-2xl leading-8 tracking-tight">
                    My Tasks
                  </h1>
                  <p className="text-neutral-500 text-sm leading-5">
                    Tasks assigned to you
                  </p>
                </div>
                <Badge
                  variant="secondary"
                  className="font-medium rounded-full text-sm leading-5 px-3 py-1"
                >
                  24 tasks
                </Badge>
              </div>
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-neutral-100 border-neutral-200 border-1 border-solid flex p-1">
                  <Button
                    variant="ghost"
                    className="rounded-full bg-neutral-900 text-neutral-50 px-4 h-9"
                  >
                    List
                  </Button>
                  <Button
                    variant="ghost"
                    className="rounded-full text-neutral-500 px-4 h-9"
                  >
                    Board
                  </Button>
                </div>
                <Button className="rounded-full bg-neutral-900 text-neutral-50 px-4 h-10">
                  <Plus className="size-4 mr-2" />
                  Create Task
                </Button>
              </div>
            </header>
            <div className="bg-white border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid flex px-8 py-4 justify-between items-center gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  variant="outline"
                  className="font-medium rounded-full text-sm leading-5 px-4 h-10"
                >
                  <Filter className="size-4 mr-2" />
                  Status
                </Button>
                <Button
                  variant="outline"
                  className="font-medium rounded-full text-sm leading-5 px-4 h-10"
                >
                  <Sparkles className="size-4 mr-2" />
                  Priority
                </Button>
                <Button
                  variant="outline"
                  className="font-medium rounded-full text-sm leading-5 px-4 h-10"
                >
                  <CalendarDays className="size-4 mr-2" />
                  Due Date
                </Button>
                <div className="relative">
                  <Search className="pointer-events-none top-1/2 size-4 -translate-y-1/2 text-neutral-500 absolute left-3" />
                  <Input
                    className="rounded-full pl-9 w-70 h-10"
                    placeholder="Search tasks"
                  />
                </div>
              </div>
              <Button variant="secondary" className="rounded-full px-4 h-10">
                <Zap className="size-4 mr-2" />
                Quick actions
              </Button>
            </div>
            <div className="bg-neutral-100/30 px-8 py-6 flex-1">
              <Card className="shadow-sm rounded-3xl bg-white border-neutral-200 border-0 border-solid p-0 gap-0 overflow-hidden">
                <div className="grid grid-cols-[28px_1.8fr_0.9fr_0.8fr_0.9fr_0.7fr_0.5fr_32px] font-medium uppercase text-neutral-500 text-xs leading-4 tracking-wide border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid px-5 py-4 items-center gap-4">
                  <div />
                  <div>Task</div>
                  <div>Status</div>
                  <div>Priority</div>
                  <div>Due Date</div>
                  <div>Assignee</div>
                  <div>Progress</div>
                  <div />
                </div>
                <div className="divide-y divide-border">
                  <div className="grid grid-cols-[28px_1.8fr_0.9fr_0.8fr_0.9fr_0.7fr_0.5fr_32px] transition-colors px-5 py-4 items-center gap-4">
                    <Checkbox className="rounded-md" />
                    <div className="min-w-0">
                      <div className="truncate font-medium text-neutral-950">
                        Finalize onboarding checklist
                      </div>
                      <div className="truncate text-neutral-500 text-sm leading-5">
                        Review copy, polish steps, and confirm launch readiness.
                      </div>
                    </div>
                    <div>
                      <Badge
                        variant="secondary"
                        className="font-medium rounded-full bg-neutral-100 text-neutral-500 text-xs leading-4 px-3 py-1"
                      >
                        Backlog
                      </Badge>
                    </div>
                    <div>
                      <Badge className="font-medium rounded-full bg-[#e7000b]/10 text-[#e7000b] text-xs leading-4 px-3 py-1">
                        High
                      </Badge>
                    </div>
                    <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                      <Calendar className="size-4" />
                      Jun 18
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="size-8 rounded-full overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc1NDkyMzc3N3ww&ixlib=rb-4.1.0&q=80&w=400"
                          alt="Assignee"
                          className="object-cover w-full h-full"
                          data-photoid="1QF3qQ5Qm7Q"
                          data-authorname="Christina @ wocintechchat.com"
                          data-authorurl="https://unsplash.com/@wocintechchat"
                          data-blurhash="L6PZ%2?IUIU%2?~q%M{RjRj%M{RjRj"
                        />
                      </div>
                      <span className="text-neutral-500 text-sm leading-5">
                        Emma
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="rounded-full bg-neutral-100 w-full h-2">
                        <div className="w-[72%] rounded-full bg-neutral-900 h-2" />
                      </div>
                      <span className="text-neutral-500 text-xs leading-4">
                        72%
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8 rounded-full text-neutral-500"
                    >
                      <MoreHorizontal className="size-4" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-[28px_1.8fr_0.9fr_0.8fr_0.9fr_0.7fr_0.5fr_32px] transition-colors px-5 py-4 items-center gap-4">
                    <Checkbox className="rounded-md" />
                    <div className="min-w-0">
                      <div className="truncate font-medium text-neutral-950">
                        Prepare sprint review deck
                      </div>
                      <div className="truncate text-neutral-500 text-sm leading-5">
                        Summarize progress, blockers, and next sprint goals.
                      </div>
                    </div>
                    <div>
                      <Badge
                        variant="secondary"
                        className="font-medium rounded-full bg-blue-50 text-blue-600 text-xs leading-4 px-3 py-1"
                      >
                        To Do
                      </Badge>
                    </div>
                    <div>
                      <Badge className="font-medium rounded-full bg-amber-500/10 text-amber-600 text-xs leading-4 px-3 py-1">
                        Medium
                      </Badge>
                    </div>
                    <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                      <Calendar className="size-4" />
                      Jun 20
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="size-8 rounded-full overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTQ5MjM3Nzd8MA&ixlib=rb-4.1.0&q=80&w=400"
                          alt="Assignee"
                          className="object-cover w-full h-full"
                          data-photoid="mQw8mYvQm7Q"
                          data-authorname="Joseph Gonzalez"
                          data-authorurl="https://unsplash.com/@josephgonzalez"
                          data-blurhash="L6PZ%2?IUIU%2?~q%M{RjRj%M{RjRj"
                        />
                      </div>
                      <span className="text-neutral-500 text-sm leading-5">
                        Noah
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="rounded-full bg-neutral-100 w-full h-2">
                        <div className="w-[45%] rounded-full bg-neutral-900 h-2" />
                      </div>
                      <span className="text-neutral-500 text-xs leading-4">
                        45%
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8 rounded-full text-neutral-500"
                    >
                      <MoreHorizontal className="size-4" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-[28px_1.8fr_0.9fr_0.8fr_0.9fr_0.7fr_0.5fr_32px] transition-colors px-5 py-4 items-center gap-4">
                    <Checkbox className="rounded-md" />
                    <div className="min-w-0">
                      <div className="truncate font-medium text-neutral-950">
                        Refine task filters
                      </div>
                      <div className="truncate text-neutral-500 text-sm leading-5">
                        Improve filtering for status, priority, and due dates.
                      </div>
                    </div>
                    <div>
                      <Badge
                        variant="secondary"
                        className="font-medium rounded-full bg-indigo-50 text-indigo-600 text-xs leading-4 px-3 py-1"
                      >
                        In Progress
                      </Badge>
                    </div>
                    <div>
                      <Badge className="font-medium rounded-full bg-emerald-500/10 text-emerald-600 text-xs leading-4 px-3 py-1">
                        Low
                      </Badge>
                    </div>
                    <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                      <Calendar className="size-4" />
                      Jun 22
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="size-8 rounded-full overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                          alt="Assignee"
                          className="object-cover w-full h-full"
                          data-photoid="pQw8mYvQm7Q"
                          data-authorname="Mubariz Mehdizadeh"
                          data-authorurl="https://unsplash.com/@mubarizmehdizadeh"
                          data-blurhash="L6PZ%2?IUIU%2?~q%M{RjRj%M{RjRj"
                        />
                      </div>
                      <span className="text-neutral-500 text-sm leading-5">
                        Mia
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="rounded-full bg-neutral-100 w-full h-2">
                        <div className="w-[88%] rounded-full bg-neutral-900 h-2" />
                      </div>
                      <span className="text-neutral-500 text-xs leading-4">
                        88%
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8 rounded-full text-neutral-500"
                    >
                      <MoreHorizontal className="size-4" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-[28px_1.8fr_0.9fr_0.8fr_0.9fr_0.7fr_0.5fr_32px] transition-colors px-5 py-4 items-center gap-4">
                    <Checkbox className="rounded-md" />
                    <div className="min-w-0">
                      <div className="truncate font-medium text-neutral-950">
                        QA bug triage
                      </div>
                      <div className="truncate text-neutral-500 text-sm leading-5">
                        Review incoming issues and assign fixes to owners.
                      </div>
                    </div>
                    <div>
                      <Badge
                        variant="secondary"
                        className="font-medium rounded-full bg-amber-50 text-amber-700 text-xs leading-4 px-3 py-1"
                      >
                        Review
                      </Badge>
                    </div>
                    <div>
                      <Badge className="font-medium rounded-full bg-emerald-500/10 text-emerald-600 text-xs leading-4 px-3 py-1">
                        Low
                      </Badge>
                    </div>
                    <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                      <Calendar className="size-4" />
                      Jun 24
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="size-8 rounded-full overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                          alt="Assignee"
                          className="object-cover w-full h-full"
                          data-photoid="rQw8mYvQm7Q"
                          data-authorname="Allan Dias"
                          data-authorurl="https://unsplash.com/@allandias"
                          data-blurhash="L6PZ%2?IUIU%2?~q%M{RjRj%M{RjRj"
                        />
                      </div>
                      <span className="text-neutral-500 text-sm leading-5">
                        Liam
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="rounded-full bg-neutral-100 w-full h-2">
                        <div className="w-[61%] rounded-full bg-neutral-900 h-2" />
                      </div>
                      <span className="text-neutral-500 text-xs leading-4">
                        61%
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8 rounded-full text-neutral-500"
                    >
                      <MoreHorizontal className="size-4" />
                    </Button>
                  </div>
                </div>
                <div className="text-neutral-500 text-sm leading-5 border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid flex px-5 py-4 justify-between items-center">
                  <div>Showing 1–4 of 24 tasks</div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" className="rounded-full px-3 h-9">
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      className="rounded-full bg-neutral-900 text-neutral-50 px-3 h-9"
                    >
                      1
                    </Button>
                    <Button variant="outline" className="rounded-full px-3 h-9">
                      2
                    </Button>
                    <Button variant="outline" className="rounded-full px-3 h-9">
                      Next
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </main>
    );
}
