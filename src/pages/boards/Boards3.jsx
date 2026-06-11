import { useEffect } from "react";
import {
  Activity,
  BarChart3,
  Bell,
  Calendar,
  CheckCircle2,
  CheckSquare,
  Download,
  Filter,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  MoveRight,
  Plus,
  Search,
  Settings,
  SunMedium,
  UserPlus,
  Users,
} from "lucide-react";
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
      <main className="bg-white p-6 flex-1">
              <div className="flex flex-col gap-6">
                <section className="flex justify-between items-end gap-4">
                  <div className="flex flex-col gap-2">
                    <h1 className="font-semibold text-3xl leading-9 tracking-tight">
                      Activity Feed
                    </h1>
                    <p className="text-neutral-500 text-sm leading-5">
                      All workspace activity in real time
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button variant="outline" className="rounded-xl px-4 h-10">
                      <Filter className="size-4" />
                      <span>Filter</span>
                    </Button>
                    <Button variant="outline" className="rounded-xl px-4 h-10">
                      <Download className="size-4" />
                      <span>Export</span>
                    </Button>
                  </div>
                </section>
                <div className="flex items-center gap-2">
                  <Button className="rounded-full bg-neutral-900 text-neutral-50 px-4 h-10">
                    All Activity
                    <span className="rounded-full bg-neutral-50/15 text-xs leading-4 ml-1 px-2 py-0.5">
                      128
                    </span>
                  </Button>
                  <Button
                    variant="ghost"
                    className="rounded-full text-neutral-500 px-4 h-10"
                  >
                    Tasks
                    <span className="rounded-full bg-neutral-100 text-xs leading-4 ml-1 px-2 py-0.5">
                      64
                    </span>
                  </Button>
                  <Button
                    variant="ghost"
                    className="rounded-full text-neutral-500 px-4 h-10"
                  >
                    Comments
                    <span className="rounded-full bg-neutral-100 text-xs leading-4 ml-1 px-2 py-0.5">
                      31
                    </span>
                  </Button>
                  <Button
                    variant="ghost"
                    className="rounded-full text-neutral-500 px-4 h-10"
                  >
                    Members
                    <span className="rounded-full bg-neutral-100 text-xs leading-4 ml-1 px-2 py-0.5">
                      18
                    </span>
                  </Button>
                  <Button
                    variant="ghost"
                    className="rounded-full text-neutral-500 px-4 h-10"
                  >
                    Files
                    <span className="rounded-full bg-neutral-100 text-xs leading-4 ml-1 px-2 py-0.5">
                      9
                    </span>
                  </Button>
                  <Button
                    variant="ghost"
                    className="rounded-full text-neutral-500 px-4 h-10"
                  >
                    System
                    <span className="rounded-full bg-neutral-100 text-xs leading-4 ml-1 px-2 py-0.5">
                      6
                    </span>
                  </Button>
                </div>
                <div className="grid grid-cols-[minmax(0,1fr)_260px] gap-6">
                  <Card className="shadow-sm rounded-2xl p-6 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <div className="flex justify-between items-center">
                        <div className="flex flex-col gap-1">
                          <h2 className="font-semibold text-lg leading-7">
                            Today
                          </h2>
                          <p className="text-neutral-500 text-sm leading-5">
                            Latest workspace updates
                          </p>
                        </div>
                        <span className="text-neutral-500 text-sm leading-5">
                          8 events
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0 gap-3">
                      <div className="flex flex-col gap-3">
                        <div className="rounded-xl bg-white border-neutral-200 border-1 border-solid p-4">
                          <div className="flex items-start gap-3">
                            <div className="size-9 rounded-full bg-neutral-900/10 text-neutral-900 flex justify-center items-center">
                              <MoveRight className="size-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-sm leading-5 flex flex-wrap items-center gap-2">
                                <span className="font-semibold text-slate-800">
                                  Alex Morgan
                                </span>
                                <span className="text-neutral-500">
                                  moved task
                                </span>
                                <a className="font-medium text-neutral-900">
                                  Redesign Onboarding
                                </a>
                                <span className="text-neutral-500">
                                  to In Progress
                                </span>
                              </div>
                              <div className="text-neutral-500 text-xs leading-4 mt-1">
                                2 min ago
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="rounded-xl bg-white border-neutral-200 border-1 border-solid p-4">
                          <div className="flex items-start gap-3">
                            <div className="size-9 rounded-full bg-emerald-500/10 text-emerald-600 flex justify-center items-center">
                              <CheckCircle2 className="size-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-sm leading-5 flex flex-wrap items-center gap-2">
                                <span className="font-semibold text-slate-800">
                                  Sara Lee
                                </span>
                                <span className="text-neutral-500">
                                  completed
                                </span>
                                <a className="font-medium text-neutral-900">
                                  Wireframe Review
                                </a>
                                <span className="text-neutral-500">
                                  and marked it done
                                </span>
                              </div>
                              <div className="text-neutral-500 text-xs leading-4 mt-1">
                                14 min ago
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="rounded-xl bg-white border-neutral-200 border-1 border-solid p-4">
                          <div className="flex items-start gap-3">
                            <div className="size-9 rounded-full bg-amber-500/10 text-amber-600 flex justify-center items-center">
                              <MessageSquare className="size-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-sm leading-5 flex flex-wrap items-center gap-2">
                                <span className="font-semibold text-slate-800">
                                  James Kim
                                </span>
                                <span className="text-neutral-500">
                                  commented on
                                </span>
                                <a className="font-medium text-neutral-900">
                                  Sprint Planning
                                </a>
                                <span className="text-neutral-500">
                                  with a new estimate
                                </span>
                              </div>
                              <div className="text-neutral-500 text-xs leading-4 mt-1">
                                27 min ago
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="rounded-xl bg-white border-neutral-200 border-1 border-solid p-4">
                          <div className="flex items-start gap-3">
                            <div className="size-9 rounded-full bg-violet-500/10 text-violet-600 flex justify-center items-center">
                              <UserPlus className="size-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-sm leading-5 flex flex-wrap items-center gap-2">
                                <span className="font-semibold text-slate-800">
                                  Rita Patel
                                </span>
                                <span className="text-neutral-500">
                                  invited
                                </span>
                                <a className="font-medium text-neutral-900">
                                  Sara Lee
                                </a>
                                <span className="text-neutral-500">
                                  to the workspace
                                </span>
                              </div>
                              <div className="text-neutral-500 text-xs leading-4 mt-1">
                                41 min ago
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="p-0 gap-2">
                      <div className="rounded-xl bg-neutral-100/40 text-neutral-500 text-sm leading-5 flex px-4 py-3 justify-between items-center w-full">
                        <span>Yesterday</span>
                        <span>4 events</span>
                      </div>
                    </CardFooter>
                  </Card>
                  <div className="flex flex-col gap-6">
                    <Card className="shadow-sm rounded-2xl p-6 gap-4">
                      <CardHeader className="p-0 gap-2">
                        <div className="flex justify-between items-center">
                          <div className="flex flex-col gap-1">
                            <h3 className="font-semibold text-base leading-6">
                              Live Activity
                            </h3>
                            <p className="text-neutral-500 text-sm leading-5">
                              Auto-refreshing feed
                            </p>
                          </div>
                          <div className="text-emerald-600 text-sm leading-5 flex items-center gap-2">
                            <span className="size-2 animate-pulse rounded-full bg-emerald-500" />
                            <span>Live</span>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="p-0 gap-3">
                        <div className="flex flex-col gap-3">
                          <div className="rounded-xl bg-white border-neutral-200 border-1 border-solid p-3">
                            <div className="flex items-start gap-3">
                              <div className="size-8 rounded-full bg-neutral-900/10 text-neutral-900 flex justify-center items-center">
                                <Activity className="size-4" />
                              </div>
                              <div className="flex-1">
                                <div className="text-sm leading-5">
                                  <span className="font-semibold">
                                    Alex Morgan
                                  </span>
                                  updated
                                  <span className="font-medium text-neutral-900">
                                    Project Timeline
                                  </span>
                                </div>
                                <div className="text-neutral-500 text-xs leading-4">
                                  Just now
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="rounded-xl bg-white border-neutral-200 border-1 border-solid p-3">
                            <div className="flex items-start gap-3">
                              <div className="size-8 rounded-full bg-emerald-500/10 text-emerald-600 flex justify-center items-center">
                                <CheckCircle2 className="size-4" />
                              </div>
                              <div className="flex-1">
                                <div className="text-sm leading-5">
                                  <span className="font-semibold">
                                    Sara Lee
                                  </span>
                                  completed
                                  <span className="font-medium text-neutral-900">
                                    QA Checklist
                                  </span>
                                </div>
                                <div className="text-neutral-500 text-xs leading-4">
                                  3 min ago
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="rounded-xl bg-white border-neutral-200 border-1 border-solid p-3">
                            <div className="flex items-start gap-3">
                              <div className="size-8 rounded-full bg-amber-500/10 text-amber-600 flex justify-center items-center">
                                <MessageSquare className="size-4" />
                              </div>
                              <div className="flex-1">
                                <div className="text-sm leading-5">
                                  <span className="font-semibold">
                                    Rita Patel
                                  </span>
                                  commented on
                                  <span className="font-medium text-neutral-900">
                                    Design Review
                                  </span>
                                </div>
                                <div className="text-neutral-500 text-xs leading-4">
                                  7 min ago
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="rounded-xl bg-white border-neutral-200 border-1 border-solid p-3">
                            <div className="flex items-start gap-3">
                              <div className="size-8 rounded-full bg-violet-500/10 text-violet-600 flex justify-center items-center">
                                <UserPlus className="size-4" />
                              </div>
                              <div className="flex-1">
                                <div className="text-sm leading-5">
                                  <span className="font-semibold">
                                    Tom Nguyen
                                  </span>
                                  joined
                                  <span className="font-medium text-neutral-900">
                                    SyncBoard
                                  </span>
                                </div>
                                <div className="text-neutral-500 text-xs leading-4">
                                  12 min ago
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="rounded-xl bg-white border-neutral-200 border-1 border-solid p-3">
                            <div className="flex items-start gap-3">
                              <div className="size-8 rounded-full bg-neutral-900/10 text-neutral-900 flex justify-center items-center">
                                <MoveRight className="size-4" />
                              </div>
                              <div className="flex-1">
                                <div className="text-sm leading-5">
                                  <span className="font-semibold">
                                    James Kim
                                  </span>
                                  moved
                                  <span className="font-medium text-neutral-900">
                                    Sprint Backlog
                                  </span>
                                </div>
                                <div className="text-neutral-500 text-xs leading-4">
                                  18 min ago
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="shadow-sm rounded-2xl p-6 gap-4">
                      <CardHeader className="p-0 gap-2">
                        <div className="flex justify-between items-center">
                          <h3 className="font-semibold text-base leading-6">
                            Top Contributors This Week
                          </h3>
                          <span className="text-neutral-500 text-sm leading-5">
                            4 members
                          </span>
                        </div>
                      </CardHeader>
                      <CardContent className="p-0 gap-3">
                        <div className="flex flex-col gap-4">
                          <div className="flex items-center gap-3">
                            <div className="size-9 font-semibold rounded-full bg-neutral-100 text-xs leading-4 flex justify-center items-center">
                              AM
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex justify-between items-center gap-2">
                                <span className="font-medium text-sm leading-5">
                                  Alex Morgan
                                </span>
                                <span className="font-medium rounded-full bg-neutral-900/10 text-neutral-900 text-xs leading-4 px-2 py-0.5">
                                  24
                                </span>
                              </div>
                              <div className="rounded-full bg-neutral-100 mt-2 h-1.5">
                                <div className="w-[92%] rounded-full bg-neutral-900 h-1.5" />
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="size-9 font-semibold rounded-full bg-neutral-100 text-xs leading-4 flex justify-center items-center">
                              SL
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex justify-between items-center gap-2">
                                <span className="font-medium text-sm leading-5">
                                  Sara Lee
                                </span>
                                <span className="font-medium rounded-full bg-neutral-900/10 text-neutral-900 text-xs leading-4 px-2 py-0.5">
                                  18
                                </span>
                              </div>
                              <div className="rounded-full bg-neutral-100 mt-2 h-1.5">
                                <div className="w-[74%] rounded-full bg-neutral-900 h-1.5" />
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="size-9 font-semibold rounded-full bg-neutral-100 text-xs leading-4 flex justify-center items-center">
                              JK
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex justify-between items-center gap-2">
                                <span className="font-medium text-sm leading-5">
                                  James Kim
                                </span>
                                <span className="font-medium rounded-full bg-neutral-900/10 text-neutral-900 text-xs leading-4 px-2 py-0.5">
                                  15
                                </span>
                              </div>
                              <div className="rounded-full bg-neutral-100 mt-2 h-1.5">
                                <div className="w-[60%] rounded-full bg-neutral-900 h-1.5" />
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="size-9 font-semibold rounded-full bg-neutral-100 text-xs leading-4 flex justify-center items-center">
                              RP
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex justify-between items-center gap-2">
                                <span className="font-medium text-sm leading-5">
                                  Rita Patel
                                </span>
                                <span className="font-medium rounded-full bg-neutral-900/10 text-neutral-900 text-xs leading-4 px-2 py-0.5">
                                  11
                                </span>
                              </div>
                              <div className="rounded-full bg-neutral-100 mt-2 h-1.5">
                                <div className="w-[44%] rounded-full bg-neutral-900 h-1.5" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="shadow-sm rounded-2xl p-6 gap-4">
                      <CardHeader className="p-0 gap-2">
                        <h3 className="font-semibold text-base leading-6">
                          Quick Stats
                        </h3>
                      </CardHeader>
                      <CardContent className="grid grid-cols-3 p-0 gap-3">
                        <div className="rounded-xl bg-neutral-100/40 p-3">
                          <div className="text-neutral-500 text-xs leading-4">
                            Today's Events
                          </div>
                          <div className="font-semibold text-xl leading-7 mt-1">
                            28
                          </div>
                        </div>
                        <div className="rounded-xl bg-neutral-100/40 p-3">
                          <div className="text-neutral-500 text-xs leading-4">
                            Comments
                          </div>
                          <div className="font-semibold text-xl leading-7 mt-1">
                            12
                          </div>
                        </div>
                        <div className="rounded-xl bg-neutral-100/40 p-3">
                          <div className="text-neutral-500 text-xs leading-4">
                            Tasks Updated
                          </div>
                          <div className="font-semibold text-xl leading-7 mt-1">
                            9
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </main>
    );
}
