import { useEffect } from "react";
import {
  BarChart3,
  Bell,
  Calendar,
  CalendarDays,
  CheckSquare,
  ChevronDown,
  CircleDot,
  Clock3,
  Download,
  FileText,
  Flag,
  Image,
  LayoutDashboard,
  MoreHorizontal,
  Pencil,
  Plus,
  Settings,
  Tags,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
    <main className="bg-white flex-1 p-8 flex flex-col">
      <div className="relative shadow-[0_30px_80px_rgba(15,23,42,0.18)] rounded-[28px] bg-neutral-100/40 border-neutral-200 border-1 border-solid flex-1 overflow-hidden min-h-[850px]">
            <img
              src="https://screens-image-components-public.s3.eu-north-1.amazonaws.com/city-navigation-map.png"
              alt="Kanban board background"
              className="object-cover blur-[1px] opacity-35 w-full h-full"
            />
            <div className="backdrop-blur-[6px] bg-white/55 absolute inset-0" />
            <div className="flex absolute inset-0 p-6 justify-center items-center">
              <div className="max-h-[860px] shadow-[0_24px_80px_rgba(15,23,42,0.22)] rounded-2xl bg-white text-neutral-950 border-neutral-200 border-1 border-solid flex flex-col w-180 overflow-hidden">
                <div className="border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid flex p-6 justify-between items-start gap-4">
                  <div className="min-w-0 flex flex-col flex-1 gap-4">
                    <div className="flex items-start gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-2xl leading-8 tracking-tight">
                          Redesign Onboarding Flow
                        </div>
                        <div className="flex mt-2 flex-wrap items-center gap-2">
                          <Button
                            variant="secondary"
                            className="font-medium rounded-full bg-indigo-50 text-indigo-700 text-xs leading-4 px-3 h-8"
                          >
                            In Progress
                            <ChevronDown className="size-3.5 ml-1" />
                          </Button>
                          <Badge className="font-semibold rounded-full bg-red-50 text-red-500 text-xs leading-4 px-3 py-1">
                            High
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-9 rounded-full text-neutral-500"
                  >
                    <X className="size-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-[1.55fr_1fr] flex-1 gap-0 overflow-hidden">
                  <div className="max-h-[680px] overflow-y-auto flex p-6 flex-col gap-6">
                    <section className="flex flex-col gap-3">
                      <div className="flex justify-between items-center">
                        <h3 className="font-semibold text-sm leading-5">
                          Description
                        </h3>
                        <Button
                          variant="ghost"
                          className="rounded-lg text-neutral-500 text-xs leading-4 px-2 h-8"
                        >
                          <Pencil className="size-3.5 mr-2" />
                          Edit
                        </Button>
                      </div>
                      <div className="min-h-[160px] rounded-xl bg-white text-neutral-500 text-sm leading-6 border-neutral-200 border-1 border-solid p-4">
                        <p>
                          Describe the onboarding flow improvements, key UX
                          changes, and any implementation notes. Keep the
                          content concise, actionable, and easy for the team to
                          review.
                        </p>
                      </div>
                    </section>
                    <section className="flex flex-col gap-3">
                      <div className="flex justify-between items-center">
                        <h3 className="font-semibold text-sm leading-5">
                          Attachments
                        </h3>
                        <Button
                          variant="outline"
                          className="rounded-lg text-xs leading-4 px-3 h-8"
                        >
                          <Plus className="size-3.5 mr-2" />
                          Add Attachment
                        </Button>
                      </div>
                      <div className="grid gap-3">
                        <div className="rounded-xl bg-white border-neutral-200 border-1 border-solid flex p-3 items-center gap-3">
                          <div className="size-12 rounded-lg bg-neutral-100 flex justify-center items-center">
                            <FileText className="size-5 text-neutral-500" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="truncate font-medium text-sm leading-5">
                              onboarding-wireframes.pdf
                            </div>
                            <div className="text-neutral-500 text-xs leading-4">
                              2.4 MB
                            </div>
                          </div>
                          <Download className="size-4 text-neutral-500" />
                        </div>
                        <div className="rounded-xl bg-white border-neutral-200 border-1 border-solid flex p-3 items-center gap-3">
                          <div className="size-12 rounded-lg bg-neutral-100 flex justify-center items-center">
                            <Image className="size-5 text-neutral-500" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="truncate font-medium text-sm leading-5">
                              flow-annotations.png
                            </div>
                            <div className="text-neutral-500 text-xs leading-4">
                              1.1 MB
                            </div>
                          </div>
                          <Download className="size-4 text-neutral-500" />
                        </div>
                      </div>
                    </section>
                    <section className="flex flex-col gap-3">
                      <h3 className="font-semibold text-sm leading-5">
                        Comments
                      </h3>
                      <div className="flex flex-col gap-4">
                        <div className="rounded-xl bg-white border-neutral-200 border-1 border-solid flex p-4 gap-3">
                          <Avatar className="size-9">
                            <AvatarImage
                              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGF2YXRhcnxlbnwxfHx8fDE3NTQ5MjM3NzZ8MA&ixlib=rb-4.1.0&q=80&w=400"
                              alt="Avatar"
                              data-photoid="xY1"
                              data-authorname="Toa Heftiba"
                              data-authorurl="https://unsplash.com/@heftiba"
                              data-blurhash="L6PZ%2?"
                            />
                            <AvatarFallback>AR</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="text-sm leading-5 flex items-center gap-2">
                              <span className="font-medium">Ariana</span>
                              <span className="text-neutral-500 text-xs leading-4">
                                2h ago
                              </span>
                            </div>
                            <p className="text-neutral-500 text-sm leading-5 mt-1">
                              The new flow feels much clearer. I’d suggest
                              tightening the spacing on the permission step.
                            </p>
                          </div>
                        </div>
                        <div className="rounded-xl bg-white border-neutral-200 border-1 border-solid flex p-4 gap-3">
                          <Avatar className="size-9">
                            <AvatarImage
                              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxtYW4lMjBhdmF0YXJ8ZW58MXx8fHwxNzU0OTIzNzc2fDA&ixlib=rb-4.1.0&q=80&w=400"
                              alt="Avatar"
                              data-photoid="xY2"
                              data-authorname="Aiony Haust"
                              data-authorurl="https://unsplash.com/@aiony"
                              data-blurhash="L8PZ%2?"
                            />
                            <AvatarFallback>MK</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="text-sm leading-5 flex items-center gap-2">
                              <span className="font-medium">Marcus</span>
                              <span className="text-neutral-500 text-xs leading-4">
                                45m ago
                              </span>
                            </div>
                            <p className="text-neutral-500 text-sm leading-5 mt-1">
                              I’ve added the latest copy updates to the shared
                              doc. Ready for review.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="rounded-xl bg-white border-neutral-200 border-1 border-solid flex p-3 gap-3">
                        <Avatar className="size-9">
                          <AvatarFallback>YO</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="rounded-xl bg-neutral-100/40 text-neutral-500 text-sm leading-5 border-neutral-200 border-1 border-solid p-3">
                            Write a comment...
                          </div>
                        </div>
                        <Button className="font-medium rounded-xl bg-indigo-500 text-white text-sm leading-5 px-4 h-10">
                          Send
                        </Button>
                      </div>
                    </section>
                  </div>
                  <div className="max-h-[680px] overflow-y-auto bg-neutral-100/20 border-neutral-200 border-t-0 border-r-0 border-b-0 border-l-1 border-solid flex p-6 flex-col gap-6">
                    <section className="rounded-2xl bg-white border-neutral-200 border-1 border-solid flex p-4 flex-col gap-4">
                      <div className="flex justify-between items-center">
                        <h3 className="font-semibold text-sm leading-5">
                          Details
                        </h3>
                        <MoreHorizontal className="size-4 text-neutral-500" />
                      </div>
                      <div className="flex flex-col gap-4">
                        <div className="flex justify-between items-center gap-3">
                          <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                            <CalendarDays className="size-4" />
                            Due Date
                          </div>
                          <Button
                            variant="outline"
                            className="rounded-lg text-sm leading-5 px-3 h-9"
                          >
                            Aug 28, 2026
                          </Button>
                        </div>
                        <div className="flex justify-between items-center gap-3">
                          <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                            <Flag className="size-4" />
                            Priority
                          </div>
                          <Button
                            variant="outline"
                            className="rounded-lg text-red-500 text-sm leading-5 px-3 h-9"
                          >
                            High
                            <ChevronDown className="size-3.5 ml-2" />
                          </Button>
                        </div>
                        <div className="flex justify-between items-center gap-3">
                          <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                            <CircleDot className="size-4" />
                            Status
                          </div>
                          <Button
                            variant="outline"
                            className="rounded-lg text-sm leading-5 px-3 h-9"
                          >
                            In Progress
                            <ChevronDown className="size-3.5 ml-2" />
                          </Button>
                        </div>
                        <div className="flex justify-between items-center gap-3">
                          <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                            <Users className="size-4" />
                            Assigned
                          </div>
                          <div className="flex items-center gap-2">
                            <Avatar className="size-8 border-white border-2 border-solid">
                              <AvatarFallback>AL</AvatarFallback>
                            </Avatar>
                            <Avatar className="size-8 border-white border-2 border-solid">
                              <AvatarFallback>JS</AvatarFallback>
                            </Avatar>
                            <Button
                              variant="outline"
                              className="rounded-full text-xs leading-4 px-3 h-8"
                            >
                              + Assign
                            </Button>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="text-neutral-500 text-sm leading-5 flex items-center gap-2">
                            <Tags className="size-4" />
                            Tags
                          </div>
                          <div className="rounded-xl bg-white border-neutral-200 border-1 border-solid flex p-3 flex-wrap gap-2">
                            <Badge
                              variant="secondary"
                              className="rounded-full text-xs leading-4 px-3 py-1"
                            >
                              UX
                            </Badge>
                            <Badge
                              variant="secondary"
                              className="rounded-full text-xs leading-4 px-3 py-1"
                            >
                              Onboarding
                            </Badge>
                            <span className="text-neutral-500 text-sm leading-5">
                              Add tag...
                            </span>
                          </div>
                        </div>
                      </div>
                    </section>
                    <section className="rounded-2xl bg-white border-neutral-200 border-1 border-solid flex p-4 flex-col gap-4">
                      <div className="flex justify-between items-center">
                        <h3 className="font-semibold text-sm leading-5">
                          Activity History
                        </h3>
                        <Clock3 className="size-4 text-neutral-500" />
                      </div>
                      <div className="flex flex-col gap-4">
                        <div className="flex gap-3">
                          <div className="flex flex-col items-center">
                            <Avatar className="size-7">
                              <AvatarFallback>AL</AvatarFallback>
                            </Avatar>
                            <div className="bg-neutral-200 mt-2 w-px h-full" />
                          </div>
                          <div className="pb-4">
                            <div className="text-sm leading-5">
                              <span className="font-medium">Alex</span>changed
                              status to
                              <span className="font-medium text-indigo-600">
                                In Progress
                              </span>
                            </div>
                            <div className="text-neutral-500 text-xs leading-4">
                              2h ago
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <div className="flex flex-col items-center">
                            <Avatar className="size-7">
                              <AvatarFallback>MK</AvatarFallback>
                            </Avatar>
                            <div className="bg-neutral-200 mt-2 w-px h-full" />
                          </div>
                          <div className="pb-4">
                            <div className="text-sm leading-5">
                              <span className="font-medium">Marcus</span>added 2
                              attachments
                            </div>
                            <div className="text-neutral-500 text-xs leading-4">
                              5h ago
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <div className="flex flex-col items-center">
                            <Avatar className="size-7">
                              <AvatarFallback>YO</AvatarFallback>
                            </Avatar>
                          </div>
                          <div>
                            <div className="text-sm leading-5">
                              <span className="font-medium">You</span>updated
                              the description
                            </div>
                            <div className="text-neutral-500 text-xs leading-4">
                              Yesterday
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>
                  </div>
                </div>
                <div className="bg-white border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid flex p-6 justify-between items-center">
                  <Button
                    variant="outline"
                    className="rounded-xl text-red-500 border-red-500 border-0 border-solid px-4"
                  >
                    <Trash2 className="size-4 mr-2" />
                    Delete Task
                  </Button>
                  <Button className="rounded-xl bg-indigo-500 text-white px-5">
                    Save Changes
                  </Button>
                </div>
              </div>
            </div>
          </div>
    </main>
  );
}
