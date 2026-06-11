import { useEffect } from "react";
import {
  ArrowUpDown,
  BarChart3,
  Bell,
  Calendar,
  CalendarDays,
  CheckSquare,
  ChevronDown,
  Filter,
  LayoutDashboard,
  LogOut,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  SunMedium,
  Users,
} from "lucide-react";

import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
      <main className="p-8 flex-1">
              <div className="flex justify-between items-start gap-6">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <h1 className="font-semibold text-4xl leading-10 tracking-tight">
                      All Tasks
                    </h1>
                    <span className="shadow-sm rounded-full bg-white text-neutral-500 text-sm leading-5 border-neutral-200 border-1 border-solid px-3 py-1">
                      128 tasks
                    </span>
                  </div>
                  <p className="text-neutral-500 text-sm leading-5">
                    Sortable task table view for planning, tracking, and
                    delivery.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button className="inline-flex shadow-sm font-medium rounded-full bg-neutral-900 text-neutral-50 text-sm leading-5 px-5 py-3 items-center gap-2">
                    <Plus className="size-4" />
                    Create Task
                  </button>
                  <button className="inline-flex shadow-sm font-medium rounded-full bg-white text-neutral-950 text-sm leading-5 border-neutral-200 border-1 border-solid px-4 py-3 items-center gap-2">
                    <Filter className="size-4" />
                    Filter
                  </button>
                  <button className="inline-flex shadow-sm font-medium rounded-full bg-white text-neutral-950 text-sm leading-5 border-neutral-200 border-1 border-solid px-4 py-3 items-center gap-2">
                    <ArrowUpDown className="size-4" />
                    Sort
                  </button>
                </div>
              </div>
              <div className="flex mt-6 flex-wrap gap-3">
                <button className="inline-flex shadow-sm rounded-full bg-white text-neutral-950 text-sm leading-5 border-neutral-200 border-1 border-solid px-4 py-2 items-center gap-2">
                  <span>Status</span>
                  <ChevronDown className="size-4 text-neutral-500" />
                </button>
                <button className="inline-flex shadow-sm rounded-full bg-white text-neutral-950 text-sm leading-5 border-neutral-200 border-1 border-solid px-4 py-2 items-center gap-2">
                  <span>Priority</span>
                  <ChevronDown className="size-4 text-neutral-500" />
                </button>
                <button className="inline-flex shadow-sm rounded-full bg-white text-neutral-950 text-sm leading-5 border-neutral-200 border-1 border-solid px-4 py-2 items-center gap-2">
                  <span>Assignee</span>
                  <ChevronDown className="size-4 text-neutral-500" />
                </button>
                <button className="inline-flex shadow-sm rounded-full bg-white text-neutral-950 text-sm leading-5 border-neutral-200 border-1 border-solid px-4 py-2 items-center gap-2">
                  <span>Due Date</span>
                  <ChevronDown className="size-4 text-neutral-500" />
                </button>
                <button className="inline-flex shadow-sm rounded-full bg-white text-neutral-950 text-sm leading-5 border-neutral-200 border-1 border-solid px-4 py-2 items-center gap-2">
                  <span>Tags</span>
                  <ChevronDown className="size-4 text-neutral-500" />
                </button>
              </div>
              <div className="shadow-sm rounded-3xl bg-white border-neutral-200 border-1 border-solid mt-6 overflow-hidden">
                <div className="border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid px-6 py-4">
                  <div className="grid grid-cols-[36px_1.8fr_0.9fr_0.8fr_0.9fr_0.8fr_0.8fr_36px] font-medium uppercase text-neutral-500 text-xs leading-4 tracking-wide items-center gap-4">
                    <div className="flex justify-center items-center">
                      <CheckSquare className="size-4" />
                    </div>
                    <button className="text-left flex items-center gap-1">
                      <span>Task</span>
                      <ArrowUpDown className="size-3.5" />
                    </button>
                    <button className="text-left flex items-center gap-1">
                      <span>Status</span>
                      <ArrowUpDown className="size-3.5" />
                    </button>
                    <button className="text-left flex items-center gap-1">
                      <span>Priority</span>
                      <ArrowUpDown className="size-3.5" />
                    </button>
                    <button className="text-left flex items-center gap-1">
                      <span>Assignee</span>
                      <ArrowUpDown className="size-3.5" />
                    </button>
                    <button className="text-left flex items-center gap-1">
                      <span>Due Date</span>
                      <ArrowUpDown className="size-3.5" />
                    </button>
                    <button className="text-left flex items-center gap-1">
                      <span>Progress</span>
                      <ArrowUpDown className="size-3.5" />
                    </button>
                    <div />
                  </div>
                </div>
                <div className="divide-y divide-border">
                  <div className="grid grid-cols-[36px_1.8fr_0.9fr_0.8fr_0.9fr_0.8fr_0.8fr_36px] px-6 py-5 items-center gap-4">
                    <div className="flex justify-center items-center">
                      <div className="size-4 rounded-sm bg-white border-neutral-200 border-1 border-solid" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-medium">
                        Finalize onboarding flow
                      </span>
                      <span className="text-neutral-500 text-sm leading-5">
                        Refine the first-run experience and tighten the
                        permission step.
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex font-medium rounded-full bg-neutral-100 text-neutral-500 text-xs leading-4 px-3 py-1">
                        Backlog
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex font-medium rounded-full bg-red-50 text-red-600 text-xs leading-4 px-3 py-1">
                        High
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <img
                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjB3b21hbnxlbnwxfHx8fDE3NTQ5MjM3Nzd8MA&ixlib=rb-4.1.0&q=80&w=400"
                        alt="Assignee"
                        className="size-8 object-cover ring-2 ring-background rounded-full"
                        data-photoid="a1"
                        data-authorname="Allan Dias"
                        data-authorurl="https://unsplash.com/@allandias"
                        data-blurhash="L9A0%2?IU%M_3IUofWBt7RjRjRj"
                      />
                      <img
                        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjBtYW58ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                        alt="Assignee"
                        className="size-8 object-cover ring-2 ring-background rounded-full"
                        data-photoid="a2"
                        data-authorname="Ayo Ogunseinde"
                        data-authorurl="https://unsplash.com/@ayoogunseinde"
                        data-blurhash="L6PZ%2?IUIU%M_3IUofWBt7RjRjRj"
                      />
                    </div>
                    <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                      <CalendarDays className="size-4" />
                      <span>Jun 18</span>
                    </div>
                    <div className="w-full">
                      <div className="rounded-full bg-neutral-100 h-2">
                        <div className="w-[28%] rounded-full bg-red-500 h-2" />
                      </div>
                    </div>
                    <div className="text-neutral-500 flex justify-end">
                      <MoreHorizontal className="size-5" />
                    </div>
                  </div>
                  <div className="grid grid-cols-[36px_1.8fr_0.9fr_0.8fr_0.9fr_0.8fr_0.8fr_36px] px-6 py-5 items-center gap-4">
                    <div className="flex justify-center items-center">
                      <div className="size-4 rounded-sm bg-white border-neutral-200 border-1 border-solid" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-medium">
                        Implement task templates
                      </span>
                      <span className="text-neutral-500 text-sm leading-5">
                        Create reusable templates for recurring work and
                        handoffs.
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex font-medium rounded-full bg-blue-50 text-blue-600 text-xs leading-4 px-3 py-1">
                        To Do
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex font-medium rounded-full bg-red-50 text-red-600 text-xs leading-4 px-3 py-1">
                        High
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <img
                        src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjBtYW58ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                        alt="Assignee"
                        className="size-8 object-cover ring-2 ring-background rounded-full"
                        data-photoid="a3"
                        data-authorname="Ayo Ogunseinde"
                        data-authorurl="https://unsplash.com/@ayoogunseinde"
                        data-blurhash="L6PZ%2?IUIU%M_3IUofWBt7RjRjRj"
                      />
                      <img
                        src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjB3b21hbnxlbnwxfHx8fDE3NTQ5MjM3Nzd8MA&ixlib=rb-4.1.0&q=80&w=400"
                        alt="Assignee"
                        className="size-8 object-cover ring-2 ring-background rounded-full"
                        data-photoid="a4"
                        data-authorname="Ayo Ogunseinde"
                        data-authorurl="https://unsplash.com/@ayoogunseinde"
                        data-blurhash="L9A0%2?IU%M_3IUofWBt7RjRjRj"
                      />
                    </div>
                    <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                      <CalendarDays className="size-4" />
                      <span>Jun 19</span>
                    </div>
                    <div className="w-full">
                      <div className="rounded-full bg-neutral-100 h-2">
                        <div className="w-[46%] rounded-full bg-neutral-900 h-2" />
                      </div>
                    </div>
                    <div className="text-neutral-500 flex justify-end">
                      <MoreHorizontal className="size-5" />
                    </div>
                  </div>
                  <div className="grid grid-cols-[36px_1.8fr_0.9fr_0.8fr_0.9fr_0.8fr_0.8fr_36px] px-6 py-5 items-center gap-4">
                    <div className="flex justify-center items-center">
                      <div className="size-4 rounded-sm bg-white border-neutral-200 border-1 border-solid" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-medium">
                        Build drag and drop sorting
                      </span>
                      <span className="text-neutral-500 text-sm leading-5">
                        Enable intuitive card reordering with smooth
                        interactions.
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex font-medium rounded-full bg-amber-50 text-amber-600 text-xs leading-4 px-3 py-1">
                        Review
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex font-medium rounded-full bg-amber-50 text-amber-600 text-xs leading-4 px-3 py-1">
                        Medium
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <img
                        src="https://images.unsplash.com/photo-1517841905240-472988babdf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjB3b21hbnxlbnwxfHx8fDE3NTQ5MjM3Nzd8MA&ixlib=rb-4.1.0&q=80&w=400"
                        alt="Assignee"
                        className="size-8 object-cover ring-2 ring-background rounded-full"
                        data-photoid="a5"
                        data-authorname="Ayo Ogunseinde"
                        data-authorurl="https://unsplash.com/@ayoogunseinde"
                        data-blurhash="L9A0%2?IU%M_3IUofWBt7RjRjRj"
                      />
                      <img
                        src="https://images.unsplash.com/photo-1504593811423-6dd665756598?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjBtYW58ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                        alt="Assignee"
                        className="size-8 object-cover ring-2 ring-background rounded-full"
                        data-photoid="a6"
                        data-authorname="Ayo Ogunseinde"
                        data-authorurl="https://unsplash.com/@ayoogunseinde"
                        data-blurhash="L6PZ%2?IUIU%M_3IUofWBt7RjRjRj"
                      />
                    </div>
                    <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                      <CalendarDays className="size-4" />
                      <span>Jun 21</span>
                    </div>
                    <div className="w-full">
                      <div className="rounded-full bg-neutral-100 h-2">
                        <div className="w-[72%] rounded-full bg-amber-500 h-2" />
                      </div>
                    </div>
                    <div className="text-neutral-500 flex justify-end">
                      <MoreHorizontal className="size-5" />
                    </div>
                  </div>
                  <div className="grid grid-cols-[36px_1.8fr_0.9fr_0.8fr_0.9fr_0.8fr_0.8fr_36px] px-6 py-5 items-center gap-4">
                    <div className="flex justify-center items-center">
                      <div className="size-4 rounded-sm bg-white border-neutral-200 border-1 border-solid" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-medium">QA regression pass</span>
                      <span className="text-neutral-500 text-sm leading-5">
                        Validate critical flows before the release candidate
                        ships.
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex font-medium rounded-full bg-green-50 text-green-600 text-xs leading-4 px-3 py-1">
                        Done
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex font-medium rounded-full bg-green-50 text-green-600 text-xs leading-4 px-3 py-1">
                        Low
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <img
                        src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjB3b21hbnxlbnwxfHx8fDE3NTQ5MjM3Nzd8MA&ixlib=rb-4.1.0&q=80&w=400"
                        alt="Assignee"
                        className="size-8 object-cover ring-2 ring-background rounded-full"
                        data-photoid="a7"
                        data-authorname="Ayo Ogunseinde"
                        data-authorurl="https://unsplash.com/@ayoogunseinde"
                        data-blurhash="L9A0%2?IU%M_3IUofWBt7RjRjRj"
                      />
                      <img
                        src="https://images.unsplash.com/photo-1504593811423-6dd665756598?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjBtYW58ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                        alt="Assignee"
                        className="size-8 object-cover ring-2 ring-background rounded-full"
                        data-photoid="a8"
                        data-authorname="Ayo Ogunseinde"
                        data-authorurl="https://unsplash.com/@ayoogunseinde"
                        data-blurhash="L6PZ%2?IUIU%M_3IUofWBt7RjRjRj"
                      />
                    </div>
                    <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                      <CalendarDays className="size-4" />
                      <span>Jun 22</span>
                    </div>
                    <div className="w-full">
                      <div className="rounded-full bg-neutral-100 h-2">
                        <div className="w-[100%] rounded-full bg-green-500 h-2" />
                      </div>
                    </div>
                    <div className="text-neutral-500 flex justify-end">
                      <MoreHorizontal className="size-5" />
                    </div>
                  </div>
                  <div className="grid grid-cols-[36px_1.8fr_0.9fr_0.8fr_0.9fr_0.8fr_0.8fr_36px] px-6 py-5 items-center gap-4">
                    <div className="flex justify-center items-center">
                      <div className="size-4 rounded-sm bg-white border-neutral-200 border-1 border-solid" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-medium">
                        Sync API status updates
                      </span>
                      <span className="text-neutral-500 text-sm leading-5">
                        Keep stakeholders informed with live integration health.
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex font-medium rounded-full bg-indigo-50 text-indigo-600 text-xs leading-4 px-3 py-1">
                        In Progress
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex font-medium rounded-full bg-red-50 text-red-600 text-xs leading-4 px-3 py-1">
                        High
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <img
                        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjBtYW58ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                        alt="Assignee"
                        className="size-8 object-cover ring-2 ring-background rounded-full"
                        data-photoid="a9"
                        data-authorname="Ayo Ogunseinde"
                        data-authorurl="https://unsplash.com/@ayoogunseinde"
                        data-blurhash="L6PZ%2?IUIU%M_3IUofWBt7RjRjRj"
                      />
                      <img
                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjB3b21hbnxlbnwxfHx8fDE3NTQ5MjM3Nzd8MA&ixlib=rb-4.1.0&q=80&w=400"
                        alt="Assignee"
                        className="size-8 object-cover ring-2 ring-background rounded-full"
                        data-photoid="a10"
                        data-authorname="Allan Dias"
                        data-authorurl="https://unsplash.com/@allandias"
                        data-blurhash="L9A0%2?IU%M_3IUofWBt7RjRjRj"
                      />
                    </div>
                    <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                      <CalendarDays className="size-4" />
                      <span>Jun 24</span>
                    </div>
                    <div className="w-full">
                      <div className="rounded-full bg-neutral-100 h-2">
                        <div className="w-[61%] rounded-full bg-neutral-900 h-2" />
                      </div>
                    </div>
                    <div className="text-neutral-500 flex justify-end">
                      <MoreHorizontal className="size-5" />
                    </div>
                  </div>
                  <div className="grid grid-cols-[36px_1.8fr_0.9fr_0.8fr_0.9fr_0.8fr_0.8fr_36px] px-6 py-5 items-center gap-4">
                    <div className="flex justify-center items-center">
                      <div className="size-4 rounded-sm bg-white border-neutral-200 border-1 border-solid" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-medium">
                        Connect analytics events
                      </span>
                      <span className="text-neutral-500 text-sm leading-5">
                        Instrument key interactions to improve reporting
                        accuracy.
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex font-medium rounded-full bg-amber-50 text-amber-600 text-xs leading-4 px-3 py-1">
                        Review
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex font-medium rounded-full bg-amber-50 text-amber-600 text-xs leading-4 px-3 py-1">
                        Medium
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <img
                        src="https://images.unsplash.com/photo-1517841905240-472988babdf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjB3b21hbnxlbnwxfHx8fDE3NTQ5MjM3Nzd8MA&ixlib=rb-4.1.0&q=80&w=400"
                        alt="Assignee"
                        className="size-8 object-cover ring-2 ring-background rounded-full"
                        data-photoid="a11"
                        data-authorname="Ayo Ogunseinde"
                        data-authorurl="https://unsplash.com/@ayoogunseinde"
                        data-blurhash="L9A0%2?IU%M_3IUofWBt7RjRjRj"
                      />
                      <img
                        src="https://images.unsplash.com/photo-1504593811423-6dd665756598?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjBtYW58ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                        alt="Assignee"
                        className="size-8 object-cover ring-2 ring-background rounded-full"
                        data-photoid="a12"
                        data-authorname="Ayo Ogunseinde"
                        data-authorurl="https://unsplash.com/@ayoogunseinde"
                        data-blurhash="L6PZ%2?IUIU%M_3IUofWBt7RjRjRj"
                      />
                    </div>
                    <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                      <CalendarDays className="size-4" />
                      <span>Jun 26</span>
                    </div>
                    <div className="w-full">
                      <div className="rounded-full bg-neutral-100 h-2">
                        <div className="w-[39%] rounded-full bg-amber-500 h-2" />
                      </div>
                    </div>
                    <div className="text-neutral-500 flex justify-end">
                      <MoreHorizontal className="size-5" />
                    </div>
                  </div>
                  <div className="grid grid-cols-[36px_1.8fr_0.9fr_0.8fr_0.9fr_0.8fr_0.8fr_36px] px-6 py-5 items-center gap-4">
                    <div className="flex justify-center items-center">
                      <div className="size-4 rounded-sm bg-white border-neutral-200 border-1 border-solid" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-medium">
                        Ship release checklist
                      </span>
                      <span className="text-neutral-500 text-sm leading-5">
                        Finalize launch steps and verify all dependencies are
                        closed.
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex font-medium rounded-full bg-green-50 text-green-600 text-xs leading-4 px-3 py-1">
                        Done
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex font-medium rounded-full bg-green-50 text-green-600 text-xs leading-4 px-3 py-1">
                        Low
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <img
                        src="https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjBtYW58ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                        alt="Assignee"
                        className="size-8 object-cover ring-2 ring-background rounded-full"
                        data-photoid="a13"
                        data-authorname="Ayo Ogunseinde"
                        data-authorurl="https://unsplash.com/@ayoogunseinde"
                        data-blurhash="L6PZ%2?IUIU%M_3IUofWBt7RjRjRj"
                      />
                      <img
                        src="https://images.unsplash.com/photo-1504593811423-6dd665756598?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjBtYW58ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                        alt="Assignee"
                        className="size-8 object-cover ring-2 ring-background rounded-full"
                        data-photoid="a14"
                        data-authorname="Ayo Ogunseinde"
                        data-authorurl="https://unsplash.com/@ayoogunseinde"
                        data-blurhash="L6PZ%2?IUIU%M_3IUofWBt7RjRjRj"
                      />
                    </div>
                    <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                      <CalendarDays className="size-4" />
                      <span>Jun 28</span>
                    </div>
                    <div className="w-full">
                      <div className="rounded-full bg-neutral-100 h-2">
                        <div className="w-[100%] rounded-full bg-green-500 h-2" />
                      </div>
                    </div>
                    <div className="text-neutral-500 flex justify-end">
                      <MoreHorizontal className="size-5" />
                    </div>
                  </div>
                </div>
                <div className="text-neutral-500 text-sm leading-5 border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid flex px-6 py-4 justify-between items-center">
                  <div>Showing 1 to 8 of 128 tasks</div>
                  <div className="flex items-center gap-2">
                    <button className="shadow-sm rounded-full bg-white text-neutral-950 border-neutral-200 border-1 border-solid px-4 py-2">
                      Previous
                    </button>
                    <button className="shadow-sm rounded-full bg-neutral-900 text-neutral-50 px-4 py-2">
                      1
                    </button>
                    <button className="shadow-sm rounded-full bg-white text-neutral-950 border-neutral-200 border-1 border-solid px-4 py-2">
                      2
                    </button>
                    <button className="shadow-sm rounded-full bg-white text-neutral-950 border-neutral-200 border-1 border-solid px-4 py-2">
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </main>
    );
}
