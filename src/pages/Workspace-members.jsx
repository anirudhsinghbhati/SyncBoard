import { useEffect } from "react";
import {
  BarChart3,
  Bell,
  Calendar,
  CheckSquare,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  MoonStar,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  UserPlus,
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
      <main className="min-w-0 flex p-8 flex-1 gap-6">
              <section className="min-w-0 flex-1">
                <div className="flex justify-between items-start gap-6">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <div className="size-11 rounded-2xl bg-neutral-900/10 text-neutral-900 flex justify-center items-center">
                        <Users className="size-5" />
                      </div>
                      <h1 className="font-semibold text-3xl leading-9 tracking-tight">
                        Workspace Members
                      </h1>
                      <Badge
                        variant="secondary"
                        className="rounded-full text-sm leading-5 px-3 py-1"
                      >
                        24 Members
                      </Badge>
                    </div>
                    <p className="text-neutral-500">
                      Manage who has access to your workspace
                    </p>
                  </div>
                  <Button className="rounded-2xl bg-neutral-900 text-neutral-50 px-4 h-11">
                    <UserPlus className="size-4 mr-2" />
                    Invite Members
                  </Button>
                </div>
                <div className="border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid flex mt-6 items-center gap-3">
                  <Button
                    variant="ghost"
                    className="text-neutral-900 border-neutral-900 border-t-0 border-r-0 border-b-2 border-l-0 border-solid px-1 pt-2 pb-3"
                  >
                    Members
                  </Button>
                  <Button
                    variant="ghost"
                    className="text-neutral-500 px-1 pt-2 pb-3"
                  >
                    Pending Invitations
                    <Badge className="rounded-full bg-amber-500 text-white ml-2">
                      3
                    </Badge>
                  </Button>
                  <Button
                    variant="ghost"
                    className="text-neutral-500 px-1 pt-2 pb-3"
                  >
                    Removed Members
                  </Button>
                  <Button
                    variant="ghost"
                    className="text-neutral-500 px-1 pt-2 pb-3"
                  >
                    Teams
                  </Button>
                </div>
                <div className="flex mt-6 flex-wrap items-center gap-3">
                  <div className="relative w-80">
                    <Search className="pointer-events-none top-1/2 size-4 -translate-y-1/2 text-neutral-500 absolute left-3" />
                    <Input
                      className="rounded-2xl bg-white border-neutral-200 border-0 border-solid pl-10 pr-4 h-11"
                      placeholder="Search members"
                    />
                  </div>
                  <Select>
                    <SelectTrigger className="rounded-2xl border-neutral-200 border-0 border-solid w-45 h-11">
                      <SelectValue placeholder="Role" />
                    </SelectTrigger>
                  </Select>
                  <Select>
                    <SelectTrigger className="rounded-2xl border-neutral-200 border-0 border-solid w-45 h-11">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                  </Select>
                </div>
                <Card className="shadow-sm rounded-3xl border-neutral-200 border-0 border-solid mt-6 p-0 gap-4">
                  <CardContent className="p-0">
                    <div className="grid grid-cols-[1.2fr_1.2fr_1.6fr_1fr_1fr_1fr_0.8fr_0.6fr] font-medium uppercase text-neutral-500 text-xs leading-4 tracking-[4.48px] border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid px-6 py-4 gap-0">
                      <div>Avatar</div>
                      <div>Name</div>
                      <div>Email</div>
                      <div>Role</div>
                      <div>Status</div>
                      <div>Joined Date</div>
                      <div>Active Tasks</div>
                      <div>Actions</div>
                    </div>
                    <div className="divide-y divide-border">
                      <div className="grid grid-cols-[1.2fr_1.2fr_1.6fr_1fr_1fr_1fr_0.8fr_0.6fr] bg-indigo-50/40 px-6 py-5 items-center gap-0">
                        <div className="flex items-center gap-3">
                          <div className="size-12 font-semibold rounded-full bg-neutral-900/10 text-neutral-900 text-sm leading-5 flex justify-center items-center">
                            AM
                          </div>
                        </div>
                        <div>
                          <div className="font-semibold">Alex Morgan</div>
                          <div className="text-neutral-500 text-sm leading-5">
                            Product Manager
                          </div>
                        </div>
                        <div className="text-neutral-500 text-sm leading-5">
                          alex@syncboard.app
                        </div>
                        <div>
                          <Badge className="rounded-full bg-purple-500 text-white">
                            Owner
                          </Badge>
                        </div>
                        <div className="text-sm leading-5 flex items-center gap-2">
                          <span className="size-2 rounded-full bg-emerald-500" />
                          Active
                        </div>
                        <div className="text-neutral-500 text-sm leading-5">
                          Jan 12, 2025
                        </div>
                        <div className="font-medium text-sm leading-5">18</div>
                        <div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-9 rounded-full"
                          >
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-[1.2fr_1.2fr_1.6fr_1fr_1fr_1fr_0.8fr_0.6fr] px-6 py-5 items-center gap-0">
                        <div className="flex items-center gap-3">
                          <div className="size-12 font-semibold rounded-full bg-indigo-100 text-indigo-700 text-sm leading-5 flex justify-center items-center">
                            SJ
                          </div>
                        </div>
                        <div>
                          <div className="font-semibold">Sarah Johnson</div>
                          <div className="text-neutral-500 text-sm leading-5">
                            Engineering Lead
                          </div>
                        </div>
                        <div className="text-neutral-500 text-sm leading-5">
                          sarah@syncboard.app
                        </div>
                        <div>
                          <Badge className="rounded-full bg-neutral-900 text-neutral-50">
                            Admin
                          </Badge>
                        </div>
                        <div className="text-sm leading-5 flex items-center gap-2">
                          <span className="size-2 rounded-full bg-emerald-500" />
                          Active
                        </div>
                        <div className="text-neutral-500 text-sm leading-5">
                          Feb 03, 2025
                        </div>
                        <div className="font-medium text-sm leading-5">12</div>
                        <div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-9 rounded-full"
                          >
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-[1.2fr_1.2fr_1.6fr_1fr_1fr_1fr_0.8fr_0.6fr] bg-indigo-50/40 px-6 py-5 items-center gap-0">
                        <div className="flex items-center gap-3">
                          <div className="size-12 font-semibold rounded-full bg-blue-100 text-blue-700 text-sm leading-5 flex justify-center items-center">
                            MK
                          </div>
                        </div>
                        <div>
                          <div className="font-semibold">Michael Kim</div>
                          <div className="text-neutral-500 text-sm leading-5">
                            UI Designer
                          </div>
                        </div>
                        <div className="text-neutral-500 text-sm leading-5">
                          michael@syncboard.app
                        </div>
                        <div>
                          <Badge className="rounded-full bg-blue-500 text-white">
                            Member
                          </Badge>
                        </div>
                        <div className="text-sm leading-5 flex items-center gap-2">
                          <span className="size-2 rounded-full bg-emerald-500" />
                          Active
                        </div>
                        <div className="text-neutral-500 text-sm leading-5">
                          Mar 18, 2025
                        </div>
                        <div className="font-medium text-sm leading-5">7</div>
                        <div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-9 rounded-full"
                          >
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-[1.2fr_1.2fr_1.6fr_1fr_1fr_1fr_0.8fr_0.6fr] px-6 py-5 items-center gap-0">
                        <div className="flex items-center gap-3">
                          <div className="size-12 font-semibold rounded-full bg-slate-200 text-slate-700 text-sm leading-5 flex justify-center items-center">
                            LP
                          </div>
                        </div>
                        <div>
                          <div className="font-semibold">Lisa Park</div>
                          <div className="text-neutral-500 text-sm leading-5">
                            QA Analyst
                          </div>
                        </div>
                        <div className="text-neutral-500 text-sm leading-5">
                          lisa@syncboard.app
                        </div>
                        <div>
                          <Badge variant="secondary" className="rounded-full">
                            Viewer
                          </Badge>
                        </div>
                        <div className="text-sm leading-5 flex items-center gap-2">
                          <span className="size-2 rounded-full bg-slate-400" />
                          Away
                        </div>
                        <div className="text-neutral-500 text-sm leading-5">
                          Apr 09, 2025
                        </div>
                        <div className="font-medium text-sm leading-5">3</div>
                        <div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-9 rounded-full"
                          >
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-[1.2fr_1.2fr_1.6fr_1fr_1fr_1fr_0.8fr_0.6fr] bg-indigo-50/40 px-6 py-5 items-center gap-0">
                        <div className="flex items-center gap-3">
                          <div className="size-12 font-semibold rounded-full bg-rose-100 text-rose-700 text-sm leading-5 flex justify-center items-center">
                            DT
                          </div>
                        </div>
                        <div>
                          <div className="font-semibold">Daniel Torres</div>
                          <div className="text-neutral-500 text-sm leading-5">
                            Customer Success
                          </div>
                        </div>
                        <div className="text-neutral-500 text-sm leading-5">
                          daniel@syncboard.app
                        </div>
                        <div>
                          <Badge className="rounded-full bg-blue-500 text-white">
                            Member
                          </Badge>
                        </div>
                        <div className="text-sm leading-5 flex items-center gap-2">
                          <span className="size-2 rounded-full bg-red-500" />
                          Offline
                        </div>
                        <div className="text-neutral-500 text-sm leading-5">
                          May 21, 2025
                        </div>
                        <div className="font-medium text-sm leading-5">0</div>
                        <div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-9 rounded-full"
                          >
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="shadow-sm rounded-3xl border-neutral-200 border-0 border-solid mt-6 p-6 gap-4">
                  <CardHeader className="p-0 gap-2">
                    <CardTitle className="text-lg leading-7">
                      Pending Invitations
                    </CardTitle>
                    <CardDescription>
                      Invites waiting for acceptance
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="grid p-0 gap-3">
                    <div className="rounded-2xl bg-white border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                      <div className="flex flex-col gap-1">
                        <div className="font-medium">julia@syncboard.app</div>
                        <div className="text-neutral-500 text-sm leading-5">
                          Invited by Alex Morgan · Expires in 3 days
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className="rounded-full bg-amber-500 text-white">
                          Pending
                        </Badge>
                        <Button
                          variant="ghost"
                          className="rounded-xl text-neutral-900 px-3 h-9"
                        >
                          Resend
                        </Button>
                        <Button
                          variant="ghost"
                          className="rounded-xl text-neutral-500 px-3 h-9"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-white border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                      <div className="flex flex-col gap-1">
                        <div className="font-medium">maria@syncboard.app</div>
                        <div className="text-neutral-500 text-sm leading-5">
                          Invited by Sarah Johnson · Expires in 5 days
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className="rounded-full bg-amber-500 text-white">
                          Pending
                        </Badge>
                        <Button
                          variant="ghost"
                          className="rounded-xl text-neutral-900 px-3 h-9"
                        >
                          Resend
                        </Button>
                        <Button
                          variant="ghost"
                          className="rounded-xl text-neutral-500 px-3 h-9"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-white border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                      <div className="flex flex-col gap-1">
                        <div className="font-medium">kevin@syncboard.app</div>
                        <div className="text-neutral-500 text-sm leading-5">
                          Invited by Michael Kim · Expires in 1 day
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className="rounded-full bg-amber-500 text-white">
                          Pending
                        </Badge>
                        <Button
                          variant="ghost"
                          className="rounded-xl text-neutral-900 px-3 h-9"
                        >
                          Resend
                        </Button>
                        <Button
                          variant="ghost"
                          className="rounded-xl text-neutral-500 px-3 h-9"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
              <aside className="shrink-0 w-65">
                <div className="sticky flex top-8 flex-col gap-6">
                  <Card className="shadow-sm rounded-3xl border-neutral-200 border-0 border-solid p-6 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <CardTitle className="text-lg leading-7">
                        Team Structure
                      </CardTitle>
                      <CardDescription>
                        Workspace org chart preview
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex p-0 flex-col gap-4">
                      <div className="rounded-2xl bg-white border-neutral-200 border-1 border-solid p-4">
                        <div className="flex justify-center items-center">
                          <div className="flex flex-col items-center gap-2">
                            <div className="size-12 font-semibold rounded-full bg-purple-500 text-white text-sm leading-5 flex justify-center items-center">
                              AM
                            </div>
                            <div className="font-medium text-sm leading-5">
                              Owner
                            </div>
                          </div>
                        </div>
                        <div className="grid mt-4 gap-3">
                          <div className="rounded-2xl bg-neutral-100 flex p-3 items-center gap-3">
                            <div className="size-9 font-semibold rounded-full bg-neutral-900 text-neutral-50 text-xs leading-4 flex justify-center items-center">
                              SJ
                            </div>
                            <div className="flex flex-col">
                              <span className="font-medium text-sm leading-5">
                                Admins
                              </span>
                              <span className="text-neutral-500 text-xs leading-4">
                                2 members
                              </span>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="rounded-2xl bg-neutral-100 flex p-3 flex-col items-center gap-2">
                              <div className="size-9 font-semibold rounded-full bg-blue-500 text-white text-xs leading-4 flex justify-center items-center">
                                MK
                              </div>
                              <span className="text-neutral-500 text-xs leading-4">
                                Member
                              </span>
                            </div>
                            <div className="rounded-2xl bg-neutral-100 flex p-3 flex-col items-center gap-2">
                              <div className="size-9 font-semibold rounded-full bg-slate-400 text-white text-xs leading-4 flex justify-center items-center">
                                LP
                              </div>
                              <span className="text-neutral-500 text-xs leading-4">
                                Viewer
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm rounded-3xl border-neutral-200 border-0 border-solid p-6 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <CardTitle className="text-lg leading-7">
                        Member Stats
                      </CardTitle>
                      <CardDescription>
                        Workspace access overview
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 p-0 gap-3">
                      <div className="rounded-2xl bg-neutral-100 p-4">
                        <div className="uppercase text-neutral-500 text-xs leading-4 tracking-[3.2px]">
                          Total
                        </div>
                        <div className="font-semibold text-2xl leading-8 mt-2">
                          24
                        </div>
                      </div>
                      <div className="rounded-2xl bg-neutral-100 p-4">
                        <div className="uppercase text-neutral-500 text-xs leading-4 tracking-[3.2px]">
                          Active Today
                        </div>
                        <div className="font-semibold text-2xl leading-8 mt-2">
                          16
                        </div>
                      </div>
                      <div className="rounded-2xl bg-neutral-100 p-4">
                        <div className="uppercase text-neutral-500 text-xs leading-4 tracking-[3.2px]">
                          Admins
                        </div>
                        <div className="font-semibold text-2xl leading-8 mt-2">
                          3
                        </div>
                      </div>
                      <div className="rounded-2xl bg-neutral-100 p-4">
                        <div className="uppercase text-neutral-500 text-xs leading-4 tracking-[3.2px]">
                          Viewers
                        </div>
                        <div className="font-semibold text-2xl leading-8 mt-2">
                          5
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </aside>
            </main>
    );
}
