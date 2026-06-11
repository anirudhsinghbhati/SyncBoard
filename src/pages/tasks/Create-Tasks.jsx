import { useEffect } from "react";
import {
  BarChart3,
  Bell,
  Calendar,
  CheckSquare,
  ChevronDown,
  FileText,
  LayoutDashboard,
  LogOut,
  Plus,
  Settings,
  Upload,
  UserPlus,
  Users,
  X,
} from "lucide-react";

import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
      <main className="relative bg-slate-50 flex-1 overflow-hidden">
            <div className="backdrop-blur-[6px] bg-indigo-500/8 absolute inset-0" />
            <div className="relative flex p-8 justify-center items-center h-full">
              <div className="shadow-[0_30px_80px_rgba(15,23,42,0.18)] rounded-3xl bg-white border-neutral-200 border-1 border-solid w-160 overflow-hidden">
                <div className="border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid flex px-6 py-5 justify-between items-center">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-3">
                      <h1 className="font-semibold text-2xl leading-8 tracking-tight">
                        Create Task
                      </h1>
                    </div>
                    <p className="text-neutral-500 text-sm leading-5">
                      Add a new task to your workspace
                    </p>
                  </div>
                  <button className="inline-flex size-9 transition-colors rounded-full text-neutral-500 justify-center items-center">
                    <X className="size-4" />
                  </button>
                </div>
                <div className="p-6">
                  <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-2">
                      <label className="leading-none font-medium text-sm leading-5">
                        Task Title
                      </label>
                      <div className="shadow-sm transition-colors rounded-2xl bg-white border-neutral-200 border-1 border-solid flex px-4 py-3 items-center gap-2">
                        <FileText className="size-4 text-neutral-500" />
                        <input
                          className="bg-transparent outline-none text-sm leading-5 w-full"
                          placeholder="Enter task title"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="leading-none font-medium text-sm leading-5">
                        Description
                      </label>
                      <div className="shadow-sm rounded-2xl bg-white border-neutral-200 border-1 border-solid p-4">
                        <textarea
                          className="min-h-[140px] resize-none bg-transparent outline-none text-sm leading-5 w-full"
                          placeholder="Describe the task, goals, and acceptance criteria"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="leading-none font-medium text-sm leading-5">
                          Status
                        </label>
                        <button className="shadow-sm transition-colors rounded-2xl bg-white text-sm leading-5 border-neutral-200 border-1 border-solid flex px-4 py-3 justify-between items-center">
                          <span className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-neutral-500" />
                            Backlog
                          </span>
                          <ChevronDown className="size-4 text-neutral-500" />
                        </button>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="leading-none font-medium text-sm leading-5">
                          Priority
                        </label>
                        <button className="shadow-sm transition-colors rounded-2xl bg-white text-sm leading-5 border-neutral-200 border-1 border-solid flex px-4 py-3 justify-between items-center">
                          <span className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-emerald-500" />
                            Low
                          </span>
                          <ChevronDown className="size-4 text-neutral-500" />
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="leading-none font-medium text-sm leading-5">
                          Due Date
                        </label>
                        <button className="shadow-sm transition-colors rounded-2xl bg-white text-sm leading-5 border-neutral-200 border-1 border-solid flex px-4 py-3 justify-between items-center">
                          <span className="text-neutral-500 flex items-center gap-2">
                            <Calendar className="size-4" />
                            Select date
                          </span>
                          <ChevronDown className="size-4 text-neutral-500" />
                        </button>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="leading-none font-medium text-sm leading-5">
                          Board / Project
                        </label>
                        <button className="shadow-sm transition-colors rounded-2xl bg-white text-sm leading-5 border-neutral-200 border-1 border-solid flex px-4 py-3 justify-between items-center">
                          <span className="flex items-center gap-2">
                            <FallbackComponent className="size-4 text-neutral-500" />
                            My Board
                          </span>
                          <ChevronDown className="size-4 text-neutral-500" />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="leading-none font-medium text-sm leading-5">
                        Assign Members
                      </label>
                      <div className="shadow-sm rounded-2xl bg-white border-neutral-200 border-1 border-solid flex px-4 py-3 justify-between items-center">
                        <div className="-space-x-2 flex items-center">
                          <img
                            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHByb2ZpbGV8ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                            alt="Member 1"
                            className="size-8 object-cover rounded-full border-white border-2 border-solid"
                            data-photoid="5aGUyCW_PJw"
                            data-authorname="Sasha Freemind"
                            data-authorurl="https://unsplash.com/@sashafreemind"
                            data-blurhash="L6PZ%2?IUIU%~pIUofjWBt7RjRj"
                          />
                          <img
                            src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxtYW4lMjBwcm9maWxlfGVufDF8fHx8MTc1NDkyMzc3N3ww&ixlib=rb-4.1.0&q=80&w=400"
                            alt="Member 2"
                            className="size-8 object-cover rounded-full border-white border-2 border-solid"
                            data-photoid="1oKxSKSOowE"
                            data-authorname="Ayo Ogunseinde"
                            data-authorurl="https://unsplash.com/@ayoogunseinde"
                            data-blurhash="L6PZ%2?IUIU%~pIUofjWBt7RjRj"
                          />
                          <div className="size-8 font-medium rounded-full bg-neutral-100 text-neutral-500 text-[11px] border-white border-2 border-solid flex justify-center items-center">
                            +2
                          </div>
                        </div>
                        <button className="inline-flex transition-colors font-medium rounded-full bg-neutral-100 text-neutral-900 text-xs leading-4 px-3 py-1.5 items-center gap-2">
                          <UserPlus className="size-3.5" />+ Assign
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="leading-none font-medium text-sm leading-5">
                        Tags
                      </label>
                      <div className="shadow-sm rounded-2xl bg-white border-neutral-200 border-1 border-solid p-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-medium rounded-full bg-neutral-100 text-neutral-900 text-xs leading-4 px-3 py-1">
                            UX
                          </span>
                          <span className="font-medium rounded-full bg-neutral-100 text-neutral-900 text-xs leading-4 px-3 py-1">
                            Onboarding
                          </span>
                          <input
                            className="min-w-[120px] bg-transparent outline-none text-sm leading-5 flex-1"
                            placeholder="Add tag..."
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="leading-none font-medium text-sm leading-5">
                        Attachments
                      </label>
                      <div className="transition-colors rounded-2xl bg-neutral-100/40 border-neutral-200 border-1 border-dashed p-5">
                        <div className="text-center flex flex-col justify-center items-center gap-3">
                          <div className="size-12 shadow-sm rounded-2xl bg-white text-neutral-500 flex justify-center items-center">
                            <Upload className="size-5" />
                          </div>
                          <div className="flex flex-col gap-1">
                            <p className="font-medium text-sm leading-5">
                              Drop files here or browse
                            </p>
                            <p className="text-neutral-500 text-xs leading-4">
                              PNG, JPG, PDF up to 10MB
                            </p>
                          </div>
                          <button className="inline-flex shadow-sm transition-colors font-medium rounded-full bg-neutral-900 text-neutral-50 text-sm leading-5 px-4 py-2 items-center gap-2">
                            <Plus className="size-4" />+ Add Attachment
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid flex px-6 py-4 justify-between items-center">
                  <button className="inline-flex shadow-sm transition-colors font-medium rounded-2xl bg-white text-neutral-950 text-sm leading-5 border-neutral-200 border-1 border-solid px-5 py-3 justify-center items-center">
                    Cancel
                  </button>
                  <button className="inline-flex shadow-sm transition-colors font-medium rounded-2xl bg-neutral-900 text-neutral-50 text-sm leading-5 px-5 py-3 justify-center items-center">
                    Create Task
                  </button>
                </div>
              </div>
            </div>
          </main>
    );
}
