import { useEffect } from "react";
import {
  ArrowUpDown,
  BarChart3,
  Bell,
  Calendar,
  CalendarDays,
  CheckSquare,
  ChevronDown,
  Funnel as LucideFunnel,
  LayoutDashboard,
  MoreHorizontal,
  PanelLeft,
  Plus,
  Settings,
  User,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
      <main className="min-w-0 flex flex-col flex-1">
              <header className="bg-slate-50 border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid flex px-8 py-5 justify-between items-center">
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    className="size-10 rounded-xl bg-white border-neutral-200 border-1 border-solid p-0"
                  >
                    <PanelLeft className="size-4" />
                  </Button>
                  <div className="flex flex-col">
                    <h1 className="font-bold text-2xl leading-8 tracking-tight">
                      My Board
                    </h1>
                    <p className="text-neutral-500 text-sm leading-5">
                      Plan, track, and ship work across your team
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Button className="rounded-xl bg-neutral-900 text-neutral-50 px-4 h-10">
                    <Plus className="size-4 mr-2" />
                    Create Task
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-xl bg-white border-neutral-200 border-0 border-solid px-4 h-10"
                  >
                    <LucideFunnel className="size-4 mr-2" />
                    Filter
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-xl bg-white border-neutral-200 border-0 border-solid px-4 h-10"
                  >
                    <ArrowUpDown className="size-4 mr-2" />
                    Sort
                  </Button>
                </div>
              </header>
              <div className="flex px-8 py-5 flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    variant="outline"
                    className="rounded-full bg-neutral-100 text-neutral-500 text-sm leading-5 border-neutral-200 border-0 border-solid px-4 h-10"
                  >
                    <span>Status</span>
                    <ChevronDown className="size-4 ml-2" />
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-full bg-neutral-100 text-neutral-500 text-sm leading-5 border-neutral-200 border-0 border-solid px-4 h-10"
                  >
                    <span>Priority</span>
                    <ChevronDown className="size-4 ml-2" />
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-full bg-neutral-100 text-neutral-500 text-sm leading-5 border-neutral-200 border-0 border-solid px-4 h-10"
                  >
                    <span>Assignee</span>
                    <div className="-space-x-2 flex ml-2">
                      <div className="size-6 rounded-full bg-neutral-900/20 border-white border-2 border-solid" />
                      <div className="size-6 rounded-full bg-amber-200 border-white border-2 border-solid" />
                      <div className="size-6 rounded-full bg-emerald-200 border-white border-2 border-solid" />
                    </div>
                    <ChevronDown className="size-4 ml-2" />
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-full bg-neutral-100 text-neutral-500 text-sm leading-5 border-neutral-200 border-0 border-solid px-4 h-10"
                  >
                    <span>Due Date</span>
                    <ChevronDown className="size-4 ml-2" />
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-full bg-neutral-100 text-neutral-500 text-sm leading-5 border-neutral-200 border-0 border-solid px-4 h-10"
                  >
                    <span>Tags</span>
                    <ChevronDown className="size-4 ml-2" />
                  </Button>
                </div>
                <div className="min-h-0 overflow-x-auto flex pb-2 gap-4">
                  <Card className="min-w-[280px] shadow-sm rounded-2xl bg-white border-neutral-200 border-0 border-solid p-4 flex-1 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <h2 className="font-semibold text-sm leading-5">
                            Backlog
                          </h2>
                          <Badge
                            variant="secondary"
                            className="rounded-full text-xs leading-4 px-2 py-0"
                          >
                            8
                          </Badge>
                        </div>
                        <MoreHorizontal className="size-4 text-neutral-500" />
                      </div>
                    </CardHeader>
                    <CardContent className="p-0 gap-3">
                      <div className="space-y-3">
                        <div className="border-l-red-500 shadow-sm transition-shadow rounded-2xl bg-white border-black/1 border-t-0 border-r-0 border-b-0 border-l-4 border-solid p-4">
                          <div className="flex justify-between items-start gap-3">
                            <div className="min-w-0">
                              <h3 className="font-semibold text-sm leading-5">
                                Refine onboarding checklist
                              </h3>
                              <p className="line-clamp-2 text-neutral-500 text-sm leading-5 mt-1">
                                Audit the first-run experience and tighten the
                                steps for new users to reduce drop-off and
                                improve activation.
                              </p>
                            </div>
                            <Badge className="rounded-full bg-red-50 text-red-700">
                              High
                            </Badge>
                          </div>
                          <div className="text-neutral-500 text-xs leading-4 flex mt-3 items-center gap-3">
                            <div className="flex items-center gap-1">
                              <CalendarDays className="size-3.5" />
                              <span>Jun 18</span>
                            </div>
                            <div className="-space-x-2 flex">
                              <div className="size-6 rounded-full bg-neutral-900/20 border-white border-2 border-solid" />
                              <div className="size-6 rounded-full bg-amber-200 border-white border-2 border-solid" />
                            </div>
                          </div>
                          <div className="flex mt-3 flex-wrap gap-2">
                            <Badge
                              variant="outline"
                              className="rounded-full bg-red-50 text-red-700 border-black/1 border-0 border-solid"
                            >
                              UX
                            </Badge>
                            <Badge
                              variant="outline"
                              className="rounded-full bg-slate-100 text-slate-700 border-black/1 border-0 border-solid"
                            >
                              Research
                            </Badge>
                          </div>
                          <div className="rounded-full bg-neutral-100 mt-4 h-1.5">
                            <div className="w-[18%] rounded-full bg-red-500 h-1.5" />
                          </div>
                        </div>
                        <div className="border-l-amber-500 shadow-sm transition-shadow rounded-2xl bg-white border-black/1 border-t-0 border-r-0 border-b-0 border-l-4 border-solid p-4">
                          <div className="flex justify-between items-start gap-3">
                            <div className="min-w-0">
                              <h3 className="font-semibold text-sm leading-5">
                                Prepare release notes
                              </h3>
                              <p className="line-clamp-2 text-neutral-500 text-sm leading-5 mt-1">
                                Draft the changelog, highlight improvements, and
                                coordinate final review with product and
                                support.
                              </p>
                            </div>
                            <Badge className="rounded-full bg-amber-50 text-amber-700">
                              Medium
                            </Badge>
                          </div>
                          <div className="text-neutral-500 text-xs leading-4 flex mt-3 items-center gap-3">
                            <div className="flex items-center gap-1">
                              <CalendarDays className="size-3.5" />
                              <span>Jun 20</span>
                            </div>
                            <div className="-space-x-2 flex">
                              <div className="size-6 rounded-full bg-emerald-200 border-white border-2 border-solid" />
                            </div>
                          </div>
                          <div className="flex mt-3 flex-wrap gap-2">
                            <Badge
                              variant="outline"
                              className="rounded-full bg-amber-50 text-amber-700 border-black/1 border-0 border-solid"
                            >
                              Docs
                            </Badge>
                            <Badge
                              variant="outline"
                              className="rounded-full bg-slate-100 text-slate-700 border-black/1 border-0 border-solid"
                            >
                              Launch
                            </Badge>
                          </div>
                          <div className="rounded-full bg-neutral-100 mt-4 h-1.5">
                            <div className="w-[42%] rounded-full bg-amber-500 h-1.5" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="p-0 gap-2">
                      <Button
                        variant="ghost"
                        className="rounded-xl text-neutral-500 justify-start w-full h-9"
                      >
                        <Plus className="size-4 mr-2" />
                        Add task
                      </Button>
                    </CardFooter>
                  </Card>
                  <Card className="min-w-[280px] shadow-sm rounded-2xl bg-white border-neutral-200 border-0 border-solid p-4 flex-1 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <h2 className="font-semibold text-sm leading-5">
                            To Do
                          </h2>
                          <Badge
                            variant="secondary"
                            className="rounded-full text-xs leading-4 px-2 py-0"
                          >
                            6
                          </Badge>
                        </div>
                        <MoreHorizontal className="size-4 text-neutral-500" />
                      </div>
                    </CardHeader>
                    <CardContent className="p-0 gap-3">
                      <div className="space-y-3">
                        <div className="border-l-red-500 shadow-sm transition-shadow rounded-2xl bg-white border-black/1 border-t-0 border-r-0 border-b-0 border-l-4 border-solid p-4">
                          <div className="flex justify-between items-start gap-3">
                            <div className="min-w-0">
                              <h3 className="font-semibold text-sm leading-5">
                                Implement task templates
                              </h3>
                              <p className="line-clamp-2 text-neutral-500 text-sm leading-5 mt-1">
                                Create reusable templates for recurring work so
                                teams can spin up projects faster with
                                consistent structure.
                              </p>
                            </div>
                            <Badge className="rounded-full bg-red-50 text-red-700">
                              High
                            </Badge>
                          </div>
                          <div className="text-neutral-500 text-xs leading-4 flex mt-3 items-center gap-3">
                            <div className="flex items-center gap-1">
                              <CalendarDays className="size-3.5" />
                              <span>Jun 19</span>
                            </div>
                            <div className="-space-x-2 flex">
                              <div className="size-6 rounded-full bg-neutral-900/20 border-white border-2 border-solid" />
                              <div className="size-6 rounded-full bg-sky-200 border-white border-2 border-solid" />
                            </div>
                          </div>
                          <div className="flex mt-3 flex-wrap gap-2">
                            <Badge
                              variant="outline"
                              className="rounded-full bg-red-50 text-red-700 border-black/1 border-0 border-solid"
                            >
                              Product
                            </Badge>
                            <Badge
                              variant="outline"
                              className="rounded-full bg-slate-100 text-slate-700 border-black/1 border-0 border-solid"
                            >
                              Core
                            </Badge>
                          </div>
                          <div className="rounded-full bg-neutral-100 mt-4 h-1.5">
                            <div className="w-[28%] rounded-full bg-red-500 h-1.5" />
                          </div>
                        </div>
                        <div className="border-l-emerald-500 shadow-sm transition-shadow rounded-2xl bg-white border-black/1 border-t-0 border-r-0 border-b-0 border-l-4 border-solid p-4">
                          <div className="flex justify-between items-start gap-3">
                            <div className="min-w-0">
                              <h3 className="font-semibold text-sm leading-5">
                                Update team permissions
                              </h3>
                              <p className="line-clamp-2 text-neutral-500 text-sm leading-5 mt-1">
                                Review access levels for guest collaborators and
                                tighten admin controls across shared boards.
                              </p>
                            </div>
                            <Badge className="rounded-full bg-emerald-50 text-emerald-700">
                              Low
                            </Badge>
                          </div>
                          <div className="text-neutral-500 text-xs leading-4 flex mt-3 items-center gap-3">
                            <div className="flex items-center gap-1">
                              <CalendarDays className="size-3.5" />
                              <span>Jun 22</span>
                            </div>
                            <div className="-space-x-2 flex">
                              <div className="size-6 rounded-full bg-amber-200 border-white border-2 border-solid" />
                            </div>
                          </div>
                          <div className="flex mt-3 flex-wrap gap-2">
                            <Badge
                              variant="outline"
                              className="rounded-full bg-emerald-50 text-emerald-700 border-black/1 border-0 border-solid"
                            >
                              Admin
                            </Badge>
                            <Badge
                              variant="outline"
                              className="rounded-full bg-slate-100 text-slate-700 border-black/1 border-0 border-solid"
                            >
                              Security
                            </Badge>
                          </div>
                          <div className="rounded-full bg-neutral-100 mt-4 h-1.5">
                            <div className="w-[64%] rounded-full bg-emerald-500 h-1.5" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="p-0 gap-2">
                      <Button
                        variant="ghost"
                        className="rounded-xl text-neutral-500 justify-start w-full h-9"
                      >
                        <Plus className="size-4 mr-2" />
                        Add task
                      </Button>
                    </CardFooter>
                  </Card>
                  <Card className="min-w-[280px] shadow-sm rounded-2xl bg-white border-neutral-200 border-0 border-solid p-4 flex-1 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <h2 className="font-semibold text-sm leading-5">
                            In Progress
                          </h2>
                          <Badge className="rounded-full bg-neutral-900 text-neutral-50">
                            4
                          </Badge>
                        </div>
                        <MoreHorizontal className="size-4 text-neutral-500" />
                      </div>
                    </CardHeader>
                    <CardContent className="p-0 gap-3">
                      <div className="space-y-3">
                        <div className="border-l-red-500 shadow-sm transition-shadow rounded-2xl bg-white border-black/1 border-t-0 border-r-0 border-b-0 border-l-4 border-solid p-4">
                          <div className="flex justify-between items-start gap-3">
                            <div className="min-w-0">
                              <h3 className="font-semibold text-sm leading-5">
                                Build drag and drop sorting
                              </h3>
                              <p className="line-clamp-2 text-neutral-500 text-sm leading-5 mt-1">
                                Enable intuitive card reordering with smooth
                                motion and clear drop targets across all
                                columns.
                              </p>
                            </div>
                            <Badge className="rounded-full bg-red-50 text-red-700">
                              High
                            </Badge>
                          </div>
                          <div className="text-neutral-500 text-xs leading-4 flex mt-3 items-center gap-3">
                            <div className="flex items-center gap-1">
                              <CalendarDays className="size-3.5" />
                              <span>Jun 21</span>
                            </div>
                            <div className="-space-x-2 flex">
                              <div className="size-6 rounded-full bg-neutral-900/20 border-white border-2 border-solid" />
                              <div className="size-6 rounded-full bg-emerald-200 border-white border-2 border-solid" />
                              <div className="size-6 rounded-full bg-sky-200 border-white border-2 border-solid" />
                            </div>
                          </div>
                          <div className="flex mt-3 flex-wrap gap-2">
                            <Badge
                              variant="outline"
                              className="rounded-full bg-indigo-50 text-indigo-700 border-black/1 border-0 border-solid"
                            >
                              Frontend
                            </Badge>
                            <Badge
                              variant="outline"
                              className="rounded-full bg-slate-100 text-slate-700 border-black/1 border-0 border-solid"
                            >
                              Motion
                            </Badge>
                          </div>
                          <div className="rounded-full bg-neutral-100 mt-4 h-1.5">
                            <div className="w-[56%] rounded-full bg-red-500 h-1.5" />
                          </div>
                        </div>
                        <div className="border-l-amber-500 shadow-sm transition-shadow rounded-2xl bg-white border-black/1 border-t-0 border-r-0 border-b-0 border-l-4 border-solid p-4">
                          <div className="flex justify-between items-start gap-3">
                            <div className="min-w-0">
                              <h3 className="font-semibold text-sm leading-5">
                                Connect analytics events
                              </h3>
                              <p className="line-clamp-2 text-neutral-500 text-sm leading-5 mt-1">
                                Instrument key interactions to measure adoption,
                                retention, and feature usage across the board.
                              </p>
                            </div>
                            <Badge className="rounded-full bg-amber-50 text-amber-700">
                              Medium
                            </Badge>
                          </div>
                          <div className="text-neutral-500 text-xs leading-4 flex mt-3 items-center gap-3">
                            <div className="flex items-center gap-1">
                              <CalendarDays className="size-3.5" />
                              <span>Jun 24</span>
                            </div>
                            <div className="-space-x-2 flex">
                              <div className="size-6 rounded-full bg-amber-200 border-white border-2 border-solid" />
                              <div className="size-6 rounded-full bg-neutral-900/20 border-white border-2 border-solid" />
                            </div>
                          </div>
                          <div className="flex mt-3 flex-wrap gap-2">
                            <Badge
                              variant="outline"
                              className="rounded-full bg-amber-50 text-amber-700 border-black/1 border-0 border-solid"
                            >
                              Analytics
                            </Badge>
                            <Badge
                              variant="outline"
                              className="rounded-full bg-slate-100 text-slate-700 border-black/1 border-0 border-solid"
                            >
                              Events
                            </Badge>
                          </div>
                          <div className="rounded-full bg-neutral-100 mt-4 h-1.5">
                            <div className="w-[38%] rounded-full bg-amber-500 h-1.5" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="p-0 gap-2">
                      <Button
                        variant="ghost"
                        className="rounded-xl text-neutral-500 justify-start w-full h-9"
                      >
                        <Plus className="size-4 mr-2" />
                        Add task
                      </Button>
                    </CardFooter>
                  </Card>
                  <Card className="min-w-[280px] shadow-sm rounded-2xl bg-white border-neutral-200 border-0 border-solid p-4 flex-1 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <h2 className="font-semibold text-sm leading-5">
                            Review
                          </h2>
                          <Badge
                            variant="secondary"
                            className="rounded-full text-xs leading-4 px-2 py-0"
                          >
                            3
                          </Badge>
                        </div>
                        <MoreHorizontal className="size-4 text-neutral-500" />
                      </div>
                    </CardHeader>
                    <CardContent className="p-0 gap-3">
                      <div className="space-y-3">
                        <div className="border-l-amber-500 shadow-sm transition-shadow rounded-2xl bg-white border-black/1 border-t-0 border-r-0 border-b-0 border-l-4 border-solid p-4">
                          <div className="flex justify-between items-start gap-3">
                            <div className="min-w-0">
                              <h3 className="font-semibold text-sm leading-5">
                                QA checklist for mobile
                              </h3>
                              <p className="line-clamp-2 text-neutral-500 text-sm leading-5 mt-1">
                                Validate responsive layouts, touch targets, and
                                edge cases before the release candidate is
                                approved.
                              </p>
                            </div>
                            <Badge className="rounded-full bg-amber-50 text-amber-700">
                              Medium
                            </Badge>
                          </div>
                          <div className="text-neutral-500 text-xs leading-4 flex mt-3 items-center gap-3">
                            <div className="flex items-center gap-1">
                              <CalendarDays className="size-3.5" />
                              <span>Jun 23</span>
                            </div>
                            <div className="-space-x-2 flex">
                              <div className="size-6 rounded-full bg-sky-200 border-white border-2 border-solid" />
                              <div className="size-6 rounded-full bg-emerald-200 border-white border-2 border-solid" />
                            </div>
                          </div>
                          <div className="flex mt-3 flex-wrap gap-2">
                            <Badge
                              variant="outline"
                              className="rounded-full bg-amber-50 text-amber-700 border-black/1 border-0 border-solid"
                            >
                              QA
                            </Badge>
                            <Badge
                              variant="outline"
                              className="rounded-full bg-slate-100 text-slate-700 border-black/1 border-0 border-solid"
                            >
                              Mobile
                            </Badge>
                          </div>
                          <div className="rounded-full bg-neutral-100 mt-4 h-1.5">
                            <div className="w-[72%] rounded-full bg-amber-500 h-1.5" />
                          </div>
                        </div>
                        <div className="border-l-red-500 shadow-sm transition-shadow rounded-2xl bg-white border-black/1 border-t-0 border-r-0 border-b-0 border-l-4 border-solid p-4">
                          <div className="flex justify-between items-start gap-3">
                            <div className="min-w-0">
                              <h3 className="font-semibold text-sm leading-5">
                                Resolve API error states
                              </h3>
                              <p className="line-clamp-2 text-neutral-500 text-sm leading-5 mt-1">
                                Polish empty states and retry flows so failures
                                feel clear, actionable, and consistent.
                              </p>
                            </div>
                            <Badge className="rounded-full bg-red-50 text-red-700">
                              High
                            </Badge>
                          </div>
                          <div className="text-neutral-500 text-xs leading-4 flex mt-3 items-center gap-3">
                            <div className="flex items-center gap-1">
                              <CalendarDays className="size-3.5" />
                              <span>Jun 25</span>
                            </div>
                            <div className="-space-x-2 flex">
                              <div className="size-6 rounded-full bg-neutral-900/20 border-white border-2 border-solid" />
                            </div>
                          </div>
                          <div className="flex mt-3 flex-wrap gap-2">
                            <Badge
                              variant="outline"
                              className="rounded-full bg-red-50 text-red-700 border-black/1 border-0 border-solid"
                            >
                              Backend
                            </Badge>
                            <Badge
                              variant="outline"
                              className="rounded-full bg-slate-100 text-slate-700 border-black/1 border-0 border-solid"
                            >
                              API
                            </Badge>
                          </div>
                          <div className="rounded-full bg-neutral-100 mt-4 h-1.5">
                            <div className="w-[48%] rounded-full bg-red-500 h-1.5" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="p-0 gap-2">
                      <Button
                        variant="ghost"
                        className="rounded-xl text-neutral-500 justify-start w-full h-9"
                      >
                        <Plus className="size-4 mr-2" />
                        Add task
                      </Button>
                    </CardFooter>
                  </Card>
                  <Card className="min-w-[280px] shadow-sm rounded-2xl bg-white border-neutral-200 border-0 border-solid p-4 flex-1 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <h2 className="font-semibold text-sm leading-5">
                            Done
                          </h2>
                          <Badge
                            variant="secondary"
                            className="rounded-full text-xs leading-4 px-2 py-0"
                          >
                            12
                          </Badge>
                        </div>
                        <MoreHorizontal className="size-4 text-neutral-500" />
                      </div>
                    </CardHeader>
                    <CardContent className="p-0 gap-3">
                      <div className="space-y-3">
                        <div className="border-l-emerald-500 shadow-sm transition-shadow rounded-2xl bg-white border-black/1 border-t-0 border-r-0 border-b-0 border-l-4 border-solid p-4">
                          <div className="flex justify-between items-start gap-3">
                            <div className="min-w-0">
                              <h3 className="font-semibold text-sm leading-5">
                                Ship notification center
                              </h3>
                              <p className="line-clamp-2 text-neutral-500 text-sm leading-5 mt-1">
                                Finalize the notification inbox with read
                                states, grouping, and polished interactions for
                                launch.
                              </p>
                            </div>
                            <Badge className="rounded-full bg-emerald-50 text-emerald-700">
                              Low
                            </Badge>
                          </div>
                          <div className="text-neutral-500 text-xs leading-4 flex mt-3 items-center gap-3">
                            <div className="flex items-center gap-1">
                              <CalendarDays className="size-3.5" />
                              <span>Jun 17</span>
                            </div>
                            <div className="-space-x-2 flex">
                              <div className="size-6 rounded-full bg-emerald-200 border-white border-2 border-solid" />
                              <div className="size-6 rounded-full bg-sky-200 border-white border-2 border-solid" />
                            </div>
                          </div>
                          <div className="flex mt-3 flex-wrap gap-2">
                            <Badge
                              variant="outline"
                              className="rounded-full bg-emerald-50 text-emerald-700 border-black/1 border-0 border-solid"
                            >
                              Release
                            </Badge>
                            <Badge
                              variant="outline"
                              className="rounded-full bg-slate-100 text-slate-700 border-black/1 border-0 border-solid"
                            >
                              UI
                            </Badge>
                          </div>
                          <div className="rounded-full bg-neutral-100 mt-4 h-1.5">
                            <div className="w-[100%] rounded-full bg-emerald-500 h-1.5" />
                          </div>
                        </div>
                        <div className="border-l-emerald-500 shadow-sm transition-shadow rounded-2xl bg-white border-black/1 border-t-0 border-r-0 border-b-0 border-l-4 border-solid p-4">
                          <div className="flex justify-between items-start gap-3">
                            <div className="min-w-0">
                              <h3 className="font-semibold text-sm leading-5">
                                Archive completed sprint
                              </h3>
                              <p className="line-clamp-2 text-neutral-500 text-sm leading-5 mt-1">
                                Wrap up the sprint, archive finished cards, and
                                prepare the next planning cycle for the team.
                              </p>
                            </div>
                            <Badge className="rounded-full bg-emerald-50 text-emerald-700">
                              Low
                            </Badge>
                          </div>
                          <div className="text-neutral-500 text-xs leading-4 flex mt-3 items-center gap-3">
                            <div className="flex items-center gap-1">
                              <CalendarDays className="size-3.5" />
                              <span>Jun 16</span>
                            </div>
                            <div className="-space-x-2 flex">
                              <div className="size-6 rounded-full bg-neutral-900/20 border-white border-2 border-solid" />
                            </div>
                          </div>
                          <div className="flex mt-3 flex-wrap gap-2">
                            <Badge
                              variant="outline"
                              className="rounded-full bg-emerald-50 text-emerald-700 border-black/1 border-0 border-solid"
                            >
                              Ops
                            </Badge>
                            <Badge
                              variant="outline"
                              className="rounded-full bg-slate-100 text-slate-700 border-black/1 border-0 border-solid"
                            >
                              Planning
                            </Badge>
                          </div>
                          <div className="rounded-full bg-neutral-100 mt-4 h-1.5">
                            <div className="w-[100%] rounded-full bg-emerald-500 h-1.5" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="p-0 gap-2">
                      <Button
                        variant="ghost"
                        className="rounded-xl text-neutral-500 justify-start w-full h-9"
                      >
                        <Plus className="size-4 mr-2" />
                        Add task
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              </div>
            </main>
    );
}
