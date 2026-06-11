import { useEffect } from "react";
import {
  BarChart3,
  Bell,
  Calendar,
  CalendarDays,
  Check,
  CheckSquare,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Plus,
  Search,
  Settings,
  SunMoon,
  Trash2,
  Upload,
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
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
      <div className="min-w-0 bg-[linear-gradient(180deg,oklch(0.985_0_0)_0%,oklch(0.985_0_0)_100%)] flex flex-col flex-1">
            <header className="bg-white border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid flex px-8 justify-between items-center h-20">
              <div className="flex flex-col">
                <h1 className="font-semibold text-2xl leading-8 tracking-tight">
                  Workspace Settings
                </h1>
                <p className="text-neutral-500 text-sm leading-5">
                  Manage your workspace configuration
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="shadow-sm rounded-2xl bg-white text-neutral-500 text-sm leading-5 border-neutral-200 border-1 border-solid flex px-4 items-center gap-2 w-80 h-11">
                  <Search className="size-4" />
                  <span>Search settings</span>
                </div>
                <Button className="rounded-2xl bg-neutral-900 text-neutral-50 px-4 h-11">
                  <Plus className="size-4" />
                  Quick Add
                </Button>
                <Button
                  variant="ghost"
                  className="relative rounded-2xl w-11 h-11"
                >
                  <Bell className="size-4" />
                  <span className="size-2 rounded-full bg-[#e7000b] absolute right-2 top-2" />
                </Button>
                <Button variant="ghost" className="rounded-2xl w-11 h-11">
                  <SunMoon className="size-4" />
                </Button>
                <Button variant="ghost" className="rounded-full p-0 w-11 h-11">
                  <div className="size-9 rounded-full overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                      alt="Avatar"
                      className="object-cover w-full h-full"
                      data-photoid="xvQ8xqQvQxQ"
                      data-authorname="Aiony Haust"
                      data-authorurl="https://unsplash.com/@aiony"
                      data-blurhash="L6PZ%2F=IUIU%2F%2F~q%2F%2F%2F%2F%2F%2F"
                    />
                  </div>
                </Button>
              </div>
            </header>
            <main className="flex p-8 flex-1 gap-6">
              <aside className="shrink-0 w-55">
                <Card className="sticky shadow-sm rounded-2xl border-neutral-200 border-0 border-solid top-8 p-4 gap-2">
                  <CardHeader className="p-0 gap-1">
                    <CardTitle className="text-base leading-6">
                      Sections
                    </CardTitle>
                    <CardDescription>Jump to a settings area</CardDescription>
                  </CardHeader>
                  <CardContent className="flex p-0 flex-col gap-1">
                    <Button
                      variant="ghost"
                      className="rounded-xl bg-neutral-100 text-neutral-950 justify-start"
                    >
                      General
                    </Button>
                    <Button
                      variant="ghost"
                      className="rounded-xl text-neutral-500 justify-start"
                    >
                      Branding
                    </Button>
                    <Button
                      variant="ghost"
                      className="rounded-xl text-neutral-500 justify-start"
                    >{`Members & Permissions`}</Button>
                    <Button
                      variant="ghost"
                      className="rounded-xl text-neutral-500 justify-start"
                    >
                      Security
                    </Button>
                    <Button
                      variant="ghost"
                      className="rounded-xl text-neutral-500 justify-start"
                    >
                      Integrations
                    </Button>
                  </CardContent>
                </Card>
              </aside>
              <section className="min-w-0 flex flex-col flex-1 gap-6">
                <Card className="shadow-sm rounded-2xl border-neutral-200 border-0 border-solid p-6 gap-4">
                  <CardHeader className="p-0 gap-1">
                    <CardTitle className="text-lg leading-7">
                      Workspace Details
                    </CardTitle>
                    <CardDescription>
                      Update your workspace identity and public information
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="grid p-0 gap-4">
                    <div className="grid gap-2">
                      <Label>Workspace Name</Label>
                      <Input
                        defaultValue="SyncBoard"
                        className="rounded-2xl h-11"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label>Workspace URL</Label>
                      <div className="shadow-sm rounded-2xl bg-white border-neutral-200 border-1 border-solid flex items-center overflow-hidden">
                        <div className="text-neutral-500 text-sm leading-5 border-neutral-200 border-t-0 border-r-1 border-b-0 border-l-0 border-solid px-4 py-3">
                          syncboard.app/
                        </div>
                        <Input
                          defaultValue="workspace"
                          className="shadow-none border-black/1 border-0 border-solid h-11"
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label>Description</Label>
                      <Textarea
                        defaultValue="A collaborative workspace for planning, tracking, and shipping work across teams."
                        className="min-h-[120px] rounded-2xl"
                      />
                    </div>
                  </CardContent>
                </Card>
                <Card className="shadow-sm rounded-2xl border-neutral-200 border-0 border-solid p-6 gap-4">
                  <CardHeader className="p-0 gap-1">
                    <CardTitle className="text-lg leading-7">
                      Branding
                    </CardTitle>
                    <CardDescription>
                      Customize your workspace look and feel
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="grid p-0 gap-4">
                    <div className="grid gap-2">
                      <Label>Workspace Logo</Label>
                      <div className="rounded-2xl bg-neutral-100/40 border-neutral-200 border-1 border-dashed flex justify-center items-center h-28">
                        <div className="text-center flex flex-col items-center gap-2">
                          <div className="size-12 rounded-2xl bg-neutral-900 text-neutral-50 flex justify-center items-center">
                            <Upload className="size-5" />
                          </div>
                          <span className="text-neutral-500 text-sm leading-5">
                            Upload logo or drag and drop
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label>Primary Color</Label>
                      <div className="flex gap-3">
                        <div className="size-10 rounded-full bg-neutral-900 border-neutral-900 border-2 border-solid" />
                        <div className="size-10 rounded-full bg-violet-500 border-neutral-200 border-1 border-solid" />
                        <div className="size-10 rounded-full bg-green-500 border-neutral-200 border-1 border-solid" />
                        <div className="size-10 rounded-full bg-amber-500 border-neutral-200 border-1 border-solid" />
                        <div className="size-10 rounded-full bg-red-500 border-neutral-200 border-1 border-solid" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="shadow-sm rounded-2xl border-neutral-200 border-0 border-solid p-6 gap-4">
                  <CardHeader className="p-0 gap-1">
                    <CardTitle className="text-lg leading-7">{`Members & Permissions`}</CardTitle>
                    <CardDescription>
                      Control access levels and default roles
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="grid p-0 gap-4">
                    <div className="rounded-2xl border-neutral-200 border-1 border-solid overflow-hidden">
                      <table className="text-sm leading-5 w-full">
                        <thead className="text-left bg-neutral-100/50 text-neutral-500">
                          <tr>
                            <th className="font-medium px-4 py-3">
                              Permission
                            </th>
                            <th className="font-medium px-4 py-3">Admin</th>
                            <th className="font-medium px-4 py-3">Member</th>
                            <th className="font-medium px-4 py-3">Viewer</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid">
                            <td className="font-medium px-4 py-3">
                              Create tasks
                            </td>
                            <td className="px-4 py-3">
                              <Check className="size-4 text-neutral-900" />
                            </td>
                            <td className="px-4 py-3">
                              <Check className="size-4 text-neutral-900" />
                            </td>
                            <td className="text-neutral-500 px-4 py-3">—</td>
                          </tr>
                          <tr className="border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid">
                            <td className="font-medium px-4 py-3">
                              Edit workspace
                            </td>
                            <td className="px-4 py-3">
                              <Check className="size-4 text-neutral-900" />
                            </td>
                            <td className="text-neutral-500 px-4 py-3">—</td>
                            <td className="text-neutral-500 px-4 py-3">—</td>
                          </tr>
                          <tr className="border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid">
                            <td className="font-medium px-4 py-3">
                              Invite members
                            </td>
                            <td className="px-4 py-3">
                              <Check className="size-4 text-neutral-900" />
                            </td>
                            <td className="px-4 py-3">
                              <Check className="size-4 text-neutral-900" />
                            </td>
                            <td className="text-neutral-500 px-4 py-3">—</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="grid gap-2">
                      <Label>Default Member Role</Label>
                      <Select>
                        <SelectTrigger className="rounded-2xl h-11">
                          <SelectValue placeholder="Member" />
                        </SelectTrigger>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
                <Card className="shadow-sm rounded-2xl border-neutral-200 border-0 border-solid p-6 gap-4">
                  <CardHeader className="p-0 gap-1">
                    <CardTitle className="text-lg leading-7">
                      Security
                    </CardTitle>
                    <CardDescription>
                      Protect your workspace with additional controls
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="grid p-0 gap-4">
                    <div className="rounded-2xl border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                      <div className="flex flex-col gap-1">
                        <span className="font-medium">
                          Two-factor enforcement
                        </span>
                        <span className="text-neutral-500 text-sm leading-5">
                          Require 2FA for all members
                        </span>
                      </div>
                      <Switch checked={true} />
                    </div>
                    <div className="rounded-2xl border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                      <div className="flex flex-col gap-1">
                        <span className="font-medium">SSO / SAML</span>
                        <span className="text-neutral-500 text-sm leading-5">
                          Enable enterprise sign-in
                        </span>
                      </div>
                      <Switch />
                    </div>
                    <div className="grid gap-2">
                      <Label>Session Timeout</Label>
                      <Select>
                        <SelectTrigger className="rounded-2xl h-11">
                          <SelectValue placeholder="8 hours" />
                        </SelectTrigger>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
                <Card className="shadow-sm rounded-2xl border-neutral-200 border-0 border-solid p-6 gap-4">
                  <CardHeader className="p-0 gap-1">
                    <CardTitle className="text-lg leading-7">
                      Integrations
                    </CardTitle>
                    <CardDescription>
                      Connect your favorite tools
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="grid p-0 gap-3">
                    <div className="rounded-2xl border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-2xl bg-neutral-100 flex justify-center items-center">
                          <MessageSquare className="size-5" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-medium">Slack</span>
                          <span className="text-neutral-500 text-sm leading-5">
                            Send notifications to channels
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className="rounded-full bg-emerald-500/10 text-emerald-600">
                          Connected
                        </Badge>
                        <Button variant="outline" className="rounded-2xl">
                          Disconnect
                        </Button>
                      </div>
                    </div>
                    <div className="rounded-2xl border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-2xl bg-neutral-100 flex justify-center items-center">
                          <CalendarDays className="size-5" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-medium">Google Calendar</span>
                          <span className="text-neutral-500 text-sm leading-5">
                            Sync deadlines and events
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="rounded-full">
                          Not connected
                        </Badge>
                        <Button className="rounded-2xl bg-neutral-900 text-neutral-50">
                          Connect
                        </Button>
                      </div>
                    </div>
                    <div className="rounded-2xl border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-2xl bg-neutral-100 flex justify-center items-center">
                          <FallbackComponent className="size-5" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-medium">GitHub</span>
                          <span className="text-neutral-500 text-sm leading-5">
                            Link commits and pull requests
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="rounded-full">
                          Not connected
                        </Badge>
                        <Button className="rounded-2xl bg-neutral-900 text-neutral-50">
                          Connect
                        </Button>
                      </div>
                    </div>
                    <div className="rounded-2xl border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-2xl bg-neutral-100 flex justify-center items-center">
                          <FallbackComponent className="size-5" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-medium">Figma</span>
                          <span className="text-neutral-500 text-sm leading-5">
                            Import design handoff assets
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="rounded-full">
                          Not connected
                        </Badge>
                        <Button className="rounded-2xl bg-neutral-900 text-neutral-50">
                          Connect
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="shadow-sm rounded-2xl border-[#e7000b]/30 border-0 border-solid p-6 gap-4">
                  <CardHeader className="p-0 gap-1">
                    <CardTitle className="text-[#e7000b] text-lg leading-7">
                      Danger Zone
                    </CardTitle>
                    <CardDescription>
                      Irreversible actions for this workspace
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex p-0 justify-between items-center">
                    <p className="max-w-[520px] text-neutral-500 text-sm leading-5">
                      Deleting this workspace will permanently remove all
                      boards, tasks, members, and settings.
                    </p>
                    <Button
                      variant="outline"
                      className="rounded-2xl text-[#e7000b] border-[#e7000b] border-0 border-solid"
                    >
                      <Trash2 className="size-4" />
                      Delete Workspace
                    </Button>
                  </CardContent>
                </Card>
                <div className="flex pt-2 justify-end items-center gap-3">
                  <Button variant="outline" className="rounded-2xl px-5 h-11">
                    Cancel
                  </Button>
                  <Button className="rounded-2xl bg-neutral-900 text-neutral-50 px-5 h-11">
                    Save Changes
                  </Button>
                </div>
              </section>
            </main>
          </div>
    );
}
