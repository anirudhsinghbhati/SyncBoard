import { useEffect } from "react";
import {
  BarChart3,
  Bell,
  Calendar,
  CheckSquare,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  Star,
  SunMoon,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";

import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
      <main className="p-8 flex-1 overflow-auto">
              <div className="max-w-[860px] flex mx-auto flex-col gap-6">
                <div className="flex justify-between items-end">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <h1 className="font-semibold text-3xl leading-9 tracking-tight">
                        Boards
                      </h1>
                    </div>
                    <p className="text-neutral-500">
                      Manage all your project boards
                    </p>
                  </div>
                  <Button className="rounded-2xl bg-neutral-900 text-neutral-50 px-4 h-11">
                    <Plus className="size-4 mr-2" />
                    Create Board
                  </Button>
                </div>
                <section className="flex flex-col gap-4">
                  <div className="flex items-center gap-2">
                    <Star className="size-5 text-neutral-900" />
                    <h2 className="font-semibold text-lg leading-7">
                      Favorite Boards
                    </h2>
                  </div>
                  <div className="grid gap-4">
                    <Card className="group shadow-sm transition-all rounded-2xl border-neutral-200 border-0 border-solid p-5 gap-4">
                      <div className="rounded-full bg-neutral-900 h-1" />
                      <CardHeader className="p-0 gap-2">
                        <div className="flex justify-between items-start gap-3">
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                              <CardTitle className="text-base leading-6">
                                Product Launch
                              </CardTitle>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-8 rounded-full text-neutral-500"
                              >
                                <Star className="size-4" />
                              </Button>
                            </div>
                            <CardDescription>
                              Coordinate launch tasks, assets, and approvals.
                            </CardDescription>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 rounded-full text-neutral-500"
                          >
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="flex p-0 flex-col gap-3">
                        <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                          <CheckSquare className="size-4" />
                          <span>24 tasks</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="-space-x-2 flex">
                            <div className="size-8 ring-2 ring-background rounded-full overflow-hidden">
                              <img
                                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHByb2ZpbGV8ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Member 1"
                                className="object-cover w-full h-full"
                                data-photoid="p1"
                                data-authorname="Alexandra Fuller"
                                data-authorurl="https://unsplash.com/@alexandrafuller"
                                data-blurhash="L6PZ%2?~q%2?~q%2?~q%2?~q%2?~q"
                              />
                            </div>
                            <div className="size-8 ring-2 ring-background rounded-full overflow-hidden">
                              <img
                                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxtYW4lMjBwcm9maWxlfGVufDF8fHx8MTc1NDkyMzc3N3ww&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Member 2"
                                className="object-cover w-full h-full"
                                data-photoid="p2"
                                data-authorname="Ayo Ogunseinde"
                                data-authorurl="https://unsplash.com/@ayoogunseinde"
                                data-blurhash="LKO2?U%2?~q%2?~q%2?~q%2?~q%2?~q"
                              />
                            </div>
                            <div className="size-8 ring-2 ring-background rounded-full bg-neutral-100 text-neutral-500 text-xs leading-4 flex justify-center items-center">
                              +2
                            </div>
                          </div>
                          <div className="font-medium text-neutral-900 text-sm leading-5">
                            68%
                          </div>
                        </div>
                        <div className="rounded-full bg-neutral-100 h-2 overflow-hidden">
                          <div className="w-[68%] rounded-full bg-neutral-900 h-full" />
                        </div>
                        <div className="text-neutral-500 text-xs leading-4 flex justify-between items-center">
                          <span>Updated 2h ago</span>
                          <span>Board #1</span>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="group shadow-sm transition-all rounded-2xl border-neutral-200 border-0 border-solid p-5 gap-4">
                      <div className="rounded-full bg-neutral-100 h-1" />
                      <CardHeader className="p-0 gap-2">
                        <div className="flex justify-between items-start gap-3">
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                              <CardTitle className="text-base leading-6">
                                Marketing Sprint
                              </CardTitle>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-8 rounded-full text-neutral-500"
                              >
                                <Star className="size-4" />
                              </Button>
                            </div>
                            <CardDescription>
                              Plan campaigns, content, and launch milestones.
                            </CardDescription>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 rounded-full text-neutral-500"
                          >
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="flex p-0 flex-col gap-3">
                        <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                          <CheckSquare className="size-4" />
                          <span>18 tasks</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="-space-x-2 flex">
                            <div className="size-8 ring-2 ring-background rounded-full overflow-hidden">
                              <img
                                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwd29tYW58ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Member 1"
                                className="object-cover w-full h-full"
                                data-photoid="p3"
                                data-authorname="Judeus Samson"
                                data-authorurl="https://unsplash.com/@judeus"
                                data-blurhash="L6PZ%2?~q%2?~q%2?~q%2?~q%2?~q"
                              />
                            </div>
                            <div className="size-8 ring-2 ring-background rounded-full overflow-hidden">
                              <img
                                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Member 2"
                                className="object-cover w-full h-full"
                                data-photoid="p4"
                                data-authorname="LinkedIn Sales Navigator"
                                data-authorurl="https://unsplash.com/@linkedinsalesnavigator"
                                data-blurhash="L6PZ%2?~q%2?~q%2?~q%2?~q%2?~q"
                              />
                            </div>
                            <div className="size-8 ring-2 ring-background rounded-full bg-neutral-100 text-neutral-500 text-xs leading-4 flex justify-center items-center">
                              +1
                            </div>
                          </div>
                          <div className="font-medium text-neutral-900 text-sm leading-5">
                            82%
                          </div>
                        </div>
                        <div className="rounded-full bg-neutral-100 h-2 overflow-hidden">
                          <div className="w-[82%] rounded-full bg-neutral-900 h-full" />
                        </div>
                        <div className="text-neutral-500 text-xs leading-4 flex justify-between items-center">
                          <span>Updated 5h ago</span>
                          <span>Board #2</span>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="group shadow-sm transition-all rounded-2xl border-neutral-200 border-0 border-solid p-5 gap-4">
                      <div className="bg-success rounded-full h-1" />
                      <CardHeader className="p-0 gap-2">
                        <div className="flex justify-between items-start gap-3">
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                              <CardTitle className="text-base leading-6">
                                Client Delivery
                              </CardTitle>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-8 rounded-full text-neutral-500"
                              >
                                <Star className="size-4" />
                              </Button>
                            </div>
                            <CardDescription>
                              Track client requests, feedback, and handoff.
                            </CardDescription>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 rounded-full text-neutral-500"
                          >
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="flex p-0 flex-col gap-3">
                        <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                          <CheckSquare className="size-4" />
                          <span>31 tasks</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="-space-x-2 flex">
                            <div className="size-8 ring-2 ring-background rounded-full overflow-hidden">
                              <img
                                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwd29tYW58ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Member 1"
                                className="object-cover w-full h-full"
                                data-photoid="p5"
                                data-authorname="Christina @ wocintechchat.com"
                                data-authorurl="https://unsplash.com/@wocintechchat"
                                data-blurhash="LKO2?U%2?~q%2?~q%2?~q%2?~q%2?~q"
                              />
                            </div>
                            <div className="size-8 ring-2 ring-background rounded-full overflow-hidden">
                              <img
                                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxtYW4lMjBwcm9maWxlfGVufDF8fHx8MTc1NDkyMzc3N3ww&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Member 2"
                                className="object-cover w-full h-full"
                                data-photoid="p6"
                                data-authorname="Ayo Ogunseinde"
                                data-authorurl="https://unsplash.com/@ayoogunseinde"
                                data-blurhash="LKO2?U%2?~q%2?~q%2?~q%2?~q%2?~q"
                              />
                            </div>
                            <div className="size-8 ring-2 ring-background rounded-full bg-neutral-100 text-neutral-500 text-xs leading-4 flex justify-center items-center">
                              +3
                            </div>
                          </div>
                          <div className="font-medium text-neutral-900 text-sm leading-5">
                            54%
                          </div>
                        </div>
                        <div className="rounded-full bg-neutral-100 h-2 overflow-hidden">
                          <div className="w-[54%] rounded-full bg-neutral-900 h-full" />
                        </div>
                        <div className="text-neutral-500 text-xs leading-4 flex justify-between items-center">
                          <span>Updated 1d ago</span>
                          <span>Board #3</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </section>
                <section className="flex flex-col gap-4">
                  <h2 className="font-semibold text-lg leading-7">
                    Recent Boards
                  </h2>
                  <div className="grid gap-4">
                    <Card className="group shadow-sm transition-all rounded-2xl border-neutral-200 border-0 border-solid p-5 gap-4">
                      <div className="rounded-full bg-neutral-900 h-1" />
                      <CardHeader className="p-0 gap-2">
                        <div className="flex justify-between items-start gap-3">
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                              <CardTitle className="text-base leading-6">
                                Website Redesign
                              </CardTitle>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-8 rounded-full text-neutral-500"
                              >
                                <Star className="size-4" />
                              </Button>
                            </div>
                            <CardDescription>
                              Design system updates and implementation tasks.
                            </CardDescription>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 rounded-full text-neutral-500"
                          >
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="flex p-0 flex-col gap-3">
                        <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                          <CheckSquare className="size-4" />
                          <span>12 tasks</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="-space-x-2 flex">
                            <div className="size-8 ring-2 ring-background rounded-full overflow-hidden">
                              <img
                                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHByb2ZpbGV8ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Member 1"
                                className="object-cover w-full h-full"
                                data-photoid="p7"
                                data-authorname="Alexandra Fuller"
                                data-authorurl="https://unsplash.com/@alexandrafuller"
                                data-blurhash="L6PZ%2?~q%2?~q%2?~q%2?~q%2?~q"
                              />
                            </div>
                            <div className="size-8 ring-2 ring-background rounded-full overflow-hidden">
                              <img
                                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Member 2"
                                className="object-cover w-full h-full"
                                data-photoid="p8"
                                data-authorname="LinkedIn Sales Navigator"
                                data-authorurl="https://unsplash.com/@linkedinsalesnavigator"
                                data-blurhash="L6PZ%2?~q%2?~q%2?~q%2?~q%2?~q"
                              />
                            </div>
                            <div className="size-8 ring-2 ring-background rounded-full bg-neutral-100 text-neutral-500 text-xs leading-4 flex justify-center items-center">
                              +4
                            </div>
                          </div>
                          <div className="font-medium text-neutral-900 text-sm leading-5">
                            91%
                          </div>
                        </div>
                        <div className="rounded-full bg-neutral-100 h-2 overflow-hidden">
                          <div className="w-[91%] rounded-full bg-neutral-900 h-full" />
                        </div>
                        <div className="text-neutral-500 text-xs leading-4 flex justify-between items-center">
                          <span>Updated 3h ago</span>
                          <span>Board #4</span>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="group shadow-sm transition-all rounded-2xl bg-white border-neutral-200 border-0 border-dashed p-5 gap-4">
                      <CardContent className="min-h-[220px] text-center flex p-0 flex-col justify-center items-center gap-3">
                        <div className="size-12 rounded-full bg-neutral-100 text-neutral-500 border-neutral-200 border-1 border-dashed flex justify-center items-center">
                          <Plus className="size-5" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="font-medium">Create new board</span>
                          <span className="text-neutral-500 text-sm leading-5">
                            Start a fresh workspace board
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="group shadow-sm transition-all rounded-2xl border-neutral-200 border-0 border-solid p-5 gap-4">
                      <div className="rounded-full bg-neutral-100 h-1" />
                      <CardHeader className="p-0 gap-2">
                        <div className="flex justify-between items-start gap-3">
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                              <CardTitle className="text-base leading-6">
                                Mobile App Sprint
                              </CardTitle>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-8 rounded-full text-neutral-500"
                              >
                                <Star className="size-4" />
                              </Button>
                            </div>
                            <CardDescription>
                              Feature planning, QA, and release coordination.
                            </CardDescription>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 rounded-full text-neutral-500"
                          >
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="flex p-0 flex-col gap-3">
                        <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                          <CheckSquare className="size-4" />
                          <span>27 tasks</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="-space-x-2 flex">
                            <div className="size-8 ring-2 ring-background rounded-full overflow-hidden">
                              <img
                                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwd29tYW58ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Member 1"
                                className="object-cover w-full h-full"
                                data-photoid="p9"
                                data-authorname="Judeus Samson"
                                data-authorurl="https://unsplash.com/@judeus"
                                data-blurhash="L6PZ%2?~q%2?~q%2?~q%2?~q%2?~q"
                              />
                            </div>
                            <div className="size-8 ring-2 ring-background rounded-full overflow-hidden">
                              <img
                                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxtYW4lMjBwcm9maWxlfGVufDF8fHx8MTc1NDkyMzc3N3ww&ixlib=rb-4.1.0&q=80&w=400"
                                alt="Member 2"
                                className="object-cover w-full h-full"
                                data-photoid="p10"
                                data-authorname="Ayo Ogunseinde"
                                data-authorurl="https://unsplash.com/@ayoogunseinde"
                                data-blurhash="LKO2?U%2?~q%2?~q%2?~q%2?~q%2?~q"
                              />
                            </div>
                            <div className="size-8 ring-2 ring-background rounded-full bg-neutral-100 text-neutral-500 text-xs leading-4 flex justify-center items-center">
                              +1
                            </div>
                          </div>
                          <div className="font-medium text-neutral-900 text-sm leading-5">
                            76%
                          </div>
                        </div>
                        <div className="rounded-full bg-neutral-100 h-2 overflow-hidden">
                          <div className="w-[76%] rounded-full bg-neutral-900 h-full" />
                        </div>
                        <div className="text-neutral-500 text-xs leading-4 flex justify-between items-center">
                          <span>Updated 8h ago</span>
                          <span>Board #5</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </section>
              </div>
            </main>
    );
}
