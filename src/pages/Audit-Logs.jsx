import { useEffect } from "react";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bell,
  Calendar,
  CalendarRange,
  CheckSquare,
  ChevronDown,
  Download,
  LayoutDashboard,
  LogIn,
  LogOut,
  Search,
  Settings,
  ShieldAlert,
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
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue } from "@/components/ui/select";

import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
      <main className="min-h-0 flex px-8 py-6 flex-1 gap-6">
              <section className="min-w-0 flex flex-col flex-1 gap-6">
                <div className="grid grid-cols-4 gap-4">
                  <Card className="shadow-sm rounded-2xl p-5 gap-4">
                    <CardContent className="flex p-0 justify-between items-center gap-3">
                      <div className="flex flex-col gap-1">
                        <span className="text-neutral-500 text-sm leading-5">
                          Total Events Today
                        </span>
                        <span className="font-semibold text-2xl leading-8 tracking-tight">
                          284
                        </span>
                        <span className="text-neutral-950/70 text-xs leading-4">
                          +18% from yesterday
                        </span>
                      </div>
                      <div className="size-11 rounded-2xl bg-blue-50 text-blue-600 flex justify-center items-center">
                        <Activity className="size-5" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm rounded-2xl p-5 gap-4">
                    <CardContent className="flex p-0 justify-between items-center gap-3">
                      <div className="flex flex-col gap-1">
                        <span className="text-neutral-500 text-sm leading-5">
                          Warning Events
                        </span>
                        <span className="font-semibold text-2xl leading-8 tracking-tight">
                          12
                        </span>
                        <span className="text-amber-600 text-xs leading-4">
                          +3 since morning
                        </span>
                      </div>
                      <div className="size-11 rounded-2xl bg-amber-50 text-amber-600 flex justify-center items-center">
                        <AlertTriangle className="size-5" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm rounded-2xl p-5 gap-4">
                    <CardContent className="flex p-0 justify-between items-center gap-3">
                      <div className="flex flex-col gap-1">
                        <span className="text-neutral-500 text-sm leading-5">
                          Critical Events
                        </span>
                        <span className="font-semibold text-2xl leading-8 tracking-tight">
                          3
                        </span>
                        <span className="text-red-600 text-xs leading-4">
                          Needs review
                        </span>
                      </div>
                      <div className="size-11 rounded-2xl bg-red-50 text-red-600 flex justify-center items-center">
                        <ShieldAlert className="size-5" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm rounded-2xl p-5 gap-4">
                    <CardContent className="flex p-0 justify-between items-center gap-3">
                      <div className="flex flex-col gap-1">
                        <span className="text-neutral-500 text-sm leading-5">
                          Successful Logins
                        </span>
                        <span className="font-semibold text-2xl leading-8 tracking-tight">
                          47
                        </span>
                        <span className="text-green-600 text-xs leading-4">
                          +9% this week
                        </span>
                      </div>
                      <div className="size-11 rounded-2xl bg-green-50 text-green-600 flex justify-center items-center">
                        <LogIn className="size-5" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
                <Card className="shadow-sm rounded-3xl p-0 gap-4">
                  <CardHeader className="px-6 pt-6 pb-0 gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="relative min-w-[260px] flex-1">
                        <Search className="pointer-events-none top-1/2 size-4 -translate-y-1/2 text-neutral-500 absolute left-3" />
                        <Input
                          className="rounded-full pl-10 h-11"
                          placeholder="Search by user, action, or resource…"
                        />
                      </div>
                      <Select>
                        <SelectTrigger className="rounded-full w-45 h-11">
                          <SelectValue placeholder="All Actions" />
                        </SelectTrigger>
                      </Select>
                      <Select>
                        <SelectTrigger className="rounded-full w-40 h-11">
                          <SelectValue placeholder="User" />
                        </SelectTrigger>
                      </Select>
                      <Button
                        variant="outline"
                        className="rounded-full px-4 gap-2 h-11"
                      >
                        <CalendarRange className="size-4" />
                        Last 7 Days
                      </Button>
                      <Select>
                        <SelectTrigger className="rounded-full w-37.5 h-11">
                          <SelectValue placeholder="All" />
                        </SelectTrigger>
                      </Select>
                    </div>
                  </CardHeader>
                  <CardContent className="px-6 pt-0 pb-6">
                    <div className="rounded-3xl border-neutral-200 border-1 border-solid overflow-hidden">
                      <div className="grid grid-cols-[120px_180px_180px_1fr_180px_140px_140px_120px] font-medium uppercase bg-neutral-100/40 text-neutral-500 text-[11px] tracking-[4.48px] border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid px-5 py-4 gap-0">
                        <div>Severity</div>
                        <div>Timestamp</div>
                        <div>User</div>
                        <div>Action</div>
                        <div>Resource</div>
                        <div>IP Address</div>
                        <div>Location</div>
                        <div>Details</div>
                      </div>
                      <div className="divide-y divide-border">
                        <div className="grid grid-cols-[120px_180px_180px_1fr_180px_140px_140px_120px] bg-red-50 p-5 items-center gap-0">
                          <div className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-red-500" />
                            <span className="font-medium text-sm leading-5">
                              Critical
                            </span>
                          </div>
                          <div className="font-mono text-neutral-500 text-sm leading-5">
                            2025-06-11 09:42
                          </div>
                          <div className="flex items-center gap-3">
                            <img
                              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHx1c2VyJTIwcHJvZmlsZSUyMGF2YXRhcnxlbnwxfHx8fDE3NTQ5MjM3Nzd8MA&ixlib=rb-4.1.0&q=80&w=400"
                              alt="Olivia Carter"
                              className="size-9 object-cover rounded-full"
                              data-photoid="pQx7mQ2kL9A"
                              data-authorname="Priscilla Du Preez"
                              data-authorurl="https://unsplash.com/@priscilladupreez"
                              data-blurhash="L9B4jY~q00%M%M%M%M%M%M%M"
                            />
                            <span className="font-medium text-sm leading-5">
                              Olivia Carter
                            </span>
                          </div>
                          <div className="font-medium">Deleted</div>
                          <div>
                            <Badge variant="secondary" className="rounded-full">
                              Workspace
                            </Badge>
                            <span className="text-neutral-900 text-sm leading-5 ml-2">
                              Billing Rules
                            </span>
                          </div>
                          <div className="font-mono text-neutral-500 text-sm leading-5">
                            192.168.1.24
                          </div>
                          <div className="text-neutral-500 text-sm leading-5">
                            🇺🇸 San Francisco
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-neutral-500 text-sm leading-5">
                              Expanded
                            </span>
                            <ChevronDown className="size-4 text-neutral-500" />
                          </div>
                        </div>
                        <div className="grid grid-cols-[120px_180px_180px_1fr_180px_140px_140px_120px] bg-amber-50 p-5 items-center gap-0">
                          <div className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-amber-500" />
                            <span className="font-medium text-sm leading-5">
                              Warning
                            </span>
                          </div>
                          <div className="font-mono text-neutral-500 text-sm leading-5">
                            2025-06-11 09:18
                          </div>
                          <div className="flex items-center gap-3">
                            <img
                              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHx1c2VyJTIwcHJvZmlsZSUyMGF2YXRhcnxlbnwxfHx8fDE3NTQ5MjM3Nzd8MA&ixlib=rb-4.1.0&q=80&w=400"
                              alt="Noah Bennett"
                              className="size-9 object-cover rounded-full"
                              data-photoid="mN8vQ1rT2sA"
                              data-authorname="Sander Sammy"
                              data-authorurl="https://unsplash.com/@sanderlarr"
                              data-blurhash="L8B4jY~q00%M%M%M%M%M%M%M"
                            />
                            <span className="font-medium text-sm leading-5">
                              Noah Bennett
                            </span>
                          </div>
                          <div className="font-medium">Updated</div>
                          <div>
                            <Badge variant="secondary" className="rounded-full">
                              Project
                            </Badge>
                            <span className="text-neutral-900 text-sm leading-5 ml-2">
                              Onboarding Flow
                            </span>
                          </div>
                          <div className="font-mono text-neutral-500 text-sm leading-5">
                            10.0.4.18
                          </div>
                          <div className="text-neutral-500 text-sm leading-5">
                            🇬🇧 London
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-neutral-500 text-sm leading-5">
                              Expanded
                            </span>
                            <ChevronDown className="size-4 text-neutral-500" />
                          </div>
                        </div>
                        <div className="grid grid-cols-[120px_180px_180px_1fr_180px_140px_140px_120px] bg-white p-5 items-center gap-0">
                          <div className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-green-500" />
                            <span className="font-medium text-sm leading-5">
                              Info
                            </span>
                          </div>
                          <div className="font-mono text-neutral-500 text-sm leading-5">
                            2025-06-11 08:55
                          </div>
                          <div className="flex items-center gap-3">
                            <img
                              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHx1c2VyJTIwcHJvZmlsZSUyMGF2YXRhcnxlbnwxfHx8fDE3NTQ5MjM3Nzd8MA&ixlib=rb-4.1.0&q=80&w=400"
                              alt="Emma Stone"
                              className="size-9 object-cover rounded-full"
                              data-photoid="qR2tY8mN4pL"
                              data-authorname="Judeus Samson"
                              data-authorurl="https://unsplash.com/@judeus"
                              data-blurhash="L7B4jY~q00%M%M%M%M%M%M%M"
                            />
                            <span className="font-medium text-sm leading-5">
                              Emma Stone
                            </span>
                          </div>
                          <div className="font-medium">Logged in</div>
                          <div>
                            <Badge variant="secondary" className="rounded-full">
                              User
                            </Badge>
                            <span className="text-neutral-900 text-sm leading-5 ml-2">
                              Alex Morgan
                            </span>
                          </div>
                          <div className="font-mono text-neutral-500 text-sm leading-5">
                            172.16.0.9
                          </div>
                          <div className="text-neutral-500 text-sm leading-5">
                            🇨🇦 Toronto
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-neutral-500 text-sm leading-5">
                              Expanded
                            </span>
                            <ChevronDown className="size-4 text-neutral-500" />
                          </div>
                        </div>
                        <div className="grid grid-cols-[120px_180px_180px_1fr_180px_140px_140px_120px] bg-white p-5 items-center gap-0">
                          <div className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-amber-500" />
                            <span className="font-medium text-sm leading-5">
                              Warning
                            </span>
                          </div>
                          <div className="font-mono text-neutral-500 text-sm leading-5">
                            2025-06-11 08:12
                          </div>
                          <div className="flex items-center gap-3">
                            <img
                              src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHx1c2VyJTIwcHJvZmlsZSUyMGF2YXRhcnxlbnwxfHx8fDE3NTQ5MjM3Nzd8MA&ixlib=rb-4.1.0&q=80&w=400"
                              alt="Liam Brooks"
                              className="size-9 object-cover rounded-full"
                              data-photoid="tV9mQ3nL7xP"
                              data-authorname="Maksym Kaharlytskyi"
                              data-authorurl="https://unsplash.com/@qwitka"
                              data-blurhash="L6B4jY~q00%M%M%M%M%M%M%M"
                            />
                            <span className="font-medium text-sm leading-5">
                              Liam Brooks
                            </span>
                          </div>
                          <div className="font-medium">Exported</div>
                          <div>
                            <Badge variant="secondary" className="rounded-full">
                              Report
                            </Badge>
                            <span className="text-neutral-900 text-sm leading-5 ml-2">
                              Q2 Security Audit
                            </span>
                          </div>
                          <div className="font-mono text-neutral-500 text-sm leading-5">
                            203.0.113.42
                          </div>
                          <div className="text-neutral-500 text-sm leading-5">
                            🇩🇪 Berlin
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-neutral-500 text-sm leading-5">
                              Expanded
                            </span>
                            <ChevronDown className="size-4 text-neutral-500" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-neutral-500 text-sm leading-5 flex px-1 pt-2 justify-between items-center">
                      <span>Showing 1–12 of 1,847 events</span>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          className="rounded-full px-4 h-10"
                        >
                          Previous
                        </Button>
                        <Button className="rounded-full bg-neutral-900 text-neutral-50 px-4 h-10">
                          1
                        </Button>
                        <Button
                          variant="outline"
                          className="rounded-full px-4 h-10"
                        >
                          2
                        </Button>
                        <Button
                          variant="outline"
                          className="rounded-full px-4 h-10"
                        >
                          Next
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
              <aside className="shrink-0 w-65">
                <Card className="sticky shadow-sm rounded-3xl top-6 p-6 gap-4">
                  <CardHeader className="p-0 gap-2">
                    <CardTitle className="text-xl leading-7">
                      Security Overview
                    </CardTitle>
                    <CardDescription>
                      Recent critical events and activity density
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-0 gap-6">
                    <div className="flex flex-col gap-3">
                      <div className="flex justify-between items-center">
                        <h3 className="font-semibold text-sm leading-5">
                          Recent Critical Events
                        </h3>
                        <Badge
                          variant="destructive"
                          className="rounded-full text-[11px] px-2 py-0.5"
                        >
                          3
                        </Badge>
                      </div>
                      <div className="rounded-2xl bg-neutral-100/30 border-neutral-200 border-1 border-solid flex p-4 flex-col gap-3">
                        <div className="flex items-start gap-3">
                          <span className="size-2 rounded-full bg-red-500 mt-1" />
                          <div className="flex flex-col gap-1">
                            <span className="font-medium text-sm leading-5">
                              Deleted billing rules
                            </span>
                            <span className="text-neutral-500 text-xs leading-4">
                              Olivia Carter · 2m ago
                            </span>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="size-2 rounded-full bg-red-500 mt-1" />
                          <div className="flex flex-col gap-1">
                            <span className="font-medium text-sm leading-5">
                              Permission change on Admin role
                            </span>
                            <span className="text-neutral-500 text-xs leading-4">
                              Noah Bennett · 18m ago
                            </span>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="size-2 rounded-full bg-red-500 mt-1" />
                          <div className="flex flex-col gap-1">
                            <span className="font-medium text-sm leading-5">
                              Exported audit archive
                            </span>
                            <span className="text-neutral-500 text-xs leading-4">
                              Liam Brooks · 1h ago
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-3">
                      <h3 className="font-semibold text-sm leading-5">
                        Activity Heatmap
                      </h3>
                      <div className="grid grid-cols-7 rounded-2xl bg-white border-neutral-200 border-1 border-solid p-3 gap-1">
                        <div className="grid grid-cols-7 col-span-7 gap-1">
                          <div className="rounded-sm bg-indigo-100 h-5" />
                          <div className="rounded-sm bg-indigo-200 h-5" />
                          <div className="rounded-sm bg-indigo-300 h-5" />
                          <div className="rounded-sm bg-indigo-100 h-5" />
                          <div className="rounded-sm bg-indigo-200 h-5" />
                          <div className="rounded-sm bg-indigo-300 h-5" />
                          <div className="rounded-sm bg-indigo-100 h-5" />
                        </div>
                        <div className="grid grid-cols-7 col-span-7 gap-1">
                          <div className="rounded-sm bg-indigo-200 h-5" />
                          <div className="rounded-sm bg-indigo-300 h-5" />
                          <div className="rounded-sm bg-indigo-400 h-5" />
                          <div className="rounded-sm bg-indigo-200 h-5" />
                          <div className="rounded-sm bg-indigo-300 h-5" />
                          <div className="rounded-sm bg-indigo-400 h-5" />
                          <div className="rounded-sm bg-indigo-200 h-5" />
                        </div>
                        <div className="grid grid-cols-7 col-span-7 gap-1">
                          <div className="rounded-sm bg-indigo-100 h-5" />
                          <div className="rounded-sm bg-indigo-200 h-5" />
                          <div className="rounded-sm bg-indigo-300 h-5" />
                          <div className="rounded-sm bg-indigo-400 h-5" />
                          <div className="rounded-sm bg-indigo-300 h-5" />
                          <div className="rounded-sm bg-indigo-200 h-5" />
                          <div className="rounded-sm bg-indigo-100 h-5" />
                        </div>
                        <div className="grid grid-cols-7 col-span-7 gap-1">
                          <div className="rounded-sm bg-indigo-200 h-5" />
                          <div className="rounded-sm bg-indigo-300 h-5" />
                          <div className="rounded-sm bg-indigo-400 h-5" />
                          <div className="rounded-sm bg-indigo-500 h-5" />
                          <div className="rounded-sm bg-indigo-400 h-5" />
                          <div className="rounded-sm bg-indigo-300 h-5" />
                          <div className="rounded-sm bg-indigo-200 h-5" />
                        </div>
                        <div className="grid grid-cols-7 col-span-7 gap-1">
                          <div className="rounded-sm bg-indigo-100 h-5" />
                          <div className="rounded-sm bg-indigo-200 h-5" />
                          <div className="rounded-sm bg-indigo-300 h-5" />
                          <div className="rounded-sm bg-indigo-400 h-5" />
                          <div className="rounded-sm bg-indigo-300 h-5" />
                          <div className="rounded-sm bg-indigo-200 h-5" />
                          <div className="rounded-sm bg-indigo-100 h-5" />
                        </div>
                        <div className="grid grid-cols-7 col-span-7 gap-1">
                          <div className="rounded-sm bg-indigo-100 h-5" />
                          <div className="rounded-sm bg-indigo-200 h-5" />
                          <div className="rounded-sm bg-indigo-300 h-5" />
                          <div className="rounded-sm bg-indigo-200 h-5" />
                          <div className="rounded-sm bg-indigo-300 h-5" />
                          <div className="rounded-sm bg-indigo-400 h-5" />
                          <div className="rounded-sm bg-indigo-100 h-5" />
                        </div>
                        <div className="grid grid-cols-7 col-span-7 gap-1">
                          <div className="rounded-sm bg-indigo-100 h-5" />
                          <div className="rounded-sm bg-indigo-200 h-5" />
                          <div className="rounded-sm bg-indigo-100 h-5" />
                          <div className="rounded-sm bg-indigo-200 h-5" />
                          <div className="rounded-sm bg-indigo-300 h-5" />
                          <div className="rounded-sm bg-indigo-200 h-5" />
                          <div className="rounded-sm bg-indigo-100 h-5" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </aside>
            </main>
    );
}
