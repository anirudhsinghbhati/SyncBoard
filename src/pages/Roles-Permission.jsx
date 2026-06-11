import { useEffect } from "react";
import {
  BarChart3,
  Bell,
  Calendar,
  CheckSquare,
  Copy,
  Crown,
  Eye,
  LayoutDashboard,
  LayoutGrid,
  LogOut,
  PencilLine,
  Plus,
  Settings,
  Shield,
  ShieldPlus,
  SlidersHorizontal,
  User,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
      <main className="bg-neutral-100/30 px-8 py-6 flex-1">
              <div className="grid grid-cols-[260px_minmax(0,1fr)] gap-6">
                <section className="shadow-sm rounded-3xl bg-white border-neutral-200 border-1 border-solid flex p-4 flex-col gap-4">
                  <div className="flex px-2 pt-1 justify-between items-center">
                    <div className="flex items-center gap-2">
                      <Users className="size-4 text-neutral-500" />
                      <span className="font-semibold text-sm leading-5">
                        Roles
                      </span>
                    </div>
                    <Badge variant="outline" className="rounded-full">
                      4 total
                    </Badge>
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="shadow-sm rounded-2xl bg-white border-neutral-200 border-1 border-solid p-4">
                      <div className="flex justify-between items-start gap-3">
                        <div className="flex items-center gap-3">
                          <div className="size-10 rounded-2xl bg-neutral-900/10 text-neutral-900 flex justify-center items-center">
                            <Crown className="size-4" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold">Owner</span>
                              <Badge className="rounded-full bg-neutral-900 text-neutral-50">
                                1
                              </Badge>
                            </div>
                            <p className="text-neutral-500 text-xs leading-4 mt-1">
                              Full control over workspace, billing, and
                              security.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="shadow-sm rounded-2xl bg-indigo-50 border-neutral-900 border-t-0 border-r-0 border-b-0 border-l-4 border-solid p-4">
                      <div className="flex justify-between items-start gap-3">
                        <div className="flex items-center gap-3">
                          <div className="size-10 rounded-2xl bg-neutral-900/10 text-neutral-900 flex justify-center items-center">
                            <Shield className="size-4" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold">Admin</span>
                              <Badge className="rounded-full bg-neutral-900 text-neutral-50">
                                12
                              </Badge>
                            </div>
                            <p className="text-neutral-500 text-xs leading-4 mt-1">
                              Manage tasks, boards, projects, and team settings.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="shadow-sm rounded-2xl bg-white border-neutral-200 border-1 border-solid p-4">
                      <div className="flex justify-between items-start gap-3">
                        <div className="flex items-center gap-3">
                          <div className="size-10 rounded-2xl bg-blue-500/10 text-blue-600 flex justify-center items-center">
                            <User className="size-4" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold">Member</span>
                              <Badge
                                variant="secondary"
                                className="rounded-full"
                              >
                                34
                              </Badge>
                            </div>
                            <p className="text-neutral-500 text-xs leading-4 mt-1">
                              Standard collaboration access for daily work.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="shadow-sm rounded-2xl bg-white border-neutral-200 border-1 border-solid p-4">
                      <div className="flex justify-between items-start gap-3">
                        <div className="flex items-center gap-3">
                          <div className="size-10 rounded-2xl bg-neutral-100 text-neutral-500 flex justify-center items-center">
                            <Eye className="size-4" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold">Viewer</span>
                              <Badge variant="outline" className="rounded-full">
                                18
                              </Badge>
                            </div>
                            <p className="text-neutral-500 text-xs leading-4 mt-1">
                              Read-only access for visibility and reporting.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
                <section className="shadow-sm rounded-3xl bg-white border-neutral-200 border-1 border-solid flex p-6 flex-col gap-4">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <h2 className="font-semibold text-2xl leading-8 tracking-tight">
                          Admin Role
                        </h2>
                        <Badge className="rounded-full bg-neutral-900 text-neutral-50">
                          Indigo
                        </Badge>
                        <Badge variant="secondary" className="rounded-full">
                          12 members
                        </Badge>
                      </div>
                      <p className="text-neutral-500 text-sm leading-5 mt-2">
                        Configure what Admins can do across tasks, boards,
                        projects, and workspace controls.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" className="rounded-2xl gap-2">
                        <Copy className="size-4" />
                        Duplicate
                      </Button>
                      <Button variant="outline" className="rounded-2xl gap-2">
                        <PencilLine className="size-4" />
                        Edit Role
                      </Button>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white border-neutral-200 border-1 border-solid p-4">
                    <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr_1fr_1fr_1fr] font-medium uppercase text-neutral-500 text-xs leading-4 tracking-[3.2px] border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid pb-3 gap-3">
                      <div>Permission</div>
                      <div className="text-center">Owner</div>
                      <div className="text-center">Admin</div>
                      <div className="text-center">Member</div>
                      <div className="text-center">Viewer</div>
                      <div className="text-center">Selected</div>
                      <div className="text-center">Status</div>
                    </div>
                    <div className="flex flex-col">
                      <div className="border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid py-4">
                        <div className="flex justify-between items-center gap-4">
                          <div>
                            <div className="font-medium">Task Management</div>
                            <p className="text-neutral-500 text-sm leading-5">
                              Create, edit, assign, and delete tasks.
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <Switch checked={true} />
                            <Switch checked={true} />
                            <Switch checked={false} />
                            <Switch checked={false} />
                            <Switch checked={true} />
                            <Badge className="rounded-full bg-neutral-900 text-neutral-50">
                              Enabled
                            </Badge>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 mt-4 gap-3">
                          <div className="rounded-2xl bg-neutral-100/40 p-3">
                            <div className="font-medium text-sm leading-5">
                              Create tasks
                            </div>
                            <div className="flex mt-2 items-center gap-2">
                              <Switch checked={true} />
                              <span className="text-neutral-500 text-xs leading-4">
                                Allowed
                              </span>
                            </div>
                          </div>
                          <div className="rounded-2xl bg-neutral-100/40 p-3">
                            <div className="font-medium text-sm leading-5">
                              Edit tasks
                            </div>
                            <div className="flex mt-2 items-center gap-2">
                              <Switch checked={true} />
                              <span className="text-neutral-500 text-xs leading-4">
                                Allowed
                              </span>
                            </div>
                          </div>
                          <div className="rounded-2xl bg-neutral-100/40 p-3">
                            <div className="font-medium text-sm leading-5">
                              Delete tasks
                            </div>
                            <div className="flex mt-2 items-center gap-2">
                              <Switch checked={true} />
                              <span className="text-neutral-500 text-xs leading-4">
                                Allowed
                              </span>
                            </div>
                          </div>
                          <div className="rounded-2xl bg-neutral-100/40 p-3">
                            <div className="font-medium text-sm leading-5">
                              Assign tasks
                            </div>
                            <div className="flex mt-2 items-center gap-2">
                              <Switch checked={true} />
                              <span className="text-neutral-500 text-xs leading-4">
                                Allowed
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid py-4">
                        <div className="flex justify-between items-center gap-4">
                          <div>
                            <div className="font-medium">Board Management</div>
                            <p className="text-neutral-500 text-sm leading-5">
                              Create, edit, archive, and manage boards.
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <Switch checked={true} />
                            <Switch checked={true} />
                            <Switch checked={false} />
                            <Switch checked={false} />
                            <Switch checked={true} />
                            <Badge variant="secondary" className="rounded-full">
                              Partial
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid py-4">
                        <div className="flex justify-between items-center gap-4">
                          <div>
                            <div className="font-medium">
                              Project Management
                            </div>
                            <p className="text-neutral-500 text-sm leading-5">
                              Manage project lifecycle and visibility.
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <Switch checked={true} />
                            <Switch checked={true} />
                            <Switch checked={false} />
                            <Switch checked={false} />
                            <Switch checked={true} />
                            <Badge className="rounded-full bg-neutral-900 text-neutral-50">
                              Enabled
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid py-4">
                        <div className="flex justify-between items-center gap-4">
                          <div>
                            <div className="font-medium">Team Management</div>
                            <p className="text-neutral-500 text-sm leading-5">
                              Invite, remove, and view members.
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <Switch checked={true} />
                            <Switch checked={true} />
                            <Switch checked={false} />
                            <Switch checked={false} />
                            <Switch checked={true} />
                            <Badge className="rounded-full bg-neutral-900 text-neutral-50">
                              Enabled
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid py-4">
                        <div className="flex justify-between items-center gap-4">
                          <div>
                            <div className="font-medium">Analytics</div>
                            <p className="text-neutral-500 text-sm leading-5">
                              View and export reports and insights.
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <Switch checked={true} />
                            <Switch checked={true} />
                            <Switch checked={false} />
                            <Switch checked={false} />
                            <Switch checked={true} />
                            <Badge variant="secondary" className="rounded-full">
                              Read only
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="py-4">
                        <div className="flex justify-between items-center gap-4">
                          <div>
                            <div className="font-medium">Admin Panel</div>
                            <p className="text-neutral-500 text-sm leading-5">
                              Access admin tools, users, and billing.
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <Switch checked={true} />
                            <Switch checked={true} />
                            <Switch checked={false} />
                            <Switch checked={false} />
                            <Switch checked={true} />
                            <Badge className="rounded-full bg-neutral-900 text-neutral-50">
                              Enabled
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-neutral-100/20 border-neutral-200 border-1 border-dashed flex p-4 justify-between items-center">
                    <div>
                      <div className="font-medium">Custom Permissions</div>
                      <p className="text-neutral-500 text-sm leading-5">
                        Add exceptions or workspace-specific access rules.
                      </p>
                    </div>
                    <Button variant="outline" className="rounded-2xl gap-2">
                      <Plus className="size-4" />
                      Add Custom Permission
                    </Button>
                  </div>
                  <div className="flex pt-2 justify-end items-center gap-3">
                    <Button variant="outline" className="rounded-2xl">
                      Cancel
                    </Button>
                    <Button className="rounded-2xl bg-neutral-900 text-neutral-50">
                      Save Changes
                    </Button>
                  </div>
                </section>
              </div>
            </main>
    );
}
