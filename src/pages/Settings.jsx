import { useEffect } from "react";
import {
  AtSign,
  BarChart3,
  Bell,
  Briefcase,
  Calendar,
  CheckSquare,
  ChevronDown,
  Globe,
  LayoutDashboard,
  LogOut,
  Plus,
  Search,
  Settings,
  SunMoon,
  Upload,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
      <main className="p-8 flex-1 overflow-auto">
              <div className="max-w-[860px] flex mx-auto flex-col gap-6">
                <div className="flex justify-between items-end gap-4">
                  <div className="flex flex-col gap-2">
                    <h1 className="font-semibold text-3xl leading-9 tracking-tight">
                      Settings
                    </h1>
                    <p className="text-neutral-500 text-sm leading-5">
                      Manage your profile and workspace preferences
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="ghost"
                    className="rounded-full bg-neutral-900/10 text-neutral-900 px-4 h-10"
                  >
                    Profile
                  </Button>
                  <Button
                    variant="ghost"
                    className="rounded-full text-neutral-500 px-4 h-10"
                  >
                    Account
                  </Button>
                  <Button
                    variant="ghost"
                    className="rounded-full text-neutral-500 px-4 h-10"
                  >
                    Notifications
                  </Button>
                  <Button
                    variant="ghost"
                    className="rounded-full text-neutral-500 px-4 h-10"
                  >
                    Appearance
                  </Button>
                  <Button
                    variant="ghost"
                    className="rounded-full text-neutral-500 px-4 h-10"
                  >
                    Security
                  </Button>
                  <Button
                    variant="ghost"
                    className="rounded-full text-neutral-500 px-4 h-10"
                  >
                    Connected Accounts
                  </Button>
                </div>
                <Card className="shadow-sm rounded-3xl border-neutral-200 border-0 border-solid p-6 gap-6">
                  <CardHeader className="p-0 gap-2">
                    <CardTitle className="text-xl leading-7">Profile</CardTitle>
                    <CardDescription>
                      Update your personal details and public profile
                      information.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex p-0 flex-col gap-6">
                    <div className="rounded-2xl bg-neutral-100/30 border-neutral-200 border-1 border-dashed flex p-4 items-center gap-5">
                      <div className="size-24 ring-4 ring-background rounded-full overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU0OTIzNzc3fDA&ixlib=rb-4.1.0&q=80&w=400"
                          alt="Profile avatar"
                          className="object-cover w-full h-full"
                          data-photoid="xQw8mQ8mQ8mQ8mQ"
                          data-authorname="Ayo Ogunseinde"
                          data-authorurl="https://unsplash.com/@ayoogunseinde"
                          data-blurhash="L6PZ%2F%2F%2F%2F%2F%2F%2F%2F"
                        />
                      </div>
                      <div className="flex flex-col flex-1 gap-2">
                        <div className="flex flex-wrap items-center gap-3">
                          <Button className="rounded-2xl bg-neutral-900 text-neutral-50 px-4 h-10">
                            <Upload className="size-4" />
                            Upload new
                          </Button>
                          <Button
                            variant="ghost"
                            className="rounded-2xl text-neutral-500 px-4 h-10"
                          >
                            Remove
                          </Button>
                        </div>
                        <p className="text-neutral-500 text-sm leading-5">
                          PNG, JPG or GIF. Recommended size 512×512. Max file
                          size 5MB.
                        </p>
                      </div>
                    </div>
                    <div className="grid gap-6">
                      <div className="grid gap-4">
                        <h3 className="font-semibold text-base leading-6">
                          Personal Information
                        </h3>
                        <div className="grid gap-4">
                          <div className="grid gap-2">
                            <Label>Full Name</Label>
                            <Input
                              className="rounded-2xl h-11"
                              defaultValue="Alex Morgan"
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label>Display Name</Label>
                            <Input
                              className="rounded-2xl h-11"
                              defaultValue="Alex"
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label>Email</Label>
                            <Input
                              className="rounded-2xl h-11"
                              defaultValue="alex@syncboard.app"
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label>Job Title</Label>
                            <Input
                              className="rounded-2xl h-11"
                              defaultValue="Product Manager"
                            />
                          </div>
                        </div>
                        <div className="grid gap-2">
                          <Label>Bio</Label>
                          <Textarea
                            className="min-h-[120px] rounded-2xl"
                            defaultValue="Product-minded builder focused on shipping thoughtful task management experiences."
                          />
                        </div>
                      </div>
                      <div className="grid gap-4">
                        <h3 className="font-semibold text-base leading-6">
                          Social Links
                        </h3>
                        <div className="grid gap-4">
                          <div className="grid gap-2">
                            <Label>Website</Label>
                            <div className="relative">
                              <Globe className="pointer-events-none top-1/2 size-4 -translate-y-1/2 text-neutral-500 absolute left-4" />
                              <Input
                                className="rounded-2xl pl-11 h-11"
                                defaultValue="https://alexmorgan.design"
                              />
                            </div>
                          </div>
                          <div className="grid gap-2">
                            <Label>Twitter/X</Label>
                            <div className="relative">
                              <AtSign className="pointer-events-none top-1/2 size-4 -translate-y-1/2 text-neutral-500 absolute left-4" />
                              <Input
                                className="rounded-2xl pl-11 h-11"
                                defaultValue="@alexmorgan"
                              />
                            </div>
                          </div>
                          <div className="grid gap-2">
                            <Label>LinkedIn</Label>
                            <div className="relative">
                              <Briefcase className="pointer-events-none top-1/2 size-4 -translate-y-1/2 text-neutral-500 absolute left-4" />
                              <Input
                                className="rounded-2xl pl-11 h-11"
                                defaultValue="linkedin.com/in/alexmorgan"
                              />
                            </div>
                          </div>
                          <div className="grid gap-2">
                            <Label>GitHub</Label>
                            <div className="relative">
                              <FallbackComponent className="pointer-events-none top-1/2 size-4 -translate-y-1/2 text-neutral-500 absolute left-4" />
                              <Input
                                className="rounded-2xl pl-11 h-11"
                                defaultValue="github.com/alexmorgan"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="grid gap-4">
                        <h3 className="font-semibold text-base leading-6">
                          Preferences
                        </h3>
                        <div className="grid gap-4">
                          <div className="grid gap-2">
                            <Label>Timezone</Label>
                            <Select>
                              <SelectTrigger className="rounded-2xl h-11">
                                <SelectValue placeholder="Select timezone" />
                              </SelectTrigger>
                            </Select>
                          </div>
                          <div className="grid gap-2">
                            <Label>Language</Label>
                            <Select>
                              <SelectTrigger className="rounded-2xl h-11">
                                <SelectValue placeholder="English" />
                              </SelectTrigger>
                            </Select>
                          </div>
                          <div className="grid gap-2">
                            <Label>Date Format</Label>
                            <Select>
                              <SelectTrigger className="rounded-2xl h-11">
                                <SelectValue placeholder="MM/DD/YYYY" />
                              </SelectTrigger>
                            </Select>
                          </div>
                        </div>
                      </div>
                      <div className="grid gap-4">
                        <h3 className="font-semibold text-base leading-6">
                          Account Customization
                        </h3>
                        <div className="rounded-2xl bg-neutral-100/20 border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                          <div className="flex flex-col gap-1">
                            <span className="font-medium">
                              Profile visibility
                            </span>
                            <span className="text-neutral-500 text-sm leading-5">
                              Allow teammates to view your profile details.
                            </span>
                          </div>
                          <Switch checked={true} />
                        </div>
                        <div className="rounded-2xl bg-neutral-100/20 border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                          <div className="flex flex-col gap-1">
                            <span className="font-medium">Activity status</span>
                            <span className="text-neutral-500 text-sm leading-5">
                              Show when you are active in SyncBoard.
                            </span>
                          </div>
                          <Switch checked={true} />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="sticky bg-white border-neutral-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid flex bottom-0 px-0 pt-6 pb-0 justify-between items-center gap-3">
                    <Button variant="outline" className="rounded-2xl px-5 h-11">
                      Cancel
                    </Button>
                    <Button className="rounded-2xl bg-neutral-900 text-neutral-50 px-5 h-11">
                      Save Changes
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </main>
    );
}
