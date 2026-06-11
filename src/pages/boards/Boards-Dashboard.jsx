import { useEffect } from "react";
import {
  AlertCircle,
  BarChart3,
  Bell,
  Calendar,
  CheckCircle2,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Clock,
  FolderOpen,
  Grid3X3,
  LayoutDashboard,
  ListTodo,
  LogOut,
  Pencil,
  Plus,
  Search,
  Settings,
  Share2,
  Sun,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";
import { Pie, PieChart as RechartsPieChart } from "recharts";
import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
      <main className="bg-[oklch(0.985_0_0)] p-8 flex-1 overflow-auto">
            <div className="flex flex-col gap-6">
              <div className="shadow-sm rounded-2xl bg-white border-neutral-200 border-1 border-solid flex p-6 justify-between items-start">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-[oklch(0.93_0.05_280)] rounded-xl flex justify-center items-center w-10 h-10">
                      <FolderOpen className="size-5 text-[oklch(0.5_0.2_280)]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h1 className="font-bold text-neutral-950 text-xl leading-7">
                          Onboarding Redesign
                        </h1>
                        <span className="bg-[oklch(0.93_0.05_280)] text-[oklch(0.45_0.2_280)] font-medium rounded-full text-xs leading-4 px-2 py-0.5">
                          In Progress
                        </span>
                      </div>
                      <p className="text-neutral-500 text-sm leading-5 mt-0.5">
                        Redesign the user onboarding experience to improve
                        activation rates and reduce time-to-value for new users.
                      </p>
                    </div>
                  </div>
                  <div className="flex mt-1 items-center gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-neutral-500 text-xs leading-4">
                        Owner
                      </span>
                      <div className="flex items-center gap-1.5">
                        <div className="font-semibold rounded-full bg-neutral-900/20 text-neutral-900 text-xs leading-4 flex justify-center items-center w-6 h-6">
                          AM
                        </div>
                        <span className="font-medium text-xs leading-4">
                          Alex Morgan
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="size-3.5 text-neutral-500" />
                      <span className="text-neutral-500 text-xs leading-4">
                        Due Jul 31, 2025
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="size-3.5 text-neutral-500" />
                      <span className="text-neutral-500 text-xs leading-4">
                        6 Members
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="rounded-lg text-sm leading-5 border-neutral-200 border-1 border-solid flex px-4 py-2 items-center gap-2">
                    <Share2 className="size-4" />
                    <span>Share</span>
                  </button>
                  <button className="font-medium rounded-lg bg-neutral-900 text-neutral-50 text-sm leading-5 flex px-4 py-2 items-center gap-2">
                    <Pencil className="size-4" />
                    <span>Edit Project</span>
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-4">
                <Card className="p-5 gap-3">
                  <CardContent className="p-0 gap-0">
                    <div className="flex mb-3 justify-between items-center">
                      <div className="bg-[oklch(0.93_0.05_280)] rounded-lg flex justify-center items-center w-9 h-9">
                        <ListTodo className="size-4 text-[oklch(0.45_0.2_280)]" />
                      </div>
                      <span className="text-[oklch(0.45_0.2_280)] font-medium text-xs leading-4 flex items-center gap-1">
                        <TrendingUp className="size-3" />
                        +12%
                      </span>
                    </div>
                    <p className="font-bold text-neutral-950 text-2xl leading-8">
                      48
                    </p>
                    <p className="text-neutral-500 text-xs leading-4 mt-0.5">
                      Total Tasks
                    </p>
                  </CardContent>
                </Card>
                <Card className="p-5 gap-3">
                  <CardContent className="p-0 gap-0">
                    <div className="flex mb-3 justify-between items-center">
                      <div className="bg-[oklch(0.93_0.1_160)] rounded-lg flex justify-center items-center w-9 h-9">
                        <CheckCircle2 className="size-4 text-[oklch(0.45_0.15_160)]" />
                      </div>
                      <span className="text-[oklch(0.45_0.15_160)] font-medium text-xs leading-4 flex items-center gap-1">
                        <TrendingUp className="size-3" />
                        +8%
                      </span>
                    </div>
                    <p className="font-bold text-neutral-950 text-2xl leading-8">
                      31
                    </p>
                    <p className="text-neutral-500 text-xs leading-4 mt-0.5">
                      Completed
                    </p>
                  </CardContent>
                </Card>
                <Card className="p-5 gap-3">
                  <CardContent className="p-0 gap-0">
                    <div className="flex mb-3 justify-between items-center">
                      <div className="bg-[oklch(0.95_0.08_80)] rounded-lg flex justify-center items-center w-9 h-9">
                        <Clock className="size-4 text-[oklch(0.55_0.15_80)]" />
                      </div>
                      <span className="text-[oklch(0.55_0.15_80)] font-medium text-xs leading-4 flex items-center gap-1">
                        <TrendingUp className="size-3" />
                        +3%
                      </span>
                    </div>
                    <p className="font-bold text-neutral-950 text-2xl leading-8">
                      13
                    </p>
                    <p className="text-neutral-500 text-xs leading-4 mt-0.5">
                      In Progress
                    </p>
                  </CardContent>
                </Card>
                <Card className="p-5 gap-3">
                  <CardContent className="p-0 gap-0">
                    <div className="flex mb-3 justify-between items-center">
                      <div className="bg-[oklch(0.95_0.08_25)] rounded-lg flex justify-center items-center w-9 h-9">
                        <AlertCircle className="size-4 text-[oklch(0.55_0.2_25)]" />
                      </div>
                      <span className="text-[oklch(0.55_0.2_25)] font-medium text-xs leading-4 flex items-center gap-1">
                        <TrendingDown className="size-3" />
                        -2%
                      </span>
                    </div>
                    <p className="font-bold text-neutral-950 text-2xl leading-8">
                      4
                    </p>
                    <p className="text-neutral-500 text-xs leading-4 mt-0.5">
                      Overdue
                    </p>
                  </CardContent>
                </Card>
              </div>
              <div className="grid grid-cols-[1fr_340px] gap-6">
                <div className="flex flex-col gap-6">
                  <Card className="p-6 gap-4">
                    <CardHeader className="p-0 gap-1">
                      <div className="flex justify-between items-center">
                        <div>
                          <CardTitle className="font-semibold text-base leading-6">
                            Milestones
                          </CardTitle>
                          <p className="text-neutral-500 text-xs leading-4 mt-0.5">
                            Project milestone tracking
                          </p>
                        </div>
                        <button className="font-medium text-neutral-900 text-xs leading-4">
                          View All
                        </button>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0 gap-3">
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-2">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <div className="bg-[oklch(0.45_0.15_160)] rounded-full w-2 h-2" />
                              <span className="font-medium text-sm leading-5">{`Discovery & Research`}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-neutral-500 text-xs leading-4">
                                Jun 15
                              </span>
                              <span className="bg-[oklch(0.93_0.1_160)] text-[oklch(0.45_0.15_160)] font-medium rounded-full text-xs leading-4 px-2 py-0.5">
                                Done
                              </span>
                            </div>
                          </div>
                          <div className="rounded-full bg-neutral-100 w-full h-1.5">
                            <div
                              className="bg-[oklch(0.6_0.15_160)] rounded-full h-1.5"
                              style={{ width: "100%" }}
                            />
                          </div>
                          <p className="text-neutral-500 text-xs leading-4">
                            8/8 tasks completed
                          </p>
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <div className="bg-[oklch(0.45_0.2_280)] rounded-full w-2 h-2" />
                              <span className="font-medium text-sm leading-5">{`Wireframes & Prototypes`}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-neutral-500 text-xs leading-4">
                                Jul 5
                              </span>
                              <span className="bg-[oklch(0.93_0.05_280)] text-[oklch(0.45_0.2_280)] font-medium rounded-full text-xs leading-4 px-2 py-0.5">
                                In Progress
                              </span>
                            </div>
                          </div>
                          <div className="rounded-full bg-neutral-100 w-full h-1.5">
                            <div
                              className="bg-[oklch(0.5_0.2_280)] rounded-full h-1.5"
                              style={{ width: "72%" }}
                            />
                          </div>
                          <p className="text-neutral-500 text-xs leading-4">
                            13/18 tasks completed
                          </p>
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <div className="bg-[oklch(0.55_0.15_80)] rounded-full w-2 h-2" />
                              <span className="font-medium text-sm leading-5">
                                Development Sprint 1
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-neutral-500 text-xs leading-4">
                                Jul 20
                              </span>
                              <span className="bg-[oklch(0.95_0.08_80)] text-[oklch(0.55_0.15_80)] font-medium rounded-full text-xs leading-4 px-2 py-0.5">
                                Upcoming
                              </span>
                            </div>
                          </div>
                          <div className="rounded-full bg-neutral-100 w-full h-1.5">
                            <div
                              className="bg-[oklch(0.7_0.15_80)] rounded-full h-1.5"
                              style={{ width: "30%" }}
                            />
                          </div>
                          <p className="text-neutral-500 text-xs leading-4">
                            6/20 tasks completed
                          </p>
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <div className="rounded-full bg-neutral-500 w-2 h-2" />
                              <span className="font-medium text-sm leading-5">{`QA & Launch`}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-neutral-500 text-xs leading-4">
                                Jul 31
                              </span>
                              <span className="font-medium rounded-full bg-neutral-100 text-neutral-500 text-xs leading-4 px-2 py-0.5">
                                Planned
                              </span>
                            </div>
                          </div>
                          <div className="rounded-full bg-neutral-100 w-full h-1.5">
                            <div
                              className="rounded-full bg-neutral-500 h-1.5"
                              style={{ width: "5%" }}
                            />
                          </div>
                          <p className="text-neutral-500 text-xs leading-4">
                            1/12 tasks completed
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="p-6 gap-4">
                    <CardHeader className="p-0 gap-1">
                      <div className="flex justify-between items-center">
                        <div>
                          <CardTitle className="font-semibold text-base leading-6">
                            Timeline
                          </CardTitle>
                          <p className="text-neutral-500 text-xs leading-4 mt-0.5">
                            Gantt-style project overview
                          </p>
                        </div>
                        <div className="text-neutral-500 text-xs leading-4 flex items-center gap-1">
                          <ChevronLeft className="size-4 cursor-pointer" />
                          <span>July 2025</span>
                          <ChevronRight className="size-4 cursor-pointer" />
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0 gap-0">
                      <div className="flex flex-col gap-3">
                        <div className="grid grid-cols-[140px_1fr] gap-2">
                          <div />
                          <div className="grid grid-cols-5 gap-1">
                            <span className="text-center text-neutral-500 text-xs leading-4">
                              W1
                            </span>
                            <span className="text-center text-neutral-500 text-xs leading-4">
                              W2
                            </span>
                            <span className="text-center text-neutral-500 text-xs leading-4">
                              W3
                            </span>
                            <span className="text-center text-neutral-500 text-xs leading-4">
                              W4
                            </span>
                            <span className="text-center text-neutral-500 text-xs leading-4">
                              W5
                            </span>
                          </div>
                        </div>
                        <div className="grid grid-cols-[140px_1fr] items-center gap-2">
                          <span className="truncate font-medium text-xs leading-4">
                            Discovery
                          </span>
                          <div className="grid grid-cols-5 gap-1 h-6">
                            <div className="col-span-2 bg-[oklch(0.6_0.15_160)] rounded-full flex px-2 items-center h-full">
                              <span className="truncate font-medium text-white text-xs leading-4">
                                Done
                              </span>
                            </div>
                            <div className="col-span-3" />
                          </div>
                        </div>
                        <div className="grid grid-cols-[140px_1fr] items-center gap-2">
                          <span className="truncate font-medium text-xs leading-4">
                            Wireframes
                          </span>
                          <div className="grid grid-cols-5 gap-1 h-6">
                            <div className="col-span-1" />
                            <div className="col-span-3 bg-[oklch(0.5_0.2_280)] rounded-full flex px-2 items-center h-full">
                              <span className="truncate font-medium text-white text-xs leading-4">
                                Active
                              </span>
                            </div>
                            <div className="col-span-1" />
                          </div>
                        </div>
                        <div className="grid grid-cols-[140px_1fr] items-center gap-2">
                          <span className="truncate font-medium text-xs leading-4">
                            Dev Sprint 1
                          </span>
                          <div className="grid grid-cols-5 gap-1 h-6">
                            <div className="col-span-2" />
                            <div className="col-span-2 bg-[oklch(0.7_0.15_80)] rounded-full flex px-2 items-center h-full">
                              <span className="truncate font-medium text-white text-xs leading-4">
                                Sprint
                              </span>
                            </div>
                            <div className="col-span-1" />
                          </div>
                        </div>
                        <div className="grid grid-cols-[140px_1fr] items-center gap-2">
                          <span className="truncate font-medium text-xs leading-4">{`QA & Launch`}</span>
                          <div className="grid grid-cols-5 gap-1 h-6">
                            <div className="col-span-3" />
                            <div className="col-span-2 rounded-full bg-neutral-100 flex px-2 items-center h-full">
                              <span className="truncate font-medium text-neutral-500 text-xs leading-4">
                                Planned
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                <div className="flex flex-col gap-6">
                  <Card className="p-6 gap-4">
                    <CardHeader className="p-0 gap-1">
                      <CardTitle className="font-semibold text-base leading-6">
                        Overall Progress
                      </CardTitle>
                      <p className="text-neutral-500 text-xs leading-4">
                        64% of project complete
                      </p>
                    </CardHeader>
                    <CardContent className="p-0 gap-0">
                      <div className="flex flex-col items-center gap-4">
                        <ChartContainer
                          config={{
                            completed: {
                              label: "Completed",
                              color: "oklch(0.5 0.2 280)",
                            },
                            remaining: {
                              label: "Remaining",
                              color: "oklch(0.93 0.05 280)",
                            },
                          }}
                          className="w-full h-45"
                        >
                          <RechartsPieChart>
                            <Pie
                              data={[
                                {
                                  name: "Completed",
                                  value: 64,
                                  fill: "oklch(0.5 0.2 280)",
                                },
                                {
                                  name: "Remaining",
                                  value: 36,
                                  fill: "oklch(0.93 0.05 280)",
                                },
                              ]}
                              cx="50%"
                              cy="50%"
                              innerRadius={55}
                              outerRadius={80}
                              dataKey="value"
                              strokeWidth={0}
                            />
                            <ChartTooltip />
                          </RechartsPieChart>
                        </ChartContainer>
                        <div className="flex items-center gap-6">
                          <div className="flex items-center gap-2">
                            <div className="bg-[oklch(0.5_0.2_280)] rounded-full w-3 h-3" />
                            <span className="text-neutral-500 text-xs leading-4">
                              Completed 64%
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="bg-[oklch(0.93_0.05_280)] rounded-full w-3 h-3" />
                            <span className="text-neutral-500 text-xs leading-4">
                              Remaining 36%
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="p-6 gap-4">
                    <CardHeader className="p-0 gap-1">
                      <div className="flex justify-between items-center">
                        <CardTitle className="font-semibold text-base leading-6">
                          Team Members
                        </CardTitle>
                        <button className="font-medium text-neutral-900 text-xs leading-4">
                          Manage
                        </button>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0 gap-0">
                      <div className="flex flex-col gap-3">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <div className="font-bold rounded-full bg-neutral-900/20 text-neutral-900 text-xs leading-4 flex justify-center items-center w-8 h-8">
                              AM
                            </div>
                            <div>
                              <p className="font-medium text-sm leading-5">
                                Alex Morgan
                              </p>
                              <p className="text-neutral-500 text-xs leading-4">
                                Product Manager
                              </p>
                            </div>
                          </div>
                          <span className="bg-[oklch(0.93_0.05_280)] text-[oklch(0.45_0.2_280)] font-medium rounded-full text-xs leading-4 px-2 py-0.5">
                            Admin
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <div className="bg-[oklch(0.93_0.1_220)] text-[oklch(0.45_0.15_220)] font-bold rounded-full text-xs leading-4 flex justify-center items-center w-8 h-8">
                              SL
                            </div>
                            <div>
                              <p className="font-medium text-sm leading-5">
                                Sara Lee
                              </p>
                              <p className="text-neutral-500 text-xs leading-4">
                                UX Designer
                              </p>
                            </div>
                          </div>
                          <span className="bg-[oklch(0.93_0.05_220)] text-[oklch(0.45_0.15_220)] font-medium rounded-full text-xs leading-4 px-2 py-0.5">
                            Member
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <div className="bg-[oklch(0.93_0.1_160)] text-[oklch(0.45_0.15_160)] font-bold rounded-full text-xs leading-4 flex justify-center items-center w-8 h-8">
                              JK
                            </div>
                            <div>
                              <p className="font-medium text-sm leading-5">
                                James Kim
                              </p>
                              <p className="text-neutral-500 text-xs leading-4">
                                Frontend Dev
                              </p>
                            </div>
                          </div>
                          <span className="bg-[oklch(0.93_0.05_220)] text-[oklch(0.45_0.15_220)] font-medium rounded-full text-xs leading-4 px-2 py-0.5">
                            Member
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <div className="bg-[oklch(0.95_0.08_80)] text-[oklch(0.55_0.15_80)] font-bold rounded-full text-xs leading-4 flex justify-center items-center w-8 h-8">
                              RP
                            </div>
                            <div>
                              <p className="font-medium text-sm leading-5">
                                Rita Patel
                              </p>
                              <p className="text-neutral-500 text-xs leading-4">
                                QA Engineer
                              </p>
                            </div>
                          </div>
                          <span className="font-medium rounded-full bg-neutral-100 text-neutral-500 text-xs leading-4 px-2 py-0.5">
                            Viewer
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <div className="bg-[oklch(0.93_0.08_300)] text-[oklch(0.45_0.15_300)] font-bold rounded-full text-xs leading-4 flex justify-center items-center w-8 h-8">
                              TN
                            </div>
                            <div>
                              <p className="font-medium text-sm leading-5">
                                Tom Nguyen
                              </p>
                              <p className="text-neutral-500 text-xs leading-4">
                                Backend Dev
                              </p>
                            </div>
                          </div>
                          <span className="bg-[oklch(0.93_0.05_220)] text-[oklch(0.45_0.15_220)] font-medium rounded-full text-xs leading-4 px-2 py-0.5">
                            Member
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="p-6 gap-4">
                    <CardHeader className="p-0 gap-1">
                      <CardTitle className="font-semibold text-base leading-6">
                        Recent Activity
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 gap-0">
                      <div className="flex flex-col gap-3">
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 font-bold rounded-full bg-neutral-900/20 text-neutral-900 text-xs leading-4 flex justify-center items-center w-7 h-7">
                            SL
                          </div>
                          <div className="flex-1">
                            <p className="text-xs leading-4">
                              <span className="font-medium">Sara Lee</span>
                              <span className="text-neutral-500">
                                uploaded wireframe v3
                              </span>
                            </p>
                            <p className="text-neutral-500 text-xs leading-4">
                              2 min ago
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="bg-[oklch(0.93_0.1_160)] text-[oklch(0.45_0.15_160)] flex-shrink-0 font-bold rounded-full text-xs leading-4 flex justify-center items-center w-7 h-7">
                            JK
                          </div>
                          <div className="flex-1">
                            <p className="text-xs leading-4">
                              <span className="font-medium">James Kim</span>
                              <span className="text-neutral-500">
                                moved task to In Progress
                              </span>
                            </p>
                            <p className="text-neutral-500 text-xs leading-4">
                              18 min ago
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 font-bold rounded-full bg-neutral-900/20 text-neutral-900 text-xs leading-4 flex justify-center items-center w-7 h-7">
                            AM
                          </div>
                          <div className="flex-1">
                            <p className="text-xs leading-4">
                              <span className="font-medium">Alex Morgan</span>
                              <span className="text-neutral-500">
                                updated milestone deadline
                              </span>
                            </p>
                            <p className="text-neutral-500 text-xs leading-4">
                              1 hr ago
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="bg-[oklch(0.95_0.08_80)] text-[oklch(0.55_0.15_80)] flex-shrink-0 font-bold rounded-full text-xs leading-4 flex justify-center items-center w-7 h-7">
                            RP
                          </div>
                          <div className="flex-1">
                            <p className="text-xs leading-4">
                              <span className="font-medium">Rita Patel</span>
                              <span className="text-neutral-500">
                                completed QA checklist
                              </span>
                            </p>
                            <p className="text-neutral-500 text-xs leading-4">
                              3 hr ago
                            </p>
                          </div>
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
