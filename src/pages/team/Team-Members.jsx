import { useEffect } from "react";
import {
  BarChart3,
  Bell,
  Calendar,
  CheckSquare,
  Filter,
  LayoutDashboard,
  MailPlus,
  MoreHorizontal,
  Search,
  Settings,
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";

import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
      <main className="p-8 flex-1">
            <div className="max-w-[860px] flex mx-auto flex-col gap-6">
              <header className="flex justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                  <h1 className="font-bold text-3xl leading-9 tracking-tight">
                    Team Members
                  </h1>
                  <Badge
                    variant="secondary"
                    className="font-medium rounded-full text-sm leading-5 px-3 py-1"
                  >
                    12 Members
                  </Badge>
                </div>
                <Button className="rounded-xl bg-indigo-500 text-white px-4 py-2.5 gap-2">
                  <MailPlus className="size-4" />
                  Invite Member
                </Button>
              </header>
              <section className="shadow-sm rounded-2xl bg-white border-neutral-200 border-1 border-solid flex p-4 justify-between items-center gap-4">
                <div className="relative max-w-[420px] flex-1">
                  <Search className="pointer-events-none top-1/2 size-4 -translate-y-1/2 text-neutral-500 absolute left-3" />
                  <Input
                    className="rounded-xl pl-10 h-11"
                    placeholder="Search members…"
                  />
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild={true}>
                    <Button
                      variant="outline"
                      className="rounded-xl px-4 gap-2 h-11"
                    >
                      <Filter className="size-4" />
                      Role: All
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-44">
                    <DropdownMenuItem>All Roles</DropdownMenuItem>
                    <DropdownMenuItem>Admin</DropdownMenuItem>
                    <DropdownMenuItem>Member</DropdownMenuItem>
                    <DropdownMenuItem>Viewer</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </section>
              <div className="grid grid-cols-[1fr_280px] items-start gap-6">
                <Card className="shadow-sm rounded-2xl border-neutral-200 border-0 border-solid p-0 gap-0 overflow-hidden">
                  <CardContent className="p-0 gap-0">
                    <div className="overflow-hidden">
                      <table className="text-sm leading-5 w-full">
                        <thead className="bg-neutral-100/50 text-neutral-500">
                          <tr className="border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid">
                            <th className="font-medium text-left px-5 py-4">
                              Avatar
                            </th>
                            <th className="font-medium text-left px-5 py-4">
                              Name
                            </th>
                            <th className="font-medium text-left px-5 py-4">
                              Email
                            </th>
                            <th className="font-medium text-left px-5 py-4">
                              Role
                            </th>
                            <th className="font-medium text-left px-5 py-4">
                              Active Tasks
                            </th>
                            <th className="font-medium text-left px-5 py-4">
                              Status
                            </th>
                            <th className="font-medium text-left px-5 py-4">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-neutral-200/70 border-t-0 border-r-0 border-b-1 border-l-0 border-solid">
                            <td className="px-5 py-4">
                              <img
                                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwbWFufGVufDF8fHx8MTc1NDkyMzc3N3ww&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Member"
                                className="size-10 object-cover rounded-full"
                                data-photoid="t1-0J2vQe8"
                                data-authorname="Ayo Ogunseinde"
                                data-authorurl="https://unsplash.com/@ayoogunseinde"
                                data-blurhash="L9A~?b?b?b?b?b?b?b?b?b"
                              />
                            </td>
                            <td className="px-5 py-4">
                              <div className="font-semibold">Mia Thompson</div>
                            </td>
                            <td className="text-neutral-500 px-5 py-4">
                              mia@syncboard.app
                            </td>
                            <td className="px-5 py-4">
                              <Badge className="rounded-full bg-indigo-50 text-indigo-600">
                                Admin
                              </Badge>
                            </td>
                            <td className="px-5 py-4">
                              <div className="text-neutral-950 flex items-center gap-2">
                                <CheckSquare className="size-4 text-neutral-500" />
                                8
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-2">
                                <span className="size-2.5 rounded-full bg-emerald-500" />
                                <span className="text-neutral-950">Active</span>
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-8 rounded-full"
                              >
                                <MoreHorizontal className="size-4" />
                              </Button>
                            </td>
                          </tr>
                          <tr className="border-neutral-200/70 border-t-0 border-r-0 border-b-1 border-l-0 border-solid">
                            <td className="px-5 py-4">
                              <img
                                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHByb2ZpbGV8ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Member"
                                className="size-10 object-cover rounded-full"
                                data-photoid="1oKxSKSOowE"
                                data-authorname="Jude Beck"
                                data-authorurl="https://unsplash.com/@jude_beck"
                                data-blurhash="L8J@?b?b?b?b?b?b?b?b?b"
                              />
                            </td>
                            <td className="px-5 py-4">
                              <div className="font-semibold">Noah Patel</div>
                            </td>
                            <td className="text-neutral-500 px-5 py-4">
                              noah@syncboard.app
                            </td>
                            <td className="px-5 py-4">
                              <Badge className="rounded-full bg-blue-100 text-blue-600">
                                Member
                              </Badge>
                            </td>
                            <td className="px-5 py-4">
                              <div className="text-neutral-950 flex items-center gap-2">
                                <CheckSquare className="size-4 text-neutral-500" />
                                5
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-2">
                                <span className="size-2.5 rounded-full bg-emerald-500" />
                                <span className="text-neutral-950">Active</span>
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-8 rounded-full"
                              >
                                <MoreHorizontal className="size-4" />
                              </Button>
                            </td>
                          </tr>
                          <tr className="border-neutral-200/70 border-t-0 border-r-0 border-b-1 border-l-0 border-solid">
                            <td className="px-5 py-4">
                              <img
                                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwd29tYW58ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Member"
                                className="size-10 object-cover rounded-full"
                                data-photoid="5aGUyCW_PJw"
                                data-authorname="Sule Makaroglu"
                                data-authorurl="https://unsplash.com/@sulemakaroglu"
                                data-blurhash="L6PZ%2?IUIU%2?~q%M{RjRj%M{RjRj"
                              />
                            </td>
                            <td className="px-5 py-4">
                              <div className="font-semibold">Sophia Chen</div>
                            </td>
                            <td className="text-neutral-500 px-5 py-4">
                              sophia@syncboard.app
                            </td>
                            <td className="px-5 py-4">
                              <Badge className="rounded-full bg-gray-200 text-gray-700">
                                Viewer
                              </Badge>
                            </td>
                            <td className="px-5 py-4">
                              <div className="text-neutral-950 flex items-center gap-2">
                                <CheckSquare className="size-4 text-neutral-500" />
                                2
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-2">
                                <span className="size-2.5 rounded-full bg-amber-500" />
                                <span className="text-neutral-950">Away</span>
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-8 rounded-full"
                              >
                                <MoreHorizontal className="size-4" />
                              </Button>
                            </td>
                          </tr>
                          <tr className="border-neutral-200/70 border-t-0 border-r-0 border-b-1 border-l-0 border-solid">
                            <td className="px-5 py-4">
                              <img
                                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwbWFufGVufDF8fHx8MTc1NDkyMzc3N3ww&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Member"
                                className="size-10 object-cover rounded-full"
                                data-photoid="QXevDflbl8A"
                                data-authorname="Ayo Ogunseinde"
                                data-authorurl="https://unsplash.com/@ayoogunseinde"
                                data-blurhash="L9A~?b?b?b?b?b?b?b?b?b"
                              />
                            </td>
                            <td className="px-5 py-4">
                              <div className="font-semibold">Ethan Brooks</div>
                            </td>
                            <td className="text-neutral-500 px-5 py-4">
                              ethan@syncboard.app
                            </td>
                            <td className="px-5 py-4">
                              <Badge className="rounded-full bg-indigo-50 text-indigo-600">
                                Admin
                              </Badge>
                            </td>
                            <td className="px-5 py-4">
                              <div className="text-neutral-950 flex items-center gap-2">
                                <CheckSquare className="size-4 text-neutral-500" />
                                11
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-2">
                                <span className="size-2.5 rounded-full bg-emerald-500" />
                                <span className="text-neutral-950">Active</span>
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-8 rounded-full"
                              >
                                <MoreHorizontal className="size-4" />
                              </Button>
                            </td>
                          </tr>
                          <tr className="border-neutral-200/70 border-t-0 border-r-0 border-b-1 border-l-0 border-solid">
                            <td className="px-5 py-4">
                              <img
                                src="https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwd29tYW58ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Member"
                                className="size-10 object-cover rounded-full"
                                data-photoid="rDEOVtE7vOs"
                                data-authorname="Sule Makaroglu"
                                data-authorurl="https://unsplash.com/@sulemakaroglu"
                                data-blurhash="L6PZ%2?IUIU%2?~q%M{RjRj%M{RjRj"
                              />
                            </td>
                            <td className="px-5 py-4">
                              <div className="font-semibold">
                                Olivia Martinez
                              </div>
                            </td>
                            <td className="text-neutral-500 px-5 py-4">
                              olivia@syncboard.app
                            </td>
                            <td className="px-5 py-4">
                              <Badge className="rounded-full bg-blue-100 text-blue-600">
                                Member
                              </Badge>
                            </td>
                            <td className="px-5 py-4">
                              <div className="text-neutral-950 flex items-center gap-2">
                                <CheckSquare className="size-4 text-neutral-500" />
                                4
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-2">
                                <span className="size-2.5 rounded-full bg-emerald-500" />
                                <span className="text-neutral-950">Active</span>
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-8 rounded-full"
                              >
                                <MoreHorizontal className="size-4" />
                              </Button>
                            </td>
                          </tr>
                          <tr className="border-neutral-200/70 border-t-0 border-r-0 border-b-1 border-l-0 border-solid">
                            <td className="px-5 py-4">
                              <img
                                src="https://images.unsplash.com/photo-1504593811423-6dd665756598?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwbWFufGVufDF8fHx8MTc1NDkyMzc3N3ww&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Member"
                                className="size-10 object-cover rounded-full"
                                data-photoid="t1-0J2vQe8"
                                data-authorname="Ayo Ogunseinde"
                                data-authorurl="https://unsplash.com/@ayoogunseinde"
                                data-blurhash="L9A~?b?b?b?b?b?b?b?b?b"
                              />
                            </td>
                            <td className="px-5 py-4">
                              <div className="font-semibold">Liam Wilson</div>
                            </td>
                            <td className="text-neutral-500 px-5 py-4">
                              liam@syncboard.app
                            </td>
                            <td className="px-5 py-4">
                              <Badge className="rounded-full bg-gray-200 text-gray-700">
                                Viewer
                              </Badge>
                            </td>
                            <td className="px-5 py-4">
                              <div className="text-neutral-950 flex items-center gap-2">
                                <CheckSquare className="size-4 text-neutral-500" />
                                1
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-2">
                                <span className="size-2.5 rounded-full bg-slate-400" />
                                <span className="text-neutral-950">Away</span>
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-8 rounded-full"
                              >
                                <MoreHorizontal className="size-4" />
                              </Button>
                            </td>
                          </tr>
                          <tr className="border-neutral-200/70 border-t-0 border-r-0 border-b-1 border-l-0 border-solid">
                            <td className="px-5 py-4">
                              <img
                                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwd29tYW58ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Member"
                                className="size-10 object-cover rounded-full"
                                data-photoid="5aGUyCW_PJw"
                                data-authorname="Sule Makaroglu"
                                data-authorurl="https://unsplash.com/@sulemakaroglu"
                                data-blurhash="L6PZ%2?IUIU%2?~q%M{RjRj%M{RjRj"
                              />
                            </td>
                            <td className="px-5 py-4">
                              <div className="font-semibold">
                                Isabella Garcia
                              </div>
                            </td>
                            <td className="text-neutral-500 px-5 py-4">
                              isabella@syncboard.app
                            </td>
                            <td className="px-5 py-4">
                              <Badge className="rounded-full bg-blue-100 text-blue-600">
                                Member
                              </Badge>
                            </td>
                            <td className="px-5 py-4">
                              <div className="text-neutral-950 flex items-center gap-2">
                                <CheckSquare className="size-4 text-neutral-500" />
                                6
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-2">
                                <span className="size-2.5 rounded-full bg-emerald-500" />
                                <span className="text-neutral-950">Active</span>
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-8 rounded-full"
                              >
                                <MoreHorizontal className="size-4" />
                              </Button>
                            </td>
                          </tr>
                          <tr>
                            <td className="px-5 py-4">
                              <img
                                src="https://images.unsplash.com/photo-1507591064344-4c6ce005b128?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwbWFufGVufDF8fHx8MTc1NDkyMzc3N3ww&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Member"
                                className="size-10 object-cover rounded-full"
                                data-photoid="QXevDflbl8A"
                                data-authorname="Ayo Ogunseinde"
                                data-authorurl="https://unsplash.com/@ayoogunseinde"
                                data-blurhash="L9A~?b?b?b?b?b?b?b?b?b"
                              />
                            </td>
                            <td className="px-5 py-4">
                              <div className="font-semibold">James Kim</div>
                            </td>
                            <td className="text-neutral-500 px-5 py-4">
                              james@syncboard.app
                            </td>
                            <td className="px-5 py-4">
                              <Badge className="rounded-full bg-indigo-50 text-indigo-600">
                                Admin
                              </Badge>
                            </td>
                            <td className="px-5 py-4">
                              <div className="text-neutral-950 flex items-center gap-2">
                                <CheckSquare className="size-4 text-neutral-500" />
                                9
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-2">
                                <span className="size-2.5 rounded-full bg-slate-400" />
                                <span className="text-neutral-950">Away</span>
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-8 rounded-full"
                              >
                                <MoreHorizontal className="size-4" />
                              </Button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                  <CardFooter className="border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid flex p-4 justify-between items-center">
                    <p className="text-neutral-500 text-sm leading-5">
                      Showing 1 to 8 of 12 members
                    </p>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" className="rounded-xl">
                        Previous
                      </Button>
                      <Button
                        variant="outline"
                        className="rounded-xl bg-indigo-50 text-indigo-600"
                      >
                        1
                      </Button>
                      <Button variant="outline" className="rounded-xl">
                        2
                      </Button>
                      <Button variant="outline" className="rounded-xl">
                        Next
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
                <Card className="shadow-sm rounded-2xl border-neutral-200 border-0 border-solid p-6 gap-4 h-fit">
                  <CardHeader className="p-0 gap-2">
                    <div className="flex justify-between items-center">
                      <h2 className="font-semibold text-lg leading-7">
                        Pending Invitations
                      </h2>
                      <Badge className="rounded-full bg-amber-100 text-amber-500">
                        3 Pending
                      </Badge>
                    </div>
                    <p className="text-neutral-500 text-sm leading-5">
                      Invites waiting for acceptance.
                    </p>
                  </CardHeader>
                  <CardContent className="flex p-0 flex-col gap-3">
                    <div className="rounded-xl border-neutral-200 border-1 border-solid flex p-4 flex-col gap-3">
                      <div className="flex justify-between items-start gap-3">
                        <div className="min-w-0">
                          <p className="truncate font-medium">
                            julia@syncboard.app
                          </p>
                          <p className="text-neutral-500 text-xs leading-4">
                            Sent 2 days ago
                          </p>
                        </div>
                        <Badge className="rounded-full bg-amber-100 text-amber-500">
                          Pending
                        </Badge>
                      </div>
                      <Button
                        variant="link"
                        className="text-indigo-500 p-0 justify-start h-auto"
                      >
                        Resend
                      </Button>
                    </div>
                    <div className="rounded-xl border-neutral-200 border-1 border-solid flex p-4 flex-col gap-3">
                      <div className="flex justify-between items-start gap-3">
                        <div className="min-w-0">
                          <p className="truncate font-medium">
                            michael@syncboard.app
                          </p>
                          <p className="text-neutral-500 text-xs leading-4">
                            Sent 5 days ago
                          </p>
                        </div>
                        <Badge className="rounded-full bg-amber-100 text-amber-500">
                          Pending
                        </Badge>
                      </div>
                      <Button
                        variant="link"
                        className="text-indigo-500 p-0 justify-start h-auto"
                      >
                        Resend
                      </Button>
                    </div>
                    <div className="rounded-xl border-neutral-200 border-1 border-solid flex p-4 flex-col gap-3">
                      <div className="flex justify-between items-start gap-3">
                        <div className="min-w-0">
                          <p className="truncate font-medium">
                            sara@syncboard.app
                          </p>
                          <p className="text-neutral-500 text-xs leading-4">
                            Sent 1 week ago
                          </p>
                        </div>
                        <Badge className="rounded-full bg-amber-100 text-amber-500">
                          Pending
                        </Badge>
                      </div>
                      <Button
                        variant="link"
                        className="text-indigo-500 p-0 justify-start h-auto"
                      >
                        Resend
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </main>
    );
}
