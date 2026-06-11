import { useEffect } from "react";
import {
  BarChart3,
  Bell,
  Calendar,
  CalendarDays,
  Check,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  FilePlus2,
  Laptop,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Monitor,
  Pencil,
  Plus,
  Search,
  Settings,
  Smartphone,
  SunMoon,
  Trash2,
  UserX,
  Users,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
      <main className="min-w-0 flex flex-col flex-1">
            <header className="bg-white border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid flex px-8 py-5 justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="relative w-90">
                  <Search className="pointer-events-none top-1/2 size-4 -translate-y-1/2 text-neutral-500 absolute left-3" />
                  <Input
                    className="rounded-2xl pl-10 h-11"
                    placeholder="Search"
                  />
                </div>
                <Button className="rounded-2xl bg-neutral-900 text-neutral-50 px-4 h-11">
                  <Plus className="size-4 mr-2" />
                  Quick Add
                </Button>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" className="rounded-2xl">
                  <Bell className="size-4" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-2xl">
                  <SunMoon className="size-4" />
                </Button>
                <Button variant="ghost" className="rounded-2xl px-3 gap-2 h-11">
                  <img
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                    alt="Avatar"
                    className="size-7 object-cover rounded-full"
                    data-photoid="xQmQeQm8m8Q"
                    data-authorname="Ayo Ogunseinde"
                    data-authorurl="https://unsplash.com/@ayoogunseinde"
                    data-blurhash="L6PZ%2?=^%2?=^%2?=^%2?=^%2?=^%2?=^"
                  />
                  <ChevronDown className="size-4" />
                </Button>
              </div>
            </header>
            <div className="space-y-6 p-8 flex-1">
              <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                <span>Admin</span>
                <ChevronRight className="size-4" />
                <span>User Management</span>
                <ChevronRight className="size-4" />
                <span className="text-neutral-950">User Details</span>
              </div>
              <Card className="shadow-sm rounded-2xl p-6 gap-4">
                <CardContent className="flex p-0 justify-between items-center gap-6">
                  <div className="flex items-center gap-5">
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHByb2ZpbGV8ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                      alt="Sarah Chen"
                      className="size-[72px] object-cover ring-4 ring-muted rounded-full"
                      data-photoid="Qm8m8QxQmQe"
                      data-authorname="Sung Jin Cho"
                      data-authorurl="https://unsplash.com/@sungjincho"
                      data-blurhash="L9B4yZ~q%2?=^%2?=^%2?=^%2?=^%2?=^"
                    />
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-3">
                        <h1 className="font-semibold text-3xl leading-9 tracking-tight">
                          Sarah Chen
                        </h1>
                        <Badge
                          variant="secondary"
                          className="rounded-full text-sm leading-5 px-3 py-1"
                        >
                          Member
                        </Badge>
                        <div className="text-emerald-600 text-sm leading-5 flex items-center gap-2">
                          <span className="size-2 rounded-full bg-emerald-500" />
                          Active
                        </div>
                      </div>
                      <div className="text-neutral-500 text-base leading-6">
                        Product Designer
                      </div>
                      <div className="text-neutral-500 text-sm leading-5 flex items-center gap-4">
                        <span>Last seen 5 minutes ago</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="outline" className="rounded-2xl px-4 h-11">
                      <Pencil className="size-4 mr-2" />
                      Edit Profile
                    </Button>
                    <Button
                      variant="outline"
                      className="rounded-2xl text-amber-700 border-amber-200 border-0 border-solid px-4 h-11"
                    >
                      <UserX className="size-4 mr-2" />
                      Suspend Account
                    </Button>
                    <Button
                      variant="outline"
                      className="rounded-2xl text-[#e7000b] border-[#e7000b]/30 border-0 border-solid px-4 h-11"
                    >
                      <Trash2 className="size-4 mr-2" />
                      Delete User
                    </Button>
                    <Button className="rounded-2xl bg-neutral-900 text-neutral-50 px-4 h-11">
                      <MessageSquare className="size-4 mr-2" />
                      Send Message
                    </Button>
                  </div>
                </CardContent>
              </Card>
              <div className="grid grid-cols-[35%_40%_25%] gap-6">
                <div className="flex flex-col gap-6">
                  <Card className="shadow-sm rounded-2xl p-6 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <CardTitle className="text-lg leading-7">
                        Personal Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="grid p-0 gap-4">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <div className="text-neutral-500 text-sm leading-5">
                            Full Name
                          </div>
                          <div className="font-medium">Sarah Chen</div>
                        </div>
                        <Pencil className="size-4 text-neutral-500" />
                      </div>
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <div className="text-neutral-500 text-sm leading-5">
                            Email
                          </div>
                          <div className="font-medium">
                            sarah.chen@syncboard.app
                          </div>
                        </div>
                        <Pencil className="size-4 text-neutral-500" />
                      </div>
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <div className="text-neutral-500 text-sm leading-5">
                            Phone
                          </div>
                          <div className="font-medium">+1 (415) 555-0198</div>
                        </div>
                        <Pencil className="size-4 text-neutral-500" />
                      </div>
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <div className="text-neutral-500 text-sm leading-5">
                            Location
                          </div>
                          <div className="font-medium">San Francisco, CA</div>
                        </div>
                        <Pencil className="size-4 text-neutral-500" />
                      </div>
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <div className="text-neutral-500 text-sm leading-5">
                            Timezone
                          </div>
                          <div className="font-medium">
                            Pacific Time (UTC-8)
                          </div>
                        </div>
                        <Pencil className="size-4 text-neutral-500" />
                      </div>
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <div className="text-neutral-500 text-sm leading-5">
                            Member Since
                          </div>
                          <div className="font-medium">March 12, 2024</div>
                        </div>
                        <Pencil className="size-4 text-neutral-500" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm rounded-2xl p-6 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <CardTitle className="text-lg leading-7">
                        Account Settings
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="grid p-0 gap-4">
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-500 text-sm leading-5">
                          Role
                        </span>
                        <Badge
                          variant="outline"
                          className="rounded-full px-3 py-1"
                        >
                          Member
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-500 text-sm leading-5">
                          Status
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="size-2 rounded-full bg-emerald-500" />
                          <span className="font-medium text-sm leading-5">
                            Active
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-500 text-sm leading-5">
                          2FA
                        </span>
                        <Badge className="rounded-full bg-emerald-100 text-emerald-700">
                          Enabled
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-500 text-sm leading-5">
                          Email Verified
                        </span>
                        <Badge className="rounded-full bg-blue-100 text-blue-700">
                          Verified
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm rounded-2xl border-[#e7000b]/30 border-0 border-solid p-6 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <CardTitle className="text-[#e7000b] text-lg leading-7">
                        Danger Zone
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="grid p-0 gap-4">
                      <p className="text-neutral-500 text-sm leading-5">
                        Suspending or deleting this user will immediately
                        restrict access and may affect assigned work.
                      </p>
                      <div className="flex flex-col gap-3">
                        <Button
                          variant="outline"
                          className="rounded-2xl text-amber-700 border-amber-200 border-0 border-solid px-4 h-11"
                        >
                          <UserX className="size-4 mr-2" />
                          Suspend Account
                        </Button>
                        <Button
                          variant="outline"
                          className="rounded-2xl text-[#e7000b] border-[#e7000b]/30 border-0 border-solid px-4 h-11"
                        >
                          <Trash2 className="size-4 mr-2" />
                          Delete User
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                <div className="flex flex-col gap-6">
                  <Card className="shadow-sm rounded-2xl p-6 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <CardTitle className="text-lg leading-7">
                        Assigned Projects
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="grid p-0 gap-4">
                      <div className="grid gap-4">
                        <div className="rounded-2xl border-neutral-200 border-1 border-solid p-4">
                          <div className="flex justify-between items-center gap-3">
                            <div className="flex items-center gap-3">
                              <span className="size-2 rounded-full bg-neutral-900" />
                              <div>
                                <div className="font-medium">
                                  Onboarding Redesign
                                </div>
                                <div className="text-neutral-500 text-sm leading-5">
                                  Lead Designer
                                </div>
                              </div>
                            </div>
                            <Badge variant="secondary" className="rounded-full">
                              High Priority
                            </Badge>
                          </div>
                          <div className="rounded-full bg-neutral-100 mt-3 h-2">
                            <div className="w-[78%] rounded-full bg-neutral-900 h-2" />
                          </div>
                          <div className="text-neutral-500 text-sm leading-5 flex mt-2 justify-between items-center">
                            <span>18 tasks</span>
                            <span>78% complete</span>
                          </div>
                        </div>
                        <div className="rounded-2xl border-neutral-200 border-1 border-solid p-4">
                          <div className="flex justify-between items-center gap-3">
                            <div className="flex items-center gap-3">
                              <span className="size-2 rounded-full bg-violet-500" />
                              <div>
                                <div className="font-medium">
                                  Mobile App Refresh
                                </div>
                                <div className="text-neutral-500 text-sm leading-5">
                                  UI Contributor
                                </div>
                              </div>
                            </div>
                            <Badge variant="outline" className="rounded-full">
                              Member
                            </Badge>
                          </div>
                          <div className="rounded-full bg-neutral-100 mt-3 h-2">
                            <div className="w-[52%] rounded-full bg-violet-500 h-2" />
                          </div>
                          <div className="text-neutral-500 text-sm leading-5 flex mt-2 justify-between items-center">
                            <span>11 tasks</span>
                            <span>52% complete</span>
                          </div>
                        </div>
                        <div className="rounded-2xl border-neutral-200 border-1 border-solid p-4">
                          <div className="flex justify-between items-center gap-3">
                            <div className="flex items-center gap-3">
                              <span className="size-2 rounded-full bg-emerald-500" />
                              <div>
                                <div className="font-medium">Design System</div>
                                <div className="text-neutral-500 text-sm leading-5">
                                  Contributor
                                </div>
                              </div>
                            </div>
                            <Badge variant="outline" className="rounded-full">
                              Member
                            </Badge>
                          </div>
                          <div className="rounded-full bg-neutral-100 mt-3 h-2">
                            <div className="w-[91%] rounded-full bg-emerald-500 h-2" />
                          </div>
                          <div className="text-neutral-500 text-sm leading-5 flex mt-2 justify-between items-center">
                            <span>24 tasks</span>
                            <span>91% complete</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm rounded-2xl p-6 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <CardTitle className="text-lg leading-7">
                        Active Tasks
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="grid p-0 gap-3">
                      <div className="rounded-2xl border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <Badge className="rounded-full bg-red-100 text-red-700">
                              High
                            </Badge>
                            <span className="font-medium">
                              Redesign onboarding hero
                            </span>
                          </div>
                          <div className="text-neutral-500 text-sm leading-5">
                            In Progress
                          </div>
                        </div>
                        <div className="text-neutral-500 text-sm leading-5">
                          Due Jul 18
                        </div>
                      </div>
                      <div className="rounded-2xl border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <Badge className="rounded-full bg-amber-100 text-amber-700">
                              Medium
                            </Badge>
                            <span className="font-medium">
                              Review dashboard spacing
                            </span>
                          </div>
                          <div className="text-neutral-500 text-sm leading-5">
                            Review
                          </div>
                        </div>
                        <div className="text-neutral-500 text-sm leading-5">
                          Due Jul 20
                        </div>
                      </div>
                      <div className="rounded-2xl border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <Badge className="rounded-full bg-emerald-100 text-emerald-700">
                              Low
                            </Badge>
                            <span className="font-medium">Update icon set</span>
                          </div>
                          <div className="text-neutral-500 text-sm leading-5">
                            To Do
                          </div>
                        </div>
                        <div className="text-neutral-500 text-sm leading-5">
                          Due Jul 22
                        </div>
                      </div>
                      <div className="rounded-2xl border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <Badge className="rounded-full bg-red-100 text-red-700">
                              High
                            </Badge>
                            <span className="font-medium">
                              Prepare launch assets
                            </span>
                          </div>
                          <div className="text-neutral-500 text-sm leading-5">
                            In Progress
                          </div>
                        </div>
                        <div className="text-neutral-500 text-sm leading-5">
                          Due Jul 24
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm rounded-2xl p-6 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <CardTitle className="text-lg leading-7">
                        Recent Activity
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="grid p-0 gap-4">
                      <div className="flex gap-3">
                        <div className="size-8 rounded-full bg-neutral-900/10 text-neutral-900 flex mt-1 justify-center items-center">
                          <MessageSquare className="size-4" />
                        </div>
                        <div>
                          <div className="font-medium">
                            Commented on onboarding flow
                          </div>
                          <div className="text-neutral-500 text-sm leading-5">
                            2 minutes ago
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <div className="size-8 rounded-full bg-violet-100 text-violet-600 flex mt-1 justify-center items-center">
                          <CheckCircle2 className="size-4" />
                        </div>
                        <div>
                          <div className="font-medium">
                            Completed task review checklist
                          </div>
                          <div className="text-neutral-500 text-sm leading-5">
                            1 hour ago
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <div className="size-8 rounded-full bg-emerald-100 text-emerald-600 flex mt-1 justify-center items-center">
                          <FilePlus2 className="size-4" />
                        </div>
                        <div>
                          <div className="font-medium">
                            Uploaded design assets
                          </div>
                          <div className="text-neutral-500 text-sm leading-5">
                            Yesterday
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <div className="size-8 rounded-full bg-amber-100 text-amber-600 flex mt-1 justify-center items-center">
                          <CalendarDays className="size-4" />
                        </div>
                        <div>
                          <div className="font-medium">
                            Rescheduled project milestone
                          </div>
                          <div className="text-neutral-500 text-sm leading-5">
                            2 days ago
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <div className="size-8 rounded-full bg-neutral-900/10 text-neutral-900 flex mt-1 justify-center items-center">
                          <Users className="size-4" />
                        </div>
                        <div>
                          <div className="font-medium">
                            Joined design critique session
                          </div>
                          <div className="text-neutral-500 text-sm leading-5">
                            3 days ago
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <div className="size-8 rounded-full bg-neutral-100 text-neutral-500 flex mt-1 justify-center items-center">
                          <Bell className="size-4" />
                        </div>
                        <div>
                          <div className="font-medium">
                            Notification preferences updated
                          </div>
                          <div className="text-neutral-500 text-sm leading-5">
                            5 days ago
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                <div className="flex flex-col gap-6">
                  <Card className="shadow-sm rounded-2xl p-6 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <CardTitle className="text-lg leading-7">
                        Permissions Overview
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="grid p-0 gap-3">
                      <div className="rounded-2xl border-neutral-200 border-1 border-solid flex p-3 justify-between items-center">
                        <span className="text-sm leading-5">
                          Can Create Tasks
                        </span>
                        <Check className="size-4 text-emerald-600" />
                      </div>
                      <div className="rounded-2xl border-neutral-200 border-1 border-solid flex p-3 justify-between items-center">
                        <span className="text-sm leading-5">
                          Can Manage Boards
                        </span>
                        <Check className="size-4 text-emerald-600" />
                      </div>
                      <div className="rounded-2xl border-neutral-200 border-1 border-solid flex p-3 justify-between items-center">
                        <span className="text-sm leading-5">
                          Can Invite Members
                        </span>
                        <Check className="size-4 text-emerald-600" />
                      </div>
                      <div className="rounded-2xl border-neutral-200 border-1 border-solid flex p-3 justify-between items-center">
                        <span className="text-sm leading-5">
                          Can View Analytics
                        </span>
                        <Check className="size-4 text-emerald-600" />
                      </div>
                      <div className="rounded-2xl border-neutral-200 border-1 border-solid flex p-3 justify-between items-center">
                        <span className="text-sm leading-5">
                          Can Access Admin Panel
                        </span>
                        <X className="size-4 text-neutral-500" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm rounded-2xl p-6 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <CardTitle className="text-lg leading-7">
                        Login Sessions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="grid p-0 gap-3">
                      <div className="rounded-2xl border-neutral-200 border-1 border-solid p-3">
                        <div className="flex items-start gap-3">
                          <Laptop className="size-4 text-neutral-500 mt-1" />
                          <div className="min-w-0">
                            <div className="font-medium">Chrome on macOS</div>
                            <div className="text-neutral-500 text-sm leading-5">
                              192.168.1.24 · San Francisco
                            </div>
                            <div className="text-neutral-500 text-xs leading-4">
                              Last active 5 minutes ago
                            </div>
                          </div>
                          <Button
                            variant="link"
                            className="text-[#e7000b] ml-auto p-0 h-auto"
                          >
                            Revoke
                          </Button>
                        </div>
                      </div>
                      <div className="rounded-2xl border-neutral-200 border-1 border-solid p-3">
                        <div className="flex items-start gap-3">
                          <Smartphone className="size-4 text-neutral-500 mt-1" />
                          <div className="min-w-0">
                            <div className="font-medium">Safari on iPhone</div>
                            <div className="text-neutral-500 text-sm leading-5">
                              10.0.0.18 · Oakland
                            </div>
                            <div className="text-neutral-500 text-xs leading-4">
                              Last active 2 hours ago
                            </div>
                          </div>
                          <Button
                            variant="link"
                            className="text-[#e7000b] ml-auto p-0 h-auto"
                          >
                            Revoke
                          </Button>
                        </div>
                      </div>
                      <div className="rounded-2xl border-neutral-200 border-1 border-solid p-3">
                        <div className="flex items-start gap-3">
                          <Monitor className="size-4 text-neutral-500 mt-1" />
                          <div className="min-w-0">
                            <div className="font-medium">Edge on Windows</div>
                            <div className="text-neutral-500 text-sm leading-5">
                              172.16.0.9 · Remote
                            </div>
                            <div className="text-neutral-500 text-xs leading-4">
                              Last active yesterday
                            </div>
                          </div>
                          <Button
                            variant="link"
                            className="text-[#e7000b] ml-auto p-0 h-auto"
                          >
                            Revoke
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm rounded-2xl p-6 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <CardTitle className="text-lg leading-7">
                        Quick Stats
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 p-0 gap-3">
                      <div className="rounded-2xl bg-neutral-100 p-4">
                        <div className="text-neutral-500 text-xs leading-4">
                          Tasks Completed
                        </div>
                        <div className="font-semibold text-2xl leading-8 mt-1">
                          128
                        </div>
                      </div>
                      <div className="rounded-2xl bg-neutral-100 p-4">
                        <div className="text-neutral-500 text-xs leading-4">
                          Boards Joined
                        </div>
                        <div className="font-semibold text-2xl leading-8 mt-1">
                          14
                        </div>
                      </div>
                      <div className="rounded-2xl bg-neutral-100 p-4">
                        <div className="text-neutral-500 text-xs leading-4">
                          Comments Made
                        </div>
                        <div className="font-semibold text-2xl leading-8 mt-1">
                          342
                        </div>
                      </div>
                      <div className="rounded-2xl bg-neutral-100 p-4">
                        <div className="text-neutral-500 text-xs leading-4">
                          Files Uploaded
                        </div>
                        <div className="font-semibold text-2xl leading-8 mt-1">
                          56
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
