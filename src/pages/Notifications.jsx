import { useEffect } from "react";
import {
  AtSign,
  BarChart3,
  Bell,
  BellRing,
  Calendar,
  CalendarDays,
  CheckCheck,
  CheckSquare,
  LayoutDashboard,
  LogOut,
  MessageSquareText,
  Settings,
  Settings2,
  ShieldCheck,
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

import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
      <main className="bg-white flex-1">
            <div className="flex flex-col h-full">
              <header className="bg-white border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid flex px-8 py-5 justify-between items-center">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <h1 className="font-semibold text-3xl leading-9 tracking-tight">
                      Notifications
                    </h1>
                    <Badge
                      variant="secondary"
                      className="font-medium rounded-full text-sm leading-5 px-3 py-1"
                    >
                      12 unread
                    </Badge>
                  </div>
                  <p className="text-neutral-500 text-sm leading-5">
                    Stay updated with task, team, and system activity
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    className="rounded-full text-neutral-950 px-4 gap-2"
                  >
                    <CheckCheck className="size-4" />
                    Mark all as read
                  </Button>
                  <Button variant="outline" className="rounded-full px-4 gap-2">
                    <Settings2 className="size-4" />
                    Notification settings
                  </Button>
                </div>
              </header>
              <div className="flex p-8 flex-1 gap-6">
                <section className="min-w-0 flex flex-col flex-1 gap-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <Button
                      variant="secondary"
                      className="rounded-full bg-neutral-900 text-neutral-50"
                    >
                      All
                    </Button>
                    <Button variant="outline" className="rounded-full">
                      Mentions
                    </Button>
                    <Button variant="outline" className="rounded-full">
                      Tasks
                    </Button>
                    <Button variant="outline" className="rounded-full">
                      Comments
                    </Button>
                    <Button variant="outline" className="rounded-full">
                      Team
                    </Button>
                    <Button variant="outline" className="rounded-full">
                      System
                    </Button>
                  </div>
                  <Card className="shadow-sm rounded-3xl border-neutral-200 border-0 border-solid p-0 gap-0 overflow-hidden">
                    <CardContent className="p-0 gap-0">
                      <div className="bg-neutral-100/30 border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid px-6 py-4">
                        <div className="grid grid-cols-[1.2fr_2fr_120px_120px_80px] font-medium uppercase text-neutral-500 text-xs leading-4 tracking-[2.88px] gap-4">
                          <div>Notification</div>
                          <div>Details</div>
                          <div>Category</div>
                          <div>Time</div>
                          <div className="text-right">Action</div>
                        </div>
                      </div>
                      <div className="divide-y divide-border">
                        <div className="grid grid-cols-[1.2fr_2fr_120px_120px_80px] bg-indigo-50/60 px-6 py-5 items-center gap-4">
                          <div className="flex items-start gap-3">
                            <div className="size-2 rounded-full bg-neutral-900 mt-1" />
                            <div className="flex flex-col gap-1">
                              <div className="flex items-center gap-2">
                                <AtSign className="size-4 text-neutral-900" />
                                <span className="font-medium">
                                  Emma mentioned you in
                                  <span className="text-neutral-900">
                                    #onboarding
                                  </span>
                                </span>
                              </div>
                              <p className="text-neutral-500 text-sm leading-5">
                                Please review the updated copy before the design
                                handoff.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="size-10 rounded-2xl bg-neutral-100 text-neutral-900 flex justify-center items-center">
                              <MessageSquareText className="size-4" />
                            </div>
                            <div className="flex flex-col">
                              <span className="font-medium text-sm leading-5">
                                New comment
                              </span>
                              <span className="text-neutral-500 text-sm leading-5">
                                2 minutes ago
                              </span>
                            </div>
                          </div>
                          <div>
                            <Badge className="rounded-full bg-neutral-900/10 text-neutral-900">
                              Mentions
                            </Badge>
                          </div>
                          <div className="text-neutral-500 text-sm leading-5">
                            Just now
                          </div>
                          <div className="flex justify-end">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="rounded-full"
                            >
                              View
                            </Button>
                          </div>
                        </div>
                        <div className="grid grid-cols-[1.2fr_2fr_120px_120px_80px] px-6 py-5 items-center gap-4">
                          <div className="flex items-start gap-3">
                            <div className="size-2 rounded-full bg-neutral-900 mt-1" />
                            <div className="flex flex-col gap-1">
                              <div className="flex items-center gap-2">
                                <CheckSquare className="size-4 text-neutral-900" />
                                <span className="font-medium">
                                  Task
                                  <span className="text-neutral-900">
                                    Finalize onboarding flow
                                  </span>
                                  is due today
                                </span>
                              </div>
                              <p className="text-neutral-500 text-sm leading-5">
                                The task has been moved to the top of your
                                priority list.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="size-10 rounded-2xl bg-neutral-100 text-neutral-900 flex justify-center items-center">
                              <CalendarDays className="size-4" />
                            </div>
                            <div className="flex flex-col">
                              <span className="font-medium text-sm leading-5">
                                Deadline reminder
                              </span>
                              <span className="text-neutral-500 text-sm leading-5">
                                1 hour ago
                              </span>
                            </div>
                          </div>
                          <div>
                            <Badge variant="secondary" className="rounded-full">
                              Tasks
                            </Badge>
                          </div>
                          <div className="text-neutral-500 text-sm leading-5">
                            Today
                          </div>
                          <div className="flex justify-end">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="rounded-full"
                            >
                              Open
                            </Button>
                          </div>
                        </div>
                        <div className="grid grid-cols-[1.2fr_2fr_120px_120px_80px] bg-indigo-50/60 px-6 py-5 items-center gap-4">
                          <div className="flex items-start gap-3">
                            <div className="size-2 rounded-full bg-neutral-900 mt-1" />
                            <div className="flex flex-col gap-1">
                              <div className="flex items-center gap-2">
                                <Users className="size-4 text-neutral-900" />
                                <span className="font-medium">
                                  Noah added you to
                                  <span className="text-neutral-900">
                                    Sprint Planning
                                  </span>
                                </span>
                              </div>
                              <p className="text-neutral-500 text-sm leading-5">
                                You now have access to the shared board and
                                timeline.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="size-10 rounded-2xl bg-neutral-100 text-neutral-900 flex justify-center items-center">
                              <FallbackComponent className="size-4" />
                            </div>
                            <div className="flex flex-col">
                              <span className="font-medium text-sm leading-5">
                                Board update
                              </span>
                              <span className="text-neutral-500 text-sm leading-5">
                                Yesterday
                              </span>
                            </div>
                          </div>
                          <div>
                            <Badge className="rounded-full bg-neutral-100 text-neutral-900">
                              Team
                            </Badge>
                          </div>
                          <div className="text-neutral-500 text-sm leading-5">
                            Yesterday
                          </div>
                          <div className="flex justify-end">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="rounded-full"
                            >
                              View
                            </Button>
                          </div>
                        </div>
                        <div className="grid grid-cols-[1.2fr_2fr_120px_120px_80px] px-6 py-5 items-center gap-4">
                          <div className="flex items-start gap-3">
                            <div className="size-2 rounded-full bg-neutral-500/40 mt-1" />
                            <div className="flex flex-col gap-1">
                              <div className="flex items-center gap-2">
                                <BellRing className="size-4 text-neutral-500" />
                                <span className="font-medium">
                                  System maintenance completed successfully
                                </span>
                              </div>
                              <p className="text-neutral-500 text-sm leading-5">
                                All services are running normally with no
                                interruptions.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="size-10 rounded-2xl bg-neutral-100 text-neutral-500 flex justify-center items-center">
                              <ShieldCheck className="size-4" />
                            </div>
                            <div className="flex flex-col">
                              <span className="font-medium text-sm leading-5">
                                System
                              </span>
                              <span className="text-neutral-500 text-sm leading-5">
                                2 days ago
                              </span>
                            </div>
                          </div>
                          <div>
                            <Badge variant="outline" className="rounded-full">
                              System
                            </Badge>
                          </div>
                          <div className="text-neutral-500 text-sm leading-5">
                            2d ago
                          </div>
                          <div className="flex justify-end">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="rounded-full"
                            >
                              Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid flex px-6 py-4 justify-between items-center">
                      <p className="text-neutral-500 text-sm leading-5">
                        Showing 1–4 of 12 notifications
                      </p>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="rounded-full"
                        >
                          Previous
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          className="rounded-full bg-neutral-900 text-neutral-50"
                        >
                          1
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="rounded-full"
                        >
                          2
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="rounded-full"
                        >
                          Next
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                </section>
                <aside className="shrink-0 w-70">
                  <Card className="sticky shadow-sm rounded-3xl border-neutral-200 border-0 border-solid top-8 p-6 gap-4">
                    <CardHeader className="p-0 gap-2">
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-lg leading-7">
                          Activity Timeline
                        </CardTitle>
                        <Badge variant="secondary" className="rounded-full">
                          Live
                        </Badge>
                      </div>
                      <CardDescription>
                        Workspace events in chronological order
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-0 gap-4">
                      <div className="relative flex pl-5 flex-col gap-5">
                        <div className="bg-neutral-200 absolute left-[7px] inset-y-1 w-px" />
                        <div className="relative flex flex-col gap-1">
                          <div className="size-3 rounded-full bg-neutral-900 absolute -left-5.5 top-1" />
                          <span className="font-medium text-sm leading-5">
                            Emma commented on onboarding
                          </span>
                          <span className="text-neutral-500 text-sm leading-5">
                            2 minutes ago
                          </span>
                        </div>
                        <div className="relative flex flex-col gap-1">
                          <div className="size-3 rounded-full bg-neutral-100 absolute -left-5.5 top-1" />
                          <span className="font-medium text-sm leading-5">
                            Noah moved a task to In Progress
                          </span>
                          <span className="text-neutral-500 text-sm leading-5">
                            18 minutes ago
                          </span>
                        </div>
                        <div className="relative flex flex-col gap-1">
                          <div className="size-3 bg-success rounded-full absolute -left-5.5 top-1" />
                          <span className="font-medium text-sm leading-5">
                            Sprint planning completed
                          </span>
                          <span className="text-neutral-500 text-sm leading-5">
                            Today, 10:30 AM
                          </span>
                        </div>
                        <div className="relative flex flex-col gap-1">
                          <div className="size-3 rounded-full bg-neutral-500 absolute -left-5.5 top-1" />
                          <span className="font-medium text-sm leading-5">
                            System backup finished
                          </span>
                          <span className="text-neutral-500 text-sm leading-5">
                            Yesterday, 11:12 PM
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </aside>
              </div>
            </div>
          </main>
    );
}
