import { useEffect } from "react";
import {
  BarChart3,
  Bell,
  Calendar,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Layers,
  LayoutDashboard,
  Plus,
  Settings,
  Users,
} from "lucide-react";

import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
    <main className="bg-white flex-1">
      <div className="flex flex-1 gap-0">
            <div className="flex p-8 flex-col flex-1 gap-6 overflow-hidden">
              <div className="flex justify-between items-center">
                <div className="flex flex-col gap-1">
                  <h1 className="font-bold text-neutral-950 text-2xl leading-8">
                    Calendar
                  </h1>
                  <p className="text-neutral-500 text-sm leading-5">
                    Manage your schedule and deadlines
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-white border-neutral-200 border-1 border-solid flex p-1 items-center gap-1">
                    <button className="transition-colors rounded-md p-1.5">
                      <ChevronLeft className="size-4 text-neutral-500" />
                    </button>
                    <span className="min-w-[110px] font-semibold text-center text-neutral-950 text-sm leading-5 px-3">
                      July 2025
                    </span>
                    <button className="transition-colors rounded-md p-1.5">
                      <ChevronRight className="size-4 text-neutral-500" />
                    </button>
                  </div>
                  <button className="transition-colors font-medium rounded-lg bg-white text-neutral-950 text-sm leading-5 border-neutral-200 border-1 border-solid px-4 py-2">
                    Today
                  </button>
                  <button className="transition-colors font-semibold rounded-lg bg-indigo-500 text-white text-sm leading-5 flex px-4 py-2 items-center gap-2">
                    <Plus className="size-4" />
                    Create Task
                  </button>
                </div>
              </div>
              <div className="rounded-2xl bg-white border-neutral-200 border-1 border-solid flex flex-col flex-1 overflow-hidden">
                <div className="grid grid-cols-7 border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid">
                  <div className="font-semibold text-center uppercase text-neutral-500 text-xs leading-4 tracking-wider border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid py-3">
                    Sun
                  </div>
                  <div className="font-semibold text-center uppercase text-neutral-500 text-xs leading-4 tracking-wider border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid py-3">
                    Mon
                  </div>
                  <div className="font-semibold text-center uppercase text-neutral-500 text-xs leading-4 tracking-wider border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid py-3">
                    Tue
                  </div>
                  <div className="font-semibold text-center uppercase text-neutral-500 text-xs leading-4 tracking-wider border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid py-3">
                    Wed
                  </div>
                  <div className="font-semibold text-center uppercase text-neutral-500 text-xs leading-4 tracking-wider border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid py-3">
                    Thu
                  </div>
                  <div className="font-semibold text-center uppercase text-neutral-500 text-xs leading-4 tracking-wider border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid py-3">
                    Fri
                  </div>
                  <div className="font-semibold text-center uppercase text-neutral-500 text-xs leading-4 tracking-wider py-3">
                    Sat
                  </div>
                </div>
                <div className="grid grid-cols-7 flex-1">
                  <div className="min-h-[120px] group relative bg-slate-50 border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-500/50 text-xs leading-4">
                      29
                    </span>
                  </div>
                  <div className="min-h-[120px] group relative bg-slate-50 border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-500/50 text-xs leading-4">
                      30
                    </span>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      1
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-indigo-500/10 text-indigo-500 text-[10px] px-1.5 py-0.5">
                        Sprint kickoff
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      2
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-amber-100 text-amber-700 text-[10px] px-1.5 py-0.5">
                        Design review
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      3
                    </span>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      4
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-red-100 text-red-600 text-[10px] px-1.5 py-0.5">
                        API deadline
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      5
                    </span>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      6
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-green-100 text-green-700 text-[10px] px-1.5 py-0.5">
                        Docs update
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      7
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-indigo-500/10 text-indigo-500 text-[10px] px-1.5 py-0.5">
                        Team standup
                      </span>
                      <span className="truncate font-medium rounded-full bg-amber-100 text-amber-700 text-[10px] px-1.5 py-0.5">
                        UI mockups
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      8
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-red-100 text-red-600 text-[10px] px-1.5 py-0.5">
                        Bug fix P1
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      9
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-green-100 text-green-700 text-[10px] px-1.5 py-0.5">
                        QA testing
                      </span>
                      <span className="truncate font-medium rounded-full bg-indigo-500/10 text-indigo-500 text-[10px] px-1.5 py-0.5">
                        Client call
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      10
                    </span>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      11
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-amber-100 text-amber-700 text-[10px] px-1.5 py-0.5">
                        Perf review
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      12
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-red-100 text-red-600 text-[10px] px-1.5 py-0.5">
                        Release v2.1
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      13
                    </span>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      14
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-indigo-500/10 text-indigo-500 text-[10px] px-1.5 py-0.5">
                        Sprint review
                      </span>
                      <span className="truncate font-medium rounded-full bg-green-100 text-green-700 text-[10px] px-1.5 py-0.5">
                        Retro meeting
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      15
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-amber-100 text-amber-700 text-[10px] px-1.5 py-0.5">
                        Wireframes
                      </span>
                      <span className="truncate font-medium rounded-full bg-red-100 text-red-600 text-[10px] px-1.5 py-0.5">
                        Hotfix deploy
                      </span>
                      <span className="cursor-pointer font-semibold text-indigo-500 text-[10px] px-1">
                        +2 more
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      16
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-indigo-500/10 text-indigo-500 text-[10px] px-1.5 py-0.5">
                        Onboarding
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      17
                    </span>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      18
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-green-100 text-green-700 text-[10px] px-1.5 py-0.5">
                        Code review
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      19
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-amber-100 text-amber-700 text-[10px] px-1.5 py-0.5">
                        Stakeholder
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      20
                    </span>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      21
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-red-100 text-red-600 text-[10px] px-1.5 py-0.5">
                        Security audit
                      </span>
                      <span className="truncate font-medium rounded-full bg-indigo-500/10 text-indigo-500 text-[10px] px-1.5 py-0.5">
                        Sprint plan
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      22
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-green-100 text-green-700 text-[10px] px-1.5 py-0.5">
                        Unit tests
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      23
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-amber-100 text-amber-700 text-[10px] px-1.5 py-0.5">
                        API docs
                      </span>
                      <span className="truncate font-medium rounded-full bg-red-100 text-red-600 text-[10px] px-1.5 py-0.5">
                        DB migration
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold rounded-full bg-indigo-500 text-white text-[10px] flex justify-center items-center w-6 h-6">
                        24
                      </span>
                    </div>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-indigo-500/10 text-indigo-500 text-[10px] px-1.5 py-0.5">
                        Today standup
                      </span>
                      <span className="truncate font-medium rounded-full bg-red-100 text-red-600 text-[10px] px-1.5 py-0.5">
                        Launch prep
                      </span>
                      <span className="cursor-pointer font-semibold text-indigo-500 text-[10px] px-1">
                        +1 more
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      25
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-green-100 text-green-700 text-[10px] px-1.5 py-0.5">
                        Deploy v2.2
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      26
                    </span>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      27
                    </span>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      28
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-amber-100 text-amber-700 text-[10px] px-1.5 py-0.5">
                        Q3 planning
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      29
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-red-100 text-red-600 text-[10px] px-1.5 py-0.5">
                        Final review
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      30
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-indigo-500/10 text-indigo-500 text-[10px] px-1.5 py-0.5">
                        Month close
                      </span>
                      <span className="truncate font-medium rounded-full bg-green-100 text-green-700 text-[10px] px-1.5 py-0.5">
                        Handoff
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-950 text-xs leading-4">
                      31
                    </span>
                    <div className="flex mt-1 flex-col gap-1">
                      <span className="truncate font-medium rounded-full bg-red-100 text-red-600 text-[10px] px-1.5 py-0.5">
                        Sprint end
                      </span>
                    </div>
                  </div>
                  <div className="min-h-[120px] group relative bg-slate-50 border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid p-2">
                    <span className="font-medium text-neutral-500/50 text-xs leading-4">
                      1
                    </span>
                  </div>
                  <div className="min-h-[120px] group relative bg-slate-50 border-neutral-200 border-0 border-solid p-2">
                    <span className="font-medium text-neutral-500/50 text-xs leading-4">
                      2
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="shrink-0 bg-white border-neutral-200 border-t-0 border-r-0 border-b-0 border-l-1 border-solid flex p-6 flex-col gap-6 w-65">
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <h2 className="font-bold text-neutral-950 text-sm leading-5">
                    Upcoming Deadlines
                  </h2>
                  <span className="text-neutral-500 text-xs leading-4">
                    Next 7 days
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="rounded-xl bg-slate-50 border-neutral-200 border-1 border-solid flex p-3 items-start gap-3">
                    <div className="shrink-0 rounded-lg bg-red-50 border-red-100 border-1 border-solid flex flex-col justify-center items-center w-10 h-10">
                      <span className="font-bold uppercase text-red-500 text-[10px]">
                        Jul
                      </span>
                      <span className="leading-none font-bold text-red-600 text-sm leading-5">
                        25
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex mb-1 items-center gap-1.5">
                        <span className="font-semibold rounded-full bg-red-100 text-red-600 text-[10px] px-1.5 py-0.5">
                          High
                        </span>
                      </div>
                      <p className="truncate font-semibold text-neutral-950 text-xs leading-4">
                        Deploy v2.2 to Production
                      </p>
                      <div className="flex mt-1 items-center gap-1.5">
                        <div className="rounded-full w-4 h-4 overflow-hidden">
                          <img
                            src="https://images.unsplash.com/photo-1740252117044-2af197eea287?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwYXZhdGFyJTIwcHJvZmlsZSUyMHBob3RvJTIwbWFufGVufDF8Mnx8fDE3ODExNjkyNzh8MA&ixlib=rb-4.1.0&q=80&w=400"
                            alt="Assignee"
                            className="object-cover w-full h-full"
                            data-photoid="gEf9bOMTZtk"
                            data-authorname="luthfi alfarizi"
                            data-authorurl="https://unsplash.com/@luthfialfarizi"
                            data-blurhash="LYD,v6kB53a{x*ayWHfRJZj[x9ay"
                          />
                        </div>
                        <span className="text-neutral-500 text-[10px]">
                          Alex M.
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 border-neutral-200 border-1 border-solid flex p-3 items-start gap-3">
                    <div className="shrink-0 rounded-lg bg-amber-50 border-amber-100 border-1 border-solid flex flex-col justify-center items-center w-10 h-10">
                      <span className="font-bold uppercase text-amber-500 text-[10px]">
                        Jul
                      </span>
                      <span className="leading-none font-bold text-amber-600 text-sm leading-5">
                        26
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex mb-1 items-center gap-1.5">
                        <span className="font-semibold rounded-full bg-amber-100 text-amber-700 text-[10px] px-1.5 py-0.5">
                          Medium
                        </span>
                      </div>
                      <p className="truncate font-semibold text-neutral-950 text-xs leading-4">
                        Q3 Planning Presentation
                      </p>
                      <div className="flex mt-1 items-center gap-1.5">
                        <div className="rounded-full w-4 h-4 overflow-hidden">
                          <img
                            src="https://images.unsplash.com/photo-1740252117027-4275d3f84385?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwYXZhdGFyJTIwcHJvZmlsZSUyMHBob3RvJTIwd29tYW58ZW58MXwyfHx8MTc4MTE2OTI3OHww&ixlib=rb-4.1.0&q=80&w=400"
                            alt="Assignee"
                            className="object-cover w-full h-full"
                            data-photoid="yXAGGbVuhEY"
                            data-authorname="luthfi alfarizi"
                            data-authorurl="https://unsplash.com/@luthfialfarizi"
                            data-blurhash="LSM@;{ofl%kBOJaf$*a#x@j[nhj?"
                          />
                        </div>
                        <span className="text-neutral-500 text-[10px]">
                          Sarah C.
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 border-neutral-200 border-1 border-solid flex p-3 items-start gap-3">
                    <div className="shrink-0 rounded-lg bg-indigo-500/10 border-indigo-500/20 border-1 border-solid flex flex-col justify-center items-center w-10 h-10">
                      <span className="font-bold uppercase text-indigo-500 text-[10px]">
                        Jul
                      </span>
                      <span className="leading-none font-bold text-indigo-500 text-sm leading-5">
                        27
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex mb-1 items-center gap-1.5">
                        <span className="font-semibold rounded-full bg-indigo-500/10 text-indigo-500 text-[10px] px-1.5 py-0.5">
                          General
                        </span>
                      </div>
                      <p className="truncate font-semibold text-neutral-950 text-xs leading-4">
                        Sprint Retrospective
                      </p>
                      <div className="flex mt-1 items-center gap-1.5">
                        <div className="rounded-full w-4 h-4 overflow-hidden">
                          <img
                            src="https://images.unsplash.com/photo-1740252117044-2af197eea287?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwYXZhdGFyJTIwcHJvZmlsZSUyMHBob3RvJTIwbWFufGVufDF8Mnx8fDE3ODExNjkyNzh8MA&ixlib=rb-4.1.0&q=80&w=400"
                            alt="Assignee"
                            className="object-cover w-full h-full"
                            data-photoid="gEf9bOMTZtk"
                            data-authorname="luthfi alfarizi"
                            data-authorurl="https://unsplash.com/@luthfialfarizi"
                            data-blurhash="LYD,v6kB53a{x*ayWHfRJZj[x9ay"
                          />
                        </div>
                        <span className="text-neutral-500 text-[10px]">
                          James K.
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 border-neutral-200 border-1 border-solid flex p-3 items-start gap-3">
                    <div className="shrink-0 rounded-lg bg-red-50 border-red-100 border-1 border-solid flex flex-col justify-center items-center w-10 h-10">
                      <span className="font-bold uppercase text-red-500 text-[10px]">
                        Jul
                      </span>
                      <span className="leading-none font-bold text-red-600 text-sm leading-5">
                        28
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex mb-1 items-center gap-1.5">
                        <span className="font-semibold rounded-full bg-red-100 text-red-600 text-[10px] px-1.5 py-0.5">
                          High
                        </span>
                      </div>
                      <p className="truncate font-semibold text-neutral-950 text-xs leading-4">
                        Security Patch Release
                      </p>
                      <div className="flex mt-1 items-center gap-1.5">
                        <div className="rounded-full w-4 h-4 overflow-hidden">
                          <img
                            src="https://images.unsplash.com/photo-1740252117027-4275d3f84385?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwYXZhdGFyJTIwcHJvZmlsZSUyMHBob3RvJTIwd29tYW58ZW58MXwyfHx8MTc4MTE2OTI3OHww&ixlib=rb-4.1.0&q=80&w=400"
                            alt="Assignee"
                            className="object-cover w-full h-full"
                            data-photoid="yXAGGbVuhEY"
                            data-authorname="luthfi alfarizi"
                            data-authorurl="https://unsplash.com/@luthfialfarizi"
                            data-blurhash="LSM@;{ofl%kBOJaf$*a#x@j[nhj?"
                          />
                        </div>
                        <span className="text-neutral-500 text-[10px]">
                          Sarah C.
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 border-neutral-200 border-1 border-solid flex p-3 items-start gap-3">
                    <div className="shrink-0 rounded-lg bg-green-50 border-green-100 border-1 border-solid flex flex-col justify-center items-center w-10 h-10">
                      <span className="font-bold uppercase text-green-600 text-[10px]">
                        Jul
                      </span>
                      <span className="leading-none font-bold text-green-700 text-sm leading-5">
                        29
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex mb-1 items-center gap-1.5">
                        <span className="font-semibold rounded-full bg-green-100 text-green-700 text-[10px] px-1.5 py-0.5">
                          Low
                        </span>
                      </div>
                      <p className="truncate font-semibold text-neutral-950 text-xs leading-4">
                        Update API Documentation
                      </p>
                      <div className="flex mt-1 items-center gap-1.5">
                        <div className="rounded-full w-4 h-4 overflow-hidden">
                          <img
                            src="https://images.unsplash.com/photo-1740252117044-2af197eea287?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwYXZhdGFyJTIwcHJvZmlsZSUyMHBob3RvJTIwbWFufGVufDF8Mnx8fDE3ODExNjkyNzh8MA&ixlib=rb-4.1.0&q=80&w=400"
                            alt="Assignee"
                            className="object-cover w-full h-full"
                            data-photoid="gEf9bOMTZtk"
                            data-authorname="luthfi alfarizi"
                            data-authorurl="https://unsplash.com/@luthfialfarizi"
                            data-blurhash="LYD,v6kB53a{x*ayWHfRJZj[x9ay"
                          />
                        </div>
                        <span className="text-neutral-500 text-[10px]">
                          Alex M.
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 border-neutral-200 border-1 border-solid flex p-3 items-start gap-3">
                    <div className="shrink-0 rounded-lg bg-amber-50 border-amber-100 border-1 border-solid flex flex-col justify-center items-center w-10 h-10">
                      <span className="font-bold uppercase text-amber-500 text-[10px]">
                        Jul
                      </span>
                      <span className="leading-none font-bold text-amber-600 text-sm leading-5">
                        30
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex mb-1 items-center gap-1.5">
                        <span className="font-semibold rounded-full bg-amber-100 text-amber-700 text-[10px] px-1.5 py-0.5">
                          Medium
                        </span>
                      </div>
                      <p className="truncate font-semibold text-neutral-950 text-xs leading-4">
                        Month-End Handoff Report
                      </p>
                      <div className="flex mt-1 items-center gap-1.5">
                        <div className="rounded-full w-4 h-4 overflow-hidden">
                          <img
                            src="https://images.unsplash.com/photo-1740252117027-4275d3f84385?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwYXZhdGFyJTIwcHJvZmlsZSUyMHBob3RvJTIwd29tYW58ZW58MXwyfHx8MTc4MTE2OTI3OHww&ixlib=rb-4.1.0&q=80&w=400"
                            alt="Assignee"
                            className="object-cover w-full h-full"
                            data-photoid="yXAGGbVuhEY"
                            data-authorname="luthfi alfarizi"
                            data-authorurl="https://unsplash.com/@luthfialfarizi"
                            data-blurhash="LSM@;{ofl%kBOJaf$*a#x@j[nhj?"
                          />
                        </div>
                        <span className="text-neutral-500 text-[10px]">
                          Sarah C.
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 border-neutral-200 border-1 border-solid flex p-3 items-start gap-3">
                    <div className="shrink-0 rounded-lg bg-red-50 border-red-100 border-1 border-solid flex flex-col justify-center items-center w-10 h-10">
                      <span className="font-bold uppercase text-red-500 text-[10px]">
                        Jul
                      </span>
                      <span className="leading-none font-bold text-red-600 text-sm leading-5">
                        31
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex mb-1 items-center gap-1.5">
                        <span className="font-semibold rounded-full bg-red-100 text-red-600 text-[10px] px-1.5 py-0.5">
                          High
                        </span>
                      </div>
                      <p className="truncate font-semibold text-neutral-950 text-xs leading-4">
                        Sprint End Deployment
                      </p>
                      <div className="flex mt-1 items-center gap-1.5">
                        <div className="rounded-full w-4 h-4 overflow-hidden">
                          <img
                            src="https://images.unsplash.com/photo-1740252117044-2af197eea287?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwYXZhdGFyJTIwcHJvZmlsZSUyMHBob3RvJTIwbWFufGVufDF8Mnx8fDE3ODExNjkyNzh8MA&ixlib=rb-4.1.0&q=80&w=400"
                            alt="Assignee"
                            className="object-cover w-full h-full"
                            data-photoid="gEf9bOMTZtk"
                            data-authorname="luthfi alfarizi"
                            data-authorurl="https://unsplash.com/@luthfialfarizi"
                            data-blurhash="LYD,v6kB53a{x*ayWHfRJZj[x9ay"
                          />
                        </div>
                        <span className="text-neutral-500 text-[10px]">
                          James K.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid pt-4">
                <div className="flex mb-3 items-center gap-2">
                  <h3 className="font-bold text-neutral-950 text-xs leading-4">
                    Priority Legend
                  </h3>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="shrink-0 rounded-full bg-red-400 w-3 h-3" />
                    <span className="text-neutral-500 text-xs leading-4">
                      High Priority
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="shrink-0 rounded-full bg-amber-400 w-3 h-3" />
                    <span className="text-neutral-500 text-xs leading-4">
                      Medium Priority
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="shrink-0 rounded-full bg-green-400 w-3 h-3" />
                    <span className="text-neutral-500 text-xs leading-4">
                      Low Priority
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="shrink-0 rounded-full bg-indigo-500 w-3 h-3" />
                    <span className="text-neutral-500 text-xs leading-4">
                      General Task
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
    </main>
  );
}
