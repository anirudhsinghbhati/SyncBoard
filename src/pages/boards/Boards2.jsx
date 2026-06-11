import { useEffect } from "react";
import {
  BarChart3,
  Bell,
  Calendar,
  CheckSquare,
  GanttChartSquare,
  Grid3X3,
  LayoutDashboard,
  LogOut,
  Plus,
  Search,
  Settings,
  SunMedium,
  Users,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Select, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
      <main className="bg-white p-6 flex-1">
              <div className="flex flex-col gap-6">
                <section className="shadow-sm rounded-3xl bg-white border-neutral-200 border-1 border-solid p-6">
                  <div className="flex justify-between items-start gap-6">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-2xl bg-neutral-900/10 text-neutral-900 flex justify-center items-center">
                        <GanttChartSquare className="size-6" />
                      </div>
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                          <h1 className="font-semibold text-2xl leading-8 tracking-tight">
                            Project Timeline
                          </h1>
                          <Select>
                            <SelectTrigger className="rounded-xl w-55 h-9">
                              <SelectValue placeholder="Onboarding Redesign" />
                            </SelectTrigger>
                          </Select>
                        </div>
                        <p className="max-w-2xl text-neutral-500 text-sm leading-5">
                          Track milestones, dependencies, and delivery windows
                          across the project lifecycle.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap justify-end items-center gap-3">
                      <div className="rounded-xl bg-neutral-100 border-neutral-200 border-1 border-solid flex p-1 items-center">
                        <Button
                          variant="ghost"
                          className="rounded-lg bg-neutral-900 text-neutral-50 px-4 h-9"
                        >
                          Gantt
                        </Button>
                        <Button
                          variant="ghost"
                          className="rounded-lg text-neutral-500 px-4 h-9"
                        >
                          List
                        </Button>
                        <Button
                          variant="ghost"
                          className="rounded-lg text-neutral-500 px-4 h-9"
                        >
                          Calendar
                        </Button>
                      </div>
                      <div className="rounded-xl bg-neutral-100 border-neutral-200 border-1 border-solid flex p-1 items-center">
                        <Button
                          variant="ghost"
                          className="rounded-lg bg-white text-neutral-950 px-4 h-9"
                        >
                          Week
                        </Button>
                        <Button
                          variant="ghost"
                          className="rounded-lg text-neutral-500 px-4 h-9"
                        >
                          Month
                        </Button>
                        <Button
                          variant="ghost"
                          className="rounded-lg text-neutral-500 px-4 h-9"
                        >
                          Quarter
                        </Button>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-neutral-100 text-neutral-500 text-sm leading-5 border-neutral-200 border-1 border-solid flex px-3 py-2 items-center gap-2">
                          <Search className="size-4" />
                          Critical Path
                        </div>
                        <Switch />
                      </div>
                      <Button className="rounded-xl bg-neutral-900 text-neutral-50 px-5 h-11">
                        <Plus className="size-4" />
                        Add Milestone
                      </Button>
                    </div>
                  </div>
                </section>
                <section className="shadow-sm rounded-3xl bg-white border-neutral-200 border-1 border-solid p-6">
                  <div className="border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid flex pb-4 justify-between items-center gap-4">
                    <div>
                      <h2 className="font-semibold text-lg leading-7">
                        Gantt Chart
                      </h2>
                      <p className="text-neutral-500 text-sm leading-5">
                        July 2025 · W1–W5
                      </p>
                    </div>
                    <div className="text-neutral-500 text-sm leading-5 flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <span className="size-2 bg-success rounded-full" />
                        Done
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-neutral-900" />
                        Active
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="size-2 bg-warning rounded-full" />
                        Sprint
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-slate-300" />
                        Planned
                      </div>
                    </div>
                  </div>
                  <div className="rounded-2xl border-neutral-200 border-1 border-solid mt-4 overflow-hidden">
                    <div className="grid grid-cols-[220px_1fr] bg-neutral-100/60">
                      <div className="font-medium uppercase text-neutral-500 text-xs leading-4 tracking-wide border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid p-4">{`Tasks & Milestones`}</div>
                      <div className="grid grid-cols-5 font-medium uppercase text-neutral-500 text-xs leading-4 tracking-wide">
                        <div className="text-center border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid p-4">
                          W1
                        </div>
                        <div className="text-center border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid p-4">
                          W2
                        </div>
                        <div className="text-center border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid p-4">
                          W3
                        </div>
                        <div className="text-center border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid p-4">
                          W4
                        </div>
                        <div className="text-center p-4">W5</div>
                      </div>
                    </div>
                    <div className="relative">
                      <div className="bg-[#e7000b] absolute left-55 top-0 w-px h-full" />
                      <div className="grid grid-cols-[220px_1fr] border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid">
                        <div className="border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid p-4">
                          <div className="font-semibold text-sm leading-5 flex items-center gap-2">
                            <span className="size-2 bg-success rounded-full" />
                            {`Discovery & Research`}
                          </div>
                          <div className="text-neutral-500 text-xs leading-4 mt-2">
                            Owner: Alex Morgan
                          </div>
                        </div>
                        <div className="relative p-4 h-18">
                          <div className="left-[10%] top-1/2 w-[28%] -translate-y-1/2 bg-success shadow-sm rounded-full absolute h-3">
                            <div className="w-[85%] rounded-full bg-white/35 h-full" />
                          </div>
                          <div className="left-[36%] top-1/2 size-3 -translate-y-1/2 rotate-45 shadow-sm rounded-xs bg-neutral-100 absolute" />
                          <div className="left-[62%] top-1/2 w-[18%] -translate-y-1/2 bg-neutral-200 absolute h-px" />
                        </div>
                      </div>
                      <div className="grid grid-cols-[220px_1fr] border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid">
                        <div className="border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid p-4">
                          <div className="font-semibold text-sm leading-5 flex items-center gap-2">
                            <span className="size-2 rounded-full bg-neutral-900" />
                            {`Wireframes & Prototypes`}
                          </div>
                          <div className="text-neutral-500 text-xs leading-4 mt-2">
                            Owner: Sara Lee
                          </div>
                        </div>
                        <div className="relative p-4 h-18">
                          <div className="left-[28%] top-1/2 w-[30%] -translate-y-1/2 shadow-sm rounded-full bg-neutral-900 absolute h-3">
                            <div className="w-[70%] rounded-full bg-white/35 h-full" />
                          </div>
                          <div className="left-[56%] top-1/2 size-3 -translate-y-1/2 rotate-45 shadow-sm rounded-xs bg-neutral-100 absolute" />
                          <div className="left-[72%] top-1/2 w-[12%] -translate-y-1/2 bg-neutral-200 absolute h-px" />
                        </div>
                      </div>
                      <div className="grid grid-cols-[220px_1fr] border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid">
                        <div className="border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid p-4">
                          <div className="font-semibold text-sm leading-5 flex items-center gap-2">
                            <span className="size-2 bg-warning rounded-full" />
                            Development Sprint 1
                          </div>
                          <div className="text-neutral-500 text-xs leading-4 mt-2">
                            Owner: James Kim
                          </div>
                        </div>
                        <div className="relative p-4 h-18">
                          <div className="left-[48%] top-1/2 w-[24%] -translate-y-1/2 bg-warning shadow-sm rounded-full absolute h-3">
                            <div className="w-[55%] rounded-full bg-white/35 h-full" />
                          </div>
                          <div className="left-[68%] top-1/2 size-3 -translate-y-1/2 rotate-45 shadow-sm rounded-xs bg-neutral-100 absolute" />
                          <div className="left-[82%] top-1/2 w-[8%] -translate-y-1/2 bg-neutral-200 absolute h-px" />
                        </div>
                      </div>
                      <div className="grid grid-cols-[220px_1fr] border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid">
                        <div className="border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid p-4">
                          <div className="font-semibold text-sm leading-5 flex items-center gap-2">
                            <span className="size-2 rounded-full bg-slate-400" />
                            {`QA & Launch`}
                          </div>
                          <div className="text-neutral-500 text-xs leading-4 mt-2">
                            Owner: Rita Patel
                          </div>
                        </div>
                        <div className="relative p-4 h-18">
                          <div className="left-[72%] top-1/2 w-[20%] -translate-y-1/2 shadow-sm rounded-full bg-slate-300 absolute h-3">
                            <div className="w-[20%] rounded-full bg-white/35 h-full" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
                <section className="grid grid-cols-2 gap-6">
                  <Card className="shadow-sm rounded-3xl p-6 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <div className="flex justify-between items-center">
                        <div>
                          <CardTitle className="text-lg leading-7">
                            Milestones
                          </CardTitle>
                          <CardDescription>
                            Project milestone tracking
                          </CardDescription>
                        </div>
                        <Button
                          variant="ghost"
                          className="rounded-xl text-neutral-500 px-3 h-9"
                        >
                          View All
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0 gap-4">
                      <div className="flex flex-col gap-4">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <span className="size-2 bg-success rounded-full" />
                            <span className="font-medium">{`Discovery & Research`}</span>
                          </div>
                          <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                            <span>Jun 15</span>
                            <Badge className="bg-success/15 text-success rounded-full">
                              Done
                            </Badge>
                          </div>
                        </div>
                        <div className="rounded-full bg-neutral-100 h-2">
                          <div className="w-[100%] bg-success rounded-full h-2" />
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-neutral-900" />
                            <span className="font-medium">{`Wireframes & Prototypes`}</span>
                          </div>
                          <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                            <span>Jul 5</span>
                            <Badge className="rounded-full bg-neutral-900/15 text-neutral-900">
                              In Progress
                            </Badge>
                          </div>
                        </div>
                        <div className="rounded-full bg-neutral-100 h-2">
                          <div className="w-[72%] rounded-full bg-neutral-900 h-2" />
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <span className="size-2 bg-warning rounded-full" />
                            <span className="font-medium">
                              Development Sprint 1
                            </span>
                          </div>
                          <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                            <span>Jul 20</span>
                            <Badge className="bg-warning/15 text-warning rounded-full">
                              Upcoming
                            </Badge>
                          </div>
                        </div>
                        <div className="rounded-full bg-neutral-100 h-2">
                          <div className="w-[38%] bg-warning rounded-full h-2" />
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-slate-400" />
                            <span className="font-medium">{`QA & Launch`}</span>
                          </div>
                          <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                            <span>Jul 31</span>
                            <Badge className="rounded-full bg-neutral-100 text-neutral-500">
                              Planned
                            </Badge>
                          </div>
                        </div>
                        <div className="rounded-full bg-neutral-100 h-2">
                          <div className="w-[12%] rounded-full bg-slate-400 h-2" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm rounded-3xl p-6 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <div className="flex justify-between items-center">
                        <div>
                          <CardTitle className="text-lg leading-7">{`Deadlines & Risks`}</CardTitle>
                          <CardDescription>
                            Upcoming delivery risks
                          </CardDescription>
                        </div>
                        <Badge className="rounded-full bg-[#e7000b]/15 text-[#e7000b]">
                          3 urgent
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0 gap-4">
                      <div className="flex flex-col gap-4">
                        <div className="rounded-2xl bg-neutral-100/40 border-neutral-200 border-1 border-solid flex p-4 justify-between items-start gap-4">
                          <div className="flex items-start gap-3">
                            <div className="size-2 rounded-full bg-[#e7000b] mt-1" />
                            <div>
                              <div className="font-medium">
                                Prototype review deadline
                              </div>
                              <div className="text-neutral-500 text-sm leading-5">{`Due Jul 5 · Wireframes & Prototypes`}</div>
                            </div>
                          </div>
                          <Avatar className="size-9">
                            <AvatarFallback className="bg-neutral-900/10 text-neutral-900">
                              SL
                            </AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="rounded-2xl bg-neutral-100/40 border-neutral-200 border-1 border-solid flex p-4 justify-between items-start gap-4">
                          <div className="flex items-start gap-3">
                            <div className="size-2 bg-warning rounded-full mt-1" />
                            <div>
                              <div className="font-medium">
                                Sprint 1 handoff
                              </div>
                              <div className="text-neutral-500 text-sm leading-5">
                                Due Jul 20 · Development Sprint 1
                              </div>
                            </div>
                          </div>
                          <Avatar className="size-9">
                            <AvatarFallback className="bg-warning/10 text-warning">
                              JK
                            </AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="rounded-2xl bg-neutral-100/40 border-neutral-200 border-1 border-solid flex p-4 justify-between items-start gap-4">
                          <div className="flex items-start gap-3">
                            <div className="size-2 rounded-full bg-[#e7000b] mt-1" />
                            <div>
                              <div className="font-medium">
                                Launch readiness check
                              </div>
                              <div className="text-neutral-500 text-sm leading-5">{`Due Jul 31 · QA & Launch`}</div>
                            </div>
                          </div>
                          <Avatar className="size-9">
                            <AvatarFallback className="bg-neutral-100/20 text-neutral-900">
                              RP
                            </AvatarFallback>
                          </Avatar>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </section>
              </div>
            </main>
    );
}
