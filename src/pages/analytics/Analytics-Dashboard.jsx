import { useEffect } from "react";
import {
  AlertTriangle,
  ArrowUpDown,
  BarChart3,
  Bell,
  Calendar,
  CalendarRange,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  Clock3,
  Download,
  LayoutDashboard,
  LogOut,
  Plus,
  Search,
  Settings,
  SunMedium,
  Target,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";
import {
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  Line,
  LineChart as RechartsLineChart,
  Pie,
  PieChart as RechartsPieChart,
  XAxis,
  YAxis,
} from "recharts";
import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
      <main className="p-6 flex-1 overflow-hidden">
              <div className="flex flex-col gap-6 h-full">
                <div className="flex justify-between items-end gap-4">
                  <div className="flex flex-col gap-2">
                    <h1 className="font-semibold text-3xl leading-9 tracking-tight">
                      Analytics Dashboard
                    </h1>
                    <p className="text-neutral-500 text-sm leading-5">
                      Workspace performance overview
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      className="rounded-xl bg-white text-neutral-950 border-neutral-200 border-0 border-solid px-4 h-11"
                    >
                      <CalendarRange className="size-4" />
                      Last 30 Days
                      <ChevronDown className="size-4" />
                    </Button>
                    <Button
                      variant="outline"
                      className="rounded-xl bg-white text-neutral-950 border-neutral-200 border-0 border-solid px-4 h-11"
                    >
                      <Download className="size-4" />
                      Export Report
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-4">
                  <Card className="shadow-sm rounded-2xl p-6 gap-4">
                    <CardContent className="flex p-0 justify-between items-start gap-4">
                      <div className="size-11 rounded-xl bg-indigo-100 text-neutral-900 flex justify-center items-center">
                        <CheckCircle2 className="size-5" />
                      </div>
                      <Badge
                        variant="secondary"
                        className="rounded-full bg-emerald-100 text-emerald-700 h-7"
                      >
                        +14%
                        <TrendingUp className="size-3 ml-1" />
                      </Badge>
                    </CardContent>
                    <CardFooter className="flex p-0 flex-col items-start gap-1">
                      <div className="font-semibold text-3xl leading-9">
                        187
                      </div>
                      <div className="text-neutral-500 text-sm leading-5">
                        Tasks Completed
                      </div>
                    </CardFooter>
                  </Card>
                  <Card className="shadow-sm rounded-2xl p-6 gap-4">
                    <CardContent className="flex p-0 justify-between items-start gap-4">
                      <div className="size-11 rounded-xl bg-emerald-100 text-emerald-600 flex justify-center items-center">
                        <Target className="size-5" />
                      </div>
                      <Badge
                        variant="secondary"
                        className="rounded-full bg-emerald-100 text-emerald-700 h-7"
                      >
                        +5%
                        <TrendingUp className="size-3 ml-1" />
                      </Badge>
                    </CardContent>
                    <CardFooter className="flex p-0 flex-col items-start gap-1">
                      <div className="font-semibold text-3xl leading-9">
                        76%
                      </div>
                      <div className="text-neutral-500 text-sm leading-5">
                        Completion Rate
                      </div>
                    </CardFooter>
                  </Card>
                  <Card className="shadow-sm rounded-2xl p-6 gap-4">
                    <CardContent className="flex p-0 justify-between items-start gap-4">
                      <div className="size-11 rounded-xl bg-amber-100 text-amber-600 flex justify-center items-center">
                        <Clock3 className="size-5" />
                      </div>
                      <Badge
                        variant="secondary"
                        className="rounded-full bg-amber-100 text-amber-700 h-7"
                      >
                        -0.4
                        <TrendingDown className="size-3 ml-1" />
                      </Badge>
                    </CardContent>
                    <CardFooter className="flex p-0 flex-col items-start gap-1">
                      <div className="font-semibold text-3xl leading-9">
                        3.2 days
                      </div>
                      <div className="text-neutral-500 text-sm leading-5">
                        Avg. Task Duration
                      </div>
                    </CardFooter>
                  </Card>
                  <Card className="shadow-sm rounded-2xl p-6 gap-4">
                    <CardContent className="flex p-0 justify-between items-start gap-4">
                      <div className="size-11 rounded-xl bg-rose-100 text-rose-600 flex justify-center items-center">
                        <AlertTriangle className="size-5" />
                      </div>
                      <Badge
                        variant="secondary"
                        className="rounded-full bg-emerald-100 text-emerald-700 h-7"
                      >
                        -2%
                        <TrendingDown className="size-3 ml-1" />
                      </Badge>
                    </CardContent>
                    <CardFooter className="flex p-0 flex-col items-start gap-1">
                      <div className="font-semibold text-3xl leading-9">8%</div>
                      <div className="text-neutral-500 text-sm leading-5">
                        Overdue Rate
                      </div>
                    </CardFooter>
                  </Card>
                </div>
                <div className="grid grid-cols-[1.45fr_0.95fr] gap-4">
                  <div className="flex flex-col gap-4">
                    <Card className="shadow-sm rounded-2xl p-6 gap-4">
                      <CardHeader className="p-0 gap-2">
                        <div className="flex justify-between items-center">
                          <div className="flex flex-col gap-1">
                            <CardTitle className="text-lg leading-7">
                              Productivity Over Time
                            </CardTitle>
                            <CardDescription>
                              Tasks completed vs created across the last 30 days
                            </CardDescription>
                          </div>
                          <div className="text-neutral-500 text-sm leading-5 flex items-center gap-4">
                            <div className="flex items-center gap-2">
                              <span className="size-2 rounded-full bg-neutral-900" />
                              Tasks Completed
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="size-2 rounded-full bg-emerald-500" />
                              Tasks Created
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="p-0">
                        <ChartContainer
                          config={{
                            completed: {
                              label: "Tasks Completed",
                              color: "oklch(0.205 0 0)",
                            },
                            created: {
                              label: "Tasks Created",
                              color: "oklch(0.6 0.118 184.704)",
                            },
                          }}
                          className="w-full h-70"
                        >
                          <RechartsLineChart
                            data={[
                              { week: "W1", completed: 42, created: 38 },
                              { week: "W2", completed: 51, created: 44 },
                              { week: "W3", completed: 47, created: 41 },
                              { week: "W4", completed: 58, created: 49 },
                              { week: "W5", completed: 39, created: 36 },
                              { week: "W6", completed: 62, created: 55 },
                            ]}
                          >
                            <CartesianGrid
                              strokeDasharray="3 3"
                              stroke="oklch(0.922 0 0)"
                            />
                            <XAxis
                              dataKey="week"
                              tickLine={false}
                              axisLine={false}
                              stroke="oklch(0.556 0 0)"
                            />
                            <YAxis
                              tickLine={false}
                              axisLine={false}
                              stroke="oklch(0.556 0 0)"
                            />
                            <ChartTooltip />
                            <Line
                              type="monotone"
                              dataKey="completed"
                              stroke="oklch(0.205 0 0)"
                              strokeWidth={3}
                              dot={false}
                            />
                            <Line
                              type="monotone"
                              dataKey="created"
                              stroke="oklch(0.6 0.118 184.704)"
                              strokeWidth={3}
                              dot={false}
                            />
                          </RechartsLineChart>
                        </ChartContainer>
                      </CardContent>
                    </Card>
                    <Card className="shadow-sm rounded-2xl p-6 gap-4">
                      <CardHeader className="p-0 gap-2">
                        <CardTitle className="text-lg leading-7">
                          Task Completion by Status
                        </CardTitle>
                        <CardDescription>
                          Distribution of work across workflow stages
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-0">
                        <ChartContainer
                          config={{
                            backlog: {
                              label: "Backlog",
                              color: "oklch(0.708 0 0)",
                            },
                            todo: {
                              label: "To Do",
                              color: "oklch(0.646 0.222 41.116)",
                            },
                            progress: {
                              label: "In Progress",
                              color: "oklch(0.205 0 0)",
                            },
                            review: {
                              label: "Review",
                              color: "oklch(0.769 0.188 70.08)",
                            },
                            done: {
                              label: "Done",
                              color: "oklch(0.6 0.118 184.704)",
                            },
                          }}
                          className="w-full h-55"
                        >
                          <RechartsBarChart
                            data={[
                              {
                                label: "Tasks",
                                backlog: 18,
                                todo: 24,
                                progress: 31,
                                review: 14,
                                done: 13,
                              },
                            ]}
                            layout="vertical"
                          >
                            <CartesianGrid
                              strokeDasharray="3 3"
                              stroke="oklch(0.922 0 0)"
                            />
                            <XAxis type="number" hide={true} />
                            <YAxis
                              type="category"
                              dataKey="label"
                              hide={true}
                            />
                            <ChartTooltip />
                            <Bar
                              dataKey="backlog"
                              stackId="a"
                              fill="oklch(0.708 0 0)"
                              radius={[8, 0, 0, 8]}
                            />
                            <Bar
                              dataKey="todo"
                              stackId="a"
                              fill="oklch(0.646 0.222 41.116)"
                            />
                            <Bar
                              dataKey="progress"
                              stackId="a"
                              fill="oklch(0.205 0 0)"
                            />
                            <Bar
                              dataKey="review"
                              stackId="a"
                              fill="oklch(0.769 0.188 70.08)"
                            />
                            <Bar
                              dataKey="done"
                              stackId="a"
                              fill="oklch(0.6 0.118 184.704)"
                              radius={[0, 8, 8, 0]}
                            />
                          </RechartsBarChart>
                        </ChartContainer>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="flex flex-col gap-4">
                    <Card className="shadow-sm rounded-2xl p-6 gap-4">
                      <CardHeader className="p-0 gap-2">
                        <CardTitle className="text-lg leading-7">
                          Workload Distribution
                        </CardTitle>
                        <CardDescription>
                          Tasks assigned by team member
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-0">
                        <ChartContainer
                          config={{
                            alex: {
                              label: "Alex Morgan",
                              color: "oklch(0.205 0 0)",
                            },
                            sara: {
                              label: "Sara Lee",
                              color: "oklch(0.646 0.222 41.116)",
                            },
                            james: {
                              label: "James Kim",
                              color: "oklch(0.6 0.118 184.704)",
                            },
                            rita: {
                              label: "Rita Patel",
                              color: "oklch(0.769 0.188 70.08)",
                            },
                          }}
                          className="w-full h-70"
                        >
                          <RechartsPieChart>
                            <Pie
                              data={[
                                {
                                  name: "Alex Morgan",
                                  value: 28,
                                  fill: "oklch(0.205 0 0)",
                                },
                                {
                                  name: "Sara Lee",
                                  value: 22,
                                  fill: "oklch(0.646 0.222 41.116)",
                                },
                                {
                                  name: "James Kim",
                                  value: 18,
                                  fill: "oklch(0.6 0.118 184.704)",
                                },
                                {
                                  name: "Rita Patel",
                                  value: 14,
                                  fill: "oklch(0.769 0.188 70.08)",
                                },
                              ]}
                              dataKey="value"
                              nameKey="name"
                              innerRadius={70}
                              outerRadius={100}
                              paddingAngle={3}
                            />
                            <ChartTooltip />
                          </RechartsPieChart>
                        </ChartContainer>
                      </CardContent>
                      <CardFooter className="grid grid-cols-2 text-neutral-500 text-sm leading-5 p-0 gap-2">
                        <div className="flex items-center gap-2">
                          <span className="size-2 rounded-full bg-neutral-900" />
                          Alex Morgan · 28
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="size-2 rounded-full bg-amber-500" />
                          Sara Lee · 22
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="size-2 rounded-full bg-emerald-500" />
                          James Kim · 18
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="size-2 rounded-full bg-orange-500" />
                          Rita Patel · 14
                        </div>
                      </CardFooter>
                    </Card>
                    <Card className="shadow-sm rounded-2xl p-6 gap-4">
                      <CardHeader className="p-0 gap-2">
                        <CardTitle className="text-lg leading-7">
                          Team Performance
                        </CardTitle>
                        <CardDescription>
                          Assigned vs completed tasks by member
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-0">
                        <ChartContainer
                          config={{
                            assigned: {
                              label: "Tasks Assigned",
                              color: "oklch(0.205 0 0)",
                            },
                            completed: {
                              label: "Tasks Completed",
                              color: "oklch(0.6 0.118 184.704)",
                            },
                          }}
                          className="w-full h-55"
                        >
                          <RechartsBarChart
                            data={[
                              { member: "Alex", assigned: 34, completed: 29 },
                              { member: "Sara", assigned: 28, completed: 24 },
                              { member: "James", assigned: 22, completed: 19 },
                              { member: "Rita", assigned: 18, completed: 15 },
                              { member: "Tom", assigned: 26, completed: 21 },
                            ]}
                          >
                            <CartesianGrid
                              strokeDasharray="3 3"
                              stroke="oklch(0.922 0 0)"
                            />
                            <XAxis
                              dataKey="member"
                              tickLine={false}
                              axisLine={false}
                              stroke="oklch(0.556 0 0)"
                            />
                            <YAxis
                              tickLine={false}
                              axisLine={false}
                              stroke="oklch(0.556 0 0)"
                            />
                            <ChartTooltip />
                            <Bar
                              dataKey="assigned"
                              fill="oklch(0.205 0 0)"
                              radius={[8, 8, 0, 0]}
                            />
                            <Bar
                              dataKey="completed"
                              fill="oklch(0.6 0.118 184.704)"
                              radius={[8, 8, 0, 0]}
                            />
                          </RechartsBarChart>
                        </ChartContainer>
                      </CardContent>
                    </Card>
                  </div>
                </div>
                <Card className="shadow-sm rounded-2xl p-6 gap-4">
                  <CardHeader className="p-0 gap-2">
                    <div className="flex justify-between items-center">
                      <div className="flex flex-col gap-1">
                        <CardTitle className="text-lg leading-7">
                          Project Health
                        </CardTitle>
                        <CardDescription>
                          Performance overview across active projects
                        </CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        className="rounded-xl text-neutral-500 px-3 h-9"
                      >
                        <ArrowUpDown className="size-4" />
                        Sort
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="rounded-2xl border-neutral-200 border-1 border-solid overflow-hidden">
                      <table className="text-left text-sm leading-5 w-full">
                        <thead className="bg-neutral-100/60 text-neutral-500">
                          <tr>
                            <th className="font-medium px-4 py-3">
                              Project Name
                            </th>
                            <th className="font-medium px-4 py-3">
                              Total Tasks
                            </th>
                            <th className="font-medium px-4 py-3">
                              Completion %
                            </th>
                            <th className="font-medium px-4 py-3">
                              On-Time Rate
                            </th>
                            <th className="font-medium px-4 py-3">
                              Overdue Tasks
                            </th>
                            <th className="font-medium px-4 py-3">
                              Health Score
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid">
                            <td className="font-medium p-4">
                              Onboarding Redesign
                            </td>
                            <td className="p-4">48</td>
                            <td className="p-4">76%</td>
                            <td className="p-4">92%</td>
                            <td className="p-4">2</td>
                            <td className="p-4">
                              <Badge className="rounded-full bg-emerald-100 text-emerald-700">
                                Healthy
                              </Badge>
                            </td>
                          </tr>
                          <tr className="border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid">
                            <td className="font-medium p-4">
                              Mobile App Revamp
                            </td>
                            <td className="p-4">36</td>
                            <td className="p-4">61%</td>
                            <td className="p-4">84%</td>
                            <td className="p-4">5</td>
                            <td className="p-4">
                              <Badge className="rounded-full bg-amber-100 text-amber-700">
                                At Risk
                              </Badge>
                            </td>
                          </tr>
                          <tr className="border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid">
                            <td className="font-medium p-4">
                              Q3 Marketing Launch
                            </td>
                            <td className="p-4">29</td>
                            <td className="p-4">54%</td>
                            <td className="p-4">79%</td>
                            <td className="p-4">7</td>
                            <td className="p-4">
                              <Badge className="rounded-full bg-rose-100 text-rose-700">
                                Critical
                              </Badge>
                            </td>
                          </tr>
                          <tr className="border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid">
                            <td className="font-medium p-4">
                              Website Migration
                            </td>
                            <td className="p-4">41</td>
                            <td className="p-4">68%</td>
                            <td className="p-4">88%</td>
                            <td className="p-4">3</td>
                            <td className="p-4">
                              <Badge className="rounded-full bg-emerald-100 text-emerald-700">
                                Healthy
                              </Badge>
                            </td>
                          </tr>
                          <tr className="border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid">
                            <td className="font-medium p-4">Customer Portal</td>
                            <td className="p-4">33</td>
                            <td className="p-4">59%</td>
                            <td className="p-4">81%</td>
                            <td className="p-4">4</td>
                            <td className="p-4">
                              <Badge className="rounded-full bg-amber-100 text-amber-700">
                                At Risk
                              </Badge>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </main>
    );
}
