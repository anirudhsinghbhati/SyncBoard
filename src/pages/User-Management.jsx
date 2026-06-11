import { useEffect } from "react";
import {
  BarChart3,
  Bell,
  Calendar,
  Check,
  CheckSquare,
  ChevronDown,
  Copy,
  Laptop,
  LayoutDashboard,
  Search,
  Settings,
  Smartphone,
  SunMoon,
  Tablet,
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
      <main className="overflow-y-auto p-8 flex-1">
              <div className="flex justify-between items-end gap-6">
                <div>
                  <h1 className="font-semibold text-3xl leading-9 tracking-tight">
                    Settings
                  </h1>
                  <p className="text-neutral-500 text-sm leading-5 mt-2">
                    Manage your account security and access controls.
                  </p>
                </div>
              </div>
              <div className="overflow-x-auto flex mt-6 pb-1 gap-2">
                <Button
                  variant="ghost"
                  className="rounded-xl text-neutral-500 px-4 h-10"
                >
                  Profile
                </Button>
                <Button
                  variant="ghost"
                  className="rounded-xl text-neutral-500 px-4 h-10"
                >
                  Account
                </Button>
                <Button
                  variant="ghost"
                  className="rounded-xl text-neutral-500 px-4 h-10"
                >
                  Notifications
                </Button>
                <Button
                  variant="ghost"
                  className="rounded-xl text-neutral-500 px-4 h-10"
                >
                  Appearance
                </Button>
                <Button
                  variant="ghost"
                  className="rounded-xl bg-neutral-100 text-neutral-900 px-4 h-10"
                >
                  Security
                </Button>
                <Button
                  variant="ghost"
                  className="rounded-xl text-neutral-500 px-4 h-10"
                >
                  Connected Accounts
                </Button>
              </div>
              <div className="flex mt-6 flex-col gap-6">
                <Card className="shadow-sm rounded-2xl border-neutral-200 border-0 border-solid p-6 gap-4">
                  <CardHeader className="p-0 gap-2">
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle className="text-xl leading-7">{`Password & Authentication`}</CardTitle>
                        <CardDescription>
                          Update your password and review authentication
                          requirements.
                        </CardDescription>
                      </div>
                      <Badge className="rounded-full bg-emerald-500/10 text-emerald-600">
                        Secure
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0 gap-4">
                    <div className="grid gap-4">
                      <div className="grid gap-2">
                        <Label>Current Password</Label>
                        <Input type="password" className="rounded-xl h-11" />
                      </div>
                      <div className="grid gap-2">
                        <Label>New Password</Label>
                        <Input type="password" className="rounded-xl h-11" />
                        <div className="rounded-full bg-neutral-100 w-full h-2 overflow-hidden">
                          <div className="w-[68%] bg-gradient-to-r from-amber-500 via-emerald-500 to-emerald-600 rounded-full h-full" />
                        </div>
                        <div className="text-neutral-500 text-xs leading-4 flex justify-between items-center">
                          <span>Strength: Strong</span>
                          <span>12+ characters recommended</span>
                        </div>
                      </div>
                      <div className="grid gap-2">
                        <Label>Confirm Password</Label>
                        <Input type="password" className="rounded-xl h-11" />
                      </div>
                    </div>
                    <div className="grid rounded-2xl bg-neutral-100/30 border-neutral-200 border-1 border-solid mt-4 p-4 gap-3">
                      <div className="text-sm leading-5 flex items-center gap-2">
                        <Check className="size-4 text-emerald-600" />
                        At least 12 characters
                      </div>
                      <div className="text-sm leading-5 flex items-center gap-2">
                        <Check className="size-4 text-emerald-600" />
                        Includes uppercase and lowercase letters
                      </div>
                      <div className="text-sm leading-5 flex items-center gap-2">
                        <Check className="size-4 text-emerald-600" />
                        Contains a number or symbol
                      </div>
                      <div className="text-sm leading-5 flex items-center gap-2">
                        <Check className="size-4 text-emerald-600" />
                        Not used on another account
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-0 gap-2">
                    <Button className="rounded-xl bg-neutral-900 text-neutral-50 px-5 h-11">
                      Update Password
                    </Button>
                  </CardFooter>
                </Card>
                <Card className="shadow-sm rounded-2xl border-neutral-200 border-0 border-solid p-6 gap-4">
                  <CardHeader className="p-0 gap-2">
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle className="text-xl leading-7">
                          Two-Factor Authentication
                        </CardTitle>
                        <CardDescription>
                          Protect your account with an authenticator app and
                          backup codes.
                        </CardDescription>
                      </div>
                      <Badge className="rounded-full bg-emerald-500/10 text-emerald-600">
                        Enabled
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0 gap-4">
                    <div className="grid gap-6">
                      <div className="rounded-2xl bg-white border-neutral-200 border-1 border-solid flex p-4 flex-col items-center gap-3">
                        <div className="size-40 rounded-2xl bg-neutral-100/40 border-neutral-200 border-1 border-dashed flex justify-center items-center">
                          <div className="grid grid-cols-6 gap-1">
                            <div className="size-4 rounded-sm bg-neutral-950/80" />
                            <div className="size-4 rounded-sm bg-neutral-950/20" />
                            <div className="size-4 rounded-sm bg-neutral-950/80" />
                            <div className="size-4 rounded-sm bg-neutral-950/20" />
                            <div className="size-4 rounded-sm bg-neutral-950/80" />
                            <div className="size-4 rounded-sm bg-neutral-950/20" />
                            <div className="size-4 rounded-sm bg-neutral-950/20" />
                            <div className="size-4 rounded-sm bg-neutral-950/80" />
                            <div className="size-4 rounded-sm bg-neutral-950/20" />
                            <div className="size-4 rounded-sm bg-neutral-950/80" />
                            <div className="size-4 rounded-sm bg-neutral-950/20" />
                            <div className="size-4 rounded-sm bg-neutral-950/80" />
                            <div className="size-4 rounded-sm bg-neutral-950/80" />
                            <div className="size-4 rounded-sm bg-neutral-950/20" />
                            <div className="size-4 rounded-sm bg-neutral-950/80" />
                            <div className="size-4 rounded-sm bg-neutral-950/20" />
                            <div className="size-4 rounded-sm bg-neutral-950/80" />
                            <div className="size-4 rounded-sm bg-neutral-950/20" />
                          </div>
                        </div>
                        <p className="text-center text-neutral-500 text-xs leading-4">
                          Scan this QR code with your authenticator app
                        </p>
                      </div>
                      <div className="grid gap-4">
                        <div className="grid gap-2">
                          <Label>6-digit verification code</Label>
                          <Input
                            className="rounded-xl tracking-[5.6px] h-11"
                            placeholder="••••••"
                          />
                        </div>
                        <div className="rounded-2xl bg-neutral-100/30 border-neutral-200 border-1 border-solid p-4">
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="font-medium text-sm leading-5">
                                Backup Codes
                              </p>
                              <p className="text-neutral-500 text-xs leading-4">
                                Store these codes in a safe place.
                              </p>
                            </div>
                            <Button
                              variant="link"
                              className="text-neutral-900 p-0 h-auto"
                            >
                              Regenerate
                            </Button>
                          </div>
                          <div className="grid mt-3 gap-2">
                            <div className="font-mono rounded-xl bg-white text-neutral-500 text-sm leading-5 border-neutral-200 border-1 border-solid px-3 py-2">
                              ABCD-1234
                            </div>
                            <div className="font-mono rounded-xl bg-white text-neutral-500 text-sm leading-5 border-neutral-200 border-1 border-solid px-3 py-2">
                              EFGH-5678
                            </div>
                            <div className="font-mono rounded-xl bg-white text-neutral-500 text-sm leading-5 border-neutral-200 border-1 border-solid px-3 py-2">
                              IJKL-9012
                            </div>
                            <div className="font-mono rounded-xl bg-white text-neutral-500 text-sm leading-5 border-neutral-200 border-1 border-solid px-3 py-2">
                              MNOP-3456
                            </div>
                          </div>
                        </div>
                        <div className="rounded-2xl bg-[#e7000b]/5 border-[#e7000b]/20 border-1 border-solid flex p-4 justify-between items-center">
                          <div>
                            <p className="font-medium text-[#e7000b] text-sm leading-5">
                              Disable 2FA
                            </p>
                            <p className="text-neutral-500 text-xs leading-4">
                              This will reduce account protection and is not
                              recommended.
                            </p>
                          </div>
                          <Switch />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="shadow-sm rounded-2xl border-neutral-200 border-0 border-solid p-6 gap-4">
                  <CardHeader className="p-0 gap-2">
                    <CardTitle className="text-xl leading-7">
                      Active Login Sessions
                    </CardTitle>
                    <CardDescription>
                      Review devices currently signed in to your account.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-0 gap-0">
                    <div className="rounded-2xl border-neutral-200 border-1 border-solid overflow-hidden">
                      <div className="grid grid-cols-[1.1fr_1.2fr_1fr_1fr_1fr_0.8fr] font-medium bg-neutral-100/40 text-neutral-500 text-xs leading-4 border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid px-4 py-3 gap-4">
                        <div>Device</div>
                        <div>Browser / OS</div>
                        <div>IP Address</div>
                        <div>Location</div>
                        <div>Last Active</div>
                        <div>Action</div>
                      </div>
                      <div className="grid grid-cols-[1.1fr_1.2fr_1fr_1fr_1fr_0.8fr] text-sm leading-5 border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid p-4 items-center gap-4">
                        <div className="flex items-center gap-3">
                          <div className="size-9 rounded-xl bg-neutral-100 text-neutral-900 flex justify-center items-center">
                            <Laptop className="size-4" />
                          </div>
                          <div>
                            <p className="font-medium">MacBook Pro</p>
                            <p className="text-neutral-500 text-xs leading-4">
                              Current device
                            </p>
                          </div>
                        </div>
                        <div>Chrome · macOS</div>
                        <div className="font-mono text-neutral-500 text-xs leading-4">
                          192.168.1.24
                        </div>
                        <div>San Francisco, US</div>
                        <div>Just now</div>
                        <div>
                          <Badge className="rounded-full bg-emerald-500/10 text-emerald-600">
                            Current Session
                          </Badge>
                        </div>
                      </div>
                      <div className="grid grid-cols-[1.1fr_1.2fr_1fr_1fr_1fr_0.8fr] text-sm leading-5 border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid p-4 items-center gap-4">
                        <div className="flex items-center gap-3">
                          <div className="size-9 rounded-xl bg-neutral-100 text-neutral-500 flex justify-center items-center">
                            <Smartphone className="size-4" />
                          </div>
                          <div>
                            <p className="font-medium">iPhone 15</p>
                            <p className="text-neutral-500 text-xs leading-4">
                              Mobile app
                            </p>
                          </div>
                        </div>
                        <div>Safari · iOS</div>
                        <div className="font-mono text-neutral-500 text-xs leading-4">
                          10.0.0.18
                        </div>
                        <div>New York, US</div>
                        <div>12 min ago</div>
                        <div>
                          <Button
                            variant="link"
                            className="text-[#e7000b] p-0 h-auto"
                          >
                            Revoke
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-[1.1fr_1.2fr_1fr_1fr_1fr_0.8fr] text-sm leading-5 p-4 items-center gap-4">
                        <div className="flex items-center gap-3">
                          <div className="size-9 rounded-xl bg-neutral-100 text-neutral-500 flex justify-center items-center">
                            <Tablet className="size-4" />
                          </div>
                          <div>
                            <p className="font-medium">iPad Air</p>
                            <p className="text-neutral-500 text-xs leading-4">
                              Tablet browser
                            </p>
                          </div>
                        </div>
                        <div>Firefox · iPadOS</div>
                        <div className="font-mono text-neutral-500 text-xs leading-4">
                          172.16.4.9
                        </div>
                        <div>Chicago, US</div>
                        <div>2 hours ago</div>
                        <div>
                          <Button
                            variant="link"
                            className="text-[#e7000b] p-0 h-auto"
                          >
                            Revoke
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-0 gap-2">
                    <Button
                      variant="outline"
                      className="rounded-xl text-[#e7000b] border-[#e7000b]/30 border-0 border-solid h-11"
                    >
                      Revoke All Other Sessions
                    </Button>
                  </CardFooter>
                </Card>
                <Card className="shadow-sm rounded-2xl border-neutral-200 border-0 border-solid p-6 gap-4">
                  <CardHeader className="p-0 gap-2">
                    <CardTitle className="text-xl leading-7">{`API Keys & Access Tokens`}</CardTitle>
                    <CardDescription>
                      Manage programmatic access to your workspace.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-0 gap-0">
                    <div className="rounded-2xl border-neutral-200 border-1 border-solid overflow-hidden">
                      <div className="grid grid-cols-[1fr_1.2fr_0.9fr_0.9fr_1fr_0.6fr] font-medium bg-neutral-100/40 text-neutral-500 text-xs leading-4 border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid px-4 py-3 gap-4">
                        <div>Name</div>
                        <div>Token</div>
                        <div>Created</div>
                        <div>Last Used</div>
                        <div>Scopes</div>
                        <div>Action</div>
                      </div>
                      <div className="grid grid-cols-[1fr_1.2fr_0.9fr_0.9fr_1fr_0.6fr] text-sm leading-5 border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid p-4 items-center gap-4">
                        <div className="font-medium">Production API Key</div>
                        <div className="font-mono text-neutral-500 text-xs leading-4 flex items-center gap-2">
                          <span>sk_live_••••••••••••••••</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 rounded-lg"
                          >
                            <Copy className="size-4" />
                          </Button>
                        </div>
                        <div>Jul 12, 2025</div>
                        <div>2 days ago</div>
                        <div>
                          <Badge variant="secondary" className="rounded-full">
                            read:tasks
                          </Badge>
                        </div>
                        <div>
                          <Button
                            variant="link"
                            className="text-[#e7000b] p-0 h-auto"
                          >
                            Revoke
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-[1fr_1.2fr_0.9fr_0.9fr_1fr_0.6fr] text-sm leading-5 p-4 items-center gap-4">
                        <div className="font-medium">Automation Token</div>
                        <div className="font-mono text-neutral-500 text-xs leading-4 flex items-center gap-2">
                          <span>tk_auto_••••••••••••••••</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 rounded-lg"
                          >
                            <Copy className="size-4" />
                          </Button>
                        </div>
                        <div>Aug 01, 2025</div>
                        <div>Just now</div>
                        <div>
                          <Badge variant="secondary" className="rounded-full">
                            write:boards
                          </Badge>
                        </div>
                        <div>
                          <Button
                            variant="link"
                            className="text-[#e7000b] p-0 h-auto"
                          >
                            Revoke
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-0 gap-2">
                    <Button className="rounded-xl bg-neutral-900 text-neutral-50 px-5 h-11">
                      + Generate New API Key
                    </Button>
                  </CardFooter>
                </Card>
                <Card className="shadow-sm rounded-2xl border-neutral-200 border-0 border-solid p-6 gap-4">
                  <CardHeader className="p-0 gap-2">
                    <CardTitle className="text-xl leading-7">
                      Security Preferences
                    </CardTitle>
                    <CardDescription>
                      Fine-tune alerts and automatic protections for your
                      account.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-0 gap-4">
                    <div className="grid gap-4">
                      <div className="rounded-2xl bg-white border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                        <div>
                          <p className="font-medium text-sm leading-5">
                            Login Notifications via Email
                          </p>
                          <p className="text-neutral-500 text-xs leading-4">
                            Receive an email whenever a new device signs in.
                          </p>
                        </div>
                        <Switch defaultChecked={true} />
                      </div>
                      <div className="rounded-2xl bg-white border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                        <div>
                          <p className="font-medium text-sm leading-5">
                            Suspicious Activity Alerts
                          </p>
                          <p className="text-neutral-500 text-xs leading-4">
                            Get notified when unusual login behavior is
                            detected.
                          </p>
                        </div>
                        <Switch defaultChecked={true} />
                      </div>
                      <div className="rounded-2xl bg-white border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                        <div>
                          <p className="font-medium text-sm leading-5">
                            Require 2FA for Admin Actions
                          </p>
                          <p className="text-neutral-500 text-xs leading-4">
                            Prompt for a second factor before sensitive changes.
                          </p>
                        </div>
                        <Switch defaultChecked={true} />
                      </div>
                      <div className="rounded-2xl bg-white border-neutral-200 border-1 border-solid flex p-4 justify-between items-center">
                        <div>
                          <p className="font-medium text-sm leading-5">
                            Auto-logout after 30 min inactivity
                          </p>
                          <p className="text-neutral-500 text-xs leading-4">
                            Automatically sign out inactive sessions to reduce
                            risk.
                          </p>
                        </div>
                        <Switch />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="shadow-sm rounded-2xl border-[#e7000b]/30 border-0 border-solid p-6 gap-4">
                  <CardHeader className="p-0 gap-2">
                    <CardTitle className="text-[#e7000b] text-xl leading-7">
                      Danger Zone
                    </CardTitle>
                    <CardDescription>
                      These actions are irreversible and may affect account
                      access.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-0 gap-4">
                    <div className="grid gap-4">
                      <div className="rounded-2xl bg-[#e7000b]/5 border-[#e7000b]/20 border-1 border-solid p-4">
                        <p className="font-medium text-[#e7000b] text-sm leading-5">
                          Deactivate Account
                        </p>
                        <p className="text-neutral-500 text-xs leading-4 mt-1">
                          Temporarily disable access while preserving your data.
                        </p>
                      </div>
                      <div className="rounded-2xl bg-[#e7000b]/5 border-[#e7000b]/20 border-1 border-solid p-4">
                        <p className="font-medium text-[#e7000b] text-sm leading-5">
                          Delete Account
                        </p>
                        <p className="text-neutral-500 text-xs leading-4 mt-1">
                          Permanently remove your account and all associated
                          data.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-0 gap-3">
                    <Button variant="outline" className="rounded-xl h-11">
                      Deactivate Account
                    </Button>
                    <Button
                      variant="outline"
                      className="rounded-xl text-[#e7000b] border-[#e7000b]/30 border-0 border-solid h-11"
                    >
                      Delete Account
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </main>
    );
}
