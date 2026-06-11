import { useEffect } from "react";
import {
  AlertTriangle,
  BarChart3,
  Bell,
  Calendar,
  CalendarDays,
  CheckCheck,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  Clock3,
  Flame,
  GitBranch,
  LayoutDashboard,
  ListTodo,
  LogOut,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  Sparkles,
  SunMedium,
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
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";
import { Input } from "@/components/ui/input";
import {
  CartesianGrid,
  Line,
  LineChart as RechartsLineChart,
  XAxis,
  YAxis,
} from "recharts";
import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
      <main className="p-8 flex-1">
                <div className="flex flex-col gap-8">
                  <section className="flex justify-between items-end gap-6">
                    <div className="flex flex-col gap-2">
                      <h1 className="font-semibold text-3xl leading-9 tracking-tight">
                        Good morning, Alex 👋
                      </h1>
                      <p className="text-neutral-500 text-sm leading-5">
                        Tuesday, June 11, 2026
                      </p>
                    </div>
                    <div className="shadow-sm rounded-2xl bg-white border-neutral-200 border-1 border-solid px-4 py-3">
                      <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                        <CalendarDays className="size-4" />
                        Today
                      </div>
                      <div className="font-medium text-sm leading-5 mt-1">
                        Focus on sprint delivery
                      </div>
                    </div>
                  </section>
                  <section className="grid grid-cols-4 gap-4">
                    <Card className="shadow-[0_10px_30px_-22px_rgba(15,23,42,0.22)] rounded-2xl border-neutral-200 border-0 border-solid p-5 gap-4">
                      <CardContent className="p-0 gap-3">
                        <div className="flex justify-between items-start">
                          <div className="size-11 rounded-2xl bg-indigo-50 text-indigo-600 flex justify-center items-center">
                            <ListTodo className="size-5" />
                          </div>
                          <div className="font-medium text-emerald-600 text-sm leading-5 flex items-center gap-1">
                            <TrendingUp className="size-4" />
                            +12%
                          </div>
                        </div>
                        <div className="flex flex-col gap-1">
                          <div className="text-neutral-500 text-sm leading-5">
                            Total Tasks
                          </div>
                          <div className="font-semibold text-3xl leading-9 tracking-tight">
                            124
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="shadow-[0_10px_30px_-22px_rgba(15,23,42,0.22)] rounded-2xl border-neutral-200 border-0 border-solid p-5 gap-4">
                      <CardContent className="p-0 gap-3">
                        <div className="flex justify-between items-start">
                          <div className="size-11 rounded-2xl bg-emerald-50 text-green-500 flex justify-center items-center">
                            <CheckCircle2 className="size-5" />
                          </div>
                          <div className="font-medium text-emerald-600 text-sm leading-5 flex items-center gap-1">
                            <TrendingUp className="size-4" />
                            +8%
                          </div>
                        </div>
                        <div className="flex flex-col gap-1">
                          <div className="text-neutral-500 text-sm leading-5">
                            Completed Tasks
                          </div>
                          <div className="font-semibold text-3xl leading-9 tracking-tight">
                            87
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="shadow-[0_10px_30px_-22px_rgba(15,23,42,0.22)] rounded-2xl border-neutral-200 border-0 border-solid p-5 gap-4">
                      <CardContent className="p-0 gap-3">
                        <div className="flex justify-between items-start">
                          <div className="size-11 rounded-2xl bg-amber-50 text-amber-500 flex justify-center items-center">
                            <Clock3 className="size-5" />
                          </div>
                          <div className="font-medium text-emerald-600 text-sm leading-5 flex items-center gap-1">
                            <TrendingUp className="size-4" />
                            +4%
                          </div>
                        </div>
                        <div className="flex flex-col gap-1">
                          <div className="text-neutral-500 text-sm leading-5">
                            Pending Tasks
                          </div>
                          <div className="font-semibold text-3xl leading-9 tracking-tight">
                            28
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="shadow-[0_10px_30px_-22px_rgba(15,23,42,0.22)] rounded-2xl border-neutral-200 border-0 border-solid p-5 gap-4">
                      <CardContent className="p-0 gap-3">
                        <div className="flex justify-between items-start">
                          <div className="size-11 rounded-2xl bg-red-50 text-red-500 flex justify-center items-center">
                            <AlertTriangle className="size-5" />
                          </div>
                          <div className="font-medium text-red-600 text-sm leading-5 flex items-center gap-1">
                            <TrendingDown className="size-4" />
                            -2%
                          </div>
                        </div>
                        <div className="flex flex-col gap-1">
                          <div className="text-neutral-500 text-sm leading-5">
                            Overdue Tasks
                          </div>
                          <div className="font-semibold text-3xl leading-9 tracking-tight">
                            9
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </section>
                  <section className="grid grid-cols-[1.15fr_0.85fr] gap-6">
                    <div className="flex flex-col gap-6">
                      <Card className="shadow-[0_10px_30px_-22px_rgba(15,23,42,0.22)] rounded-2xl border-neutral-200 border-0 border-solid p-6 gap-4">
                        <CardHeader className="p-0 gap-2">
                          <div className="flex justify-between items-center">
                            <div>
                              <CardTitle className="text-lg leading-7">
                                Today's Tasks
                              </CardTitle>
                              <CardDescription>
                                Prioritized work for the day
                              </CardDescription>
                            </div>
                            <Button
                              variant="ghost"
                              className="rounded-xl text-neutral-500"
                            >
                              <MoreHorizontal className="size-4" />
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent className="p-0 gap-3">
                          <div className="rounded-2xl bg-white border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                            <div className="min-w-0 flex items-start gap-4">
                              <div className="size-10 rounded-2xl bg-red-50 text-red-600 flex mt-0.5 justify-center items-center">
                                <Flame className="size-4" />
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-sm leading-5">
                                    Finalize onboarding flow
                                  </span>
                                  <Badge className="rounded-full bg-red-100 text-red-700">
                                    High
                                  </Badge>
                                </div>
                                <div className="text-neutral-500 text-xs leading-4 flex mt-1 items-center gap-3">
                                  <span>Due today</span>
                                  <span>•</span>
                                  <span>In progress</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <Badge
                                variant="secondary"
                                className="rounded-full"
                              >
                                Review
                              </Badge>
                              <img
                                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxhc3NpZ25lZCUyMGF2YXRhcnxlbnwxfHx8fDE3NTQ5MjM3Nzd8MA&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Assignee"
                                className="size-9 object-cover rounded-full"
                                data-photoid="1oKxSKSOowE"
                                data-authorname="Aiony Haust"
                                data-authorurl="https://unsplash.com/@aiony"
                                data-blurhash="L6PZ%2?~q9F%3?~q%M{Rj%M{Rj"
                              />
                            </div>
                          </div>
                          <div className="rounded-2xl bg-white border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                            <div className="min-w-0 flex items-start gap-4">
                              <div className="size-10 rounded-2xl bg-amber-50 text-amber-600 flex mt-0.5 justify-center items-center">
                                <Sparkles className="size-4" />
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-sm leading-5">
                                    Prepare sprint demo deck
                                  </span>
                                  <Badge className="rounded-full bg-amber-100 text-amber-700">
                                    Medium
                                  </Badge>
                                </div>
                                <div className="text-neutral-500 text-xs leading-4 flex mt-1 items-center gap-3">
                                  <span>Due tomorrow</span>
                                  <span>•</span>
                                  <span>Not started</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <Badge
                                variant="secondary"
                                className="rounded-full"
                              >
                                Design
                              </Badge>
                              <img
                                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxhc3NpZ25lZCUyMGF2YXRhcnxlbnwxfHx8fDE3NTQ5MjM3Nzd8MA&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Assignee"
                                className="size-9 object-cover rounded-full"
                                data-photoid="7YVZYZeITc8"
                                data-authorname="Toa Heftiba"
                                data-authorurl="https://unsplash.com/@heftiba"
                                data-blurhash="LKO2?U%2Tw]~q%M{Rj%M{Rj"
                              />
                            </div>
                          </div>
                          <div className="rounded-2xl bg-white border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                            <div className="min-w-0 flex items-start gap-4">
                              <div className="size-10 rounded-2xl bg-emerald-50 text-emerald-600 flex mt-0.5 justify-center items-center">
                                <CheckCheck className="size-4" />
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-sm leading-5">
                                    QA regression pass
                                  </span>
                                  <Badge className="rounded-full bg-emerald-100 text-emerald-700">
                                    Low
                                  </Badge>
                                </div>
                                <div className="text-neutral-500 text-xs leading-4 flex mt-1 items-center gap-3">
                                  <span>Due Friday</span>
                                  <span>•</span>
                                  <span>Queued</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <Badge
                                variant="secondary"
                                className="rounded-full"
                              >
                                QA
                              </Badge>
                              <img
                                src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxhc3NpZ25lZCUyMGF2YXRhcnxlbnwxfHx8fDE3NTQ5MjM3Nzd8MA&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Assignee"
                                className="size-9 object-cover rounded-full"
                                data-photoid="0u1qvQx0QeY"
                                data-authorname="Mubariz Mehdizadeh"
                                data-authorurl="https://unsplash.com/@mubarizmehdizadeh"
                                data-blurhash="L9B4jY~q9F%M{Rj%M{Rj%M{Rj"
                              />
                            </div>
                          </div>
                          <div className="rounded-2xl bg-white border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                            <div className="min-w-0 flex items-start gap-4">
                              <div className="size-10 rounded-2xl bg-indigo-50 text-indigo-600 flex mt-0.5 justify-center items-center">
                                <GitBranch className="size-4" />
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-sm leading-5">
                                    Sync API status updates
                                  </span>
                                  <Badge className="rounded-full bg-indigo-100 text-indigo-700">
                                    High
                                  </Badge>
                                </div>
                                <div className="text-neutral-500 text-xs leading-4 flex mt-1 items-center gap-3">
                                  <span>Due today</span>
                                  <span>•</span>
                                  <span>In review</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <Badge
                                variant="secondary"
                                className="rounded-full"
                              >
                                Backend
                              </Badge>
                              <img
                                src="https://images.unsplash.com/photo-1504593811423-6dd665756598?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxhc3NpZ25lZCUyMGF2YXRhcnxlbnwxfHx8fDE3NTQ5MjM3Nzd8MA&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Assignee"
                                className="size-9 object-cover rounded-full"
                                data-photoid="L3nQxQx0QeY"
                                data-authorname="Ibrahim Rifath"
                                data-authorurl="https://unsplash.com/@rifath"
                                data-blurhash="L8B4jY~q9F%M{Rj%M{Rj%M{Rj"
                              />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                    <div className="flex flex-col gap-6">
                      <Card className="shadow-[0_10px_30px_-22px_rgba(15,23,42,0.22)] rounded-2xl border-neutral-200 border-0 border-solid p-6 gap-4">
                        <CardHeader className="p-0 gap-2">
                          <CardTitle className="text-lg leading-7">
                            Recent Activity
                          </CardTitle>
                          <CardDescription>
                            Latest updates from your team
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="p-0 gap-4">
                          <div className="flex gap-3">
                            <img
                              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwYXZhdGFyfGVufDF8fHx8MTc1NDkyMzc3N3ww&ixlib=rb-4.1.0&q=80&w=400"
                              alt="Activity avatar"
                              className="size-9 object-cover rounded-full"
                              data-photoid="5aGUyCW_PJw"
                              data-authorname="Christina @ wocintechchat.com"
                              data-authorurl="https://unsplash.com/@wocintechchat"
                              data-blurhash="L6PZ%2?~q9F%3?~q%M{Rj%M{Rj"
                            />
                            <div className="flex-1">
                              <div className="text-sm leading-5">
                                <span className="font-medium">Maya</span>moved
                                <span className="font-medium">
                                  Sprint Planning
                                </span>
                                to In Review
                              </div>
                              <div className="text-neutral-500 text-xs leading-4 mt-1">
                                10 min ago
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-3">
                            <img
                              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwYXZhdGFyfGVufDF8fHx8MTc1NDkyMzc3N3ww&ixlib=rb-4.1.0&q=80&w=400"
                              alt="Activity avatar"
                              className="size-9 object-cover rounded-full"
                              data-photoid="QXevDflbl8A"
                              data-authorname="Aiony Haust"
                              data-authorurl="https://unsplash.com/@aiony"
                              data-blurhash="L6PZ%2?~q9F%3?~q%M{Rj%M{Rj"
                            />
                            <div className="flex-1">
                              <div className="text-sm leading-5">
                                <span className="font-medium">Jordan</span>
                                completed
                                <span className="font-medium">
                                  QA regression pass
                                </span>
                              </div>
                              <div className="text-neutral-500 text-xs leading-4 mt-1">
                                32 min ago
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-3">
                            <img
                              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwYXZhdGFyfGVufDF8fHx8MTc1NDkyMzc3N3ww&ixlib=rb-4.1.0&q=80&w=400"
                              alt="Activity avatar"
                              className="size-9 object-cover rounded-full"
                              data-photoid="7YVZYZeITc8"
                              data-authorname="Toa Heftiba"
                              data-authorurl="https://unsplash.com/@heftiba"
                              data-blurhash="LKO2?U%2Tw]~q%M{Rj%M{Rj"
                            />
                            <div className="flex-1">
                              <div className="text-sm leading-5">
                                <span className="font-medium">Sara</span>
                                commented on
                                <span className="font-medium">
                                  Sync API status updates
                                </span>
                              </div>
                              <div className="text-neutral-500 text-xs leading-4 mt-1">
                                1 hour ago
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      <Card className="shadow-[0_10px_30px_-22px_rgba(15,23,42,0.22)] rounded-2xl border-neutral-200 border-0 border-solid p-6 gap-4">
                        <CardHeader className="p-0 gap-2">
                          <CardTitle className="text-lg leading-7">
                            Productivity Chart
                          </CardTitle>
                          <CardDescription>
                            Task completion trends over the last 7 days
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="p-0 gap-4">
                          <ChartContainer
                            config={{
                              completed: {
                                label: "Completed",
                                color: "oklch(0.646 0.222 41.116)",
                              },
                              tasks: {
                                label: "Tasks",
                                color: "oklch(0.6 0.118 184.704)",
                              },
                            }}
                            className="w-full h-65"
                          >
                            <RechartsLineChart
                              data={[
                                { day: "Mon", completed: 18, tasks: 24 },
                                { day: "Tue", completed: 22, tasks: 28 },
                                { day: "Wed", completed: 19, tasks: 25 },
                                { day: "Thu", completed: 26, tasks: 30 },
                                { day: "Fri", completed: 31, tasks: 34 },
                                { day: "Sat", completed: 24, tasks: 29 },
                                { day: "Sun", completed: 28, tasks: 32 },
                              ]}
                            >
                              <CartesianGrid
                                strokeDasharray="3 3"
                                stroke="oklch(0.922 0 0)"
                              />
                              <XAxis
                                dataKey="day"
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
                                stroke="oklch(0.646 0.222 41.116)"
                                strokeWidth={3}
                                dot={false}
                              />
                              <Line
                                type="monotone"
                                dataKey="tasks"
                                stroke="oklch(0.6 0.118 184.704)"
                                strokeWidth={3}
                                dot={false}
                              />
                            </RechartsLineChart>
                          </ChartContainer>
                        </CardContent>
                      </Card>
                    </div>
                  </section>
                </div>
              </main>
    );
}
