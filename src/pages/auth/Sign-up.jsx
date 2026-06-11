import { useEffect } from "react";
import {
  CheckSquare,
  Lock,
  Mail,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Sun,
  User,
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
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { FallbackComponent } from "@/CustomComponents";

export default function App() {
  return (
    <div>
      <div className="bg-white text-neutral-950 w-full h-fit h-fit min-h-screen w-screen min-w-screen max-w-screen overflow-visible">
        <div className="min-h-[956px] bg-white w-full overflow-hidden">
          <div className="grid min-h-[956px] grid-cols-2">
            <div className="relative bg-[linear-gradient(135deg,oklch(0.205_0_0)_0%,oklch(0.45_0.22_275)_45%,oklch(0.55_0.24_290)_100%)] text-white flex p-12 flex-col justify-between overflow-hidden">
              <div className="bg-white/18 absolute inset-0" />
              <div className="relative flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="size-12 shadow-lg backdrop-blur-sm rounded-2xl bg-white/15 flex justify-center items-center">
                    <RefreshCw className="size-6" />
                  </div>
                  <div>
                    <div className="font-semibold text-2xl leading-8 tracking-tight">
                      SyncBoard
                    </div>
                    <div className="text-white/75 text-sm leading-5">
                      Task management
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative max-w-md space-y-6">
                <div className="space-y-3">
                  <div className="inline-flex backdrop-blur-sm rounded-full bg-white/10 text-white/90 text-sm leading-5 border-white/15 border-1 border-solid px-4 py-2 items-center gap-2">
                    <Sparkles className="size-4" />
                    Welcome aboard
                  </div>
                  <h1 className="leading-tight font-semibold text-5xl leading-12 tracking-tight">
                    Start managing tasks with your team in minutes.
                  </h1>
                  <p className="max-w-sm text-white/75 text-base leading-7">
                    Create your workspace, invite teammates, and keep every
                    project moving with a clean, focused workflow.
                  </p>
                </div>
                <div className="relative w-full h-80">
                  <div className="shadow-2xl backdrop-blur-md rounded-3xl bg-white/12 border-white/15 border-1 border-solid absolute left-6 top-8 p-4 w-64">
                    <div className="flex justify-between items-center">
                      <div className="rounded-full bg-white/70 w-20 h-3" />
                      <div className="flex gap-1">
                        <div className="size-2 rounded-full bg-white/60" />
                        <div className="size-2 rounded-full bg-white/40" />
                        <div className="size-2 rounded-full bg-white/30" />
                      </div>
                    </div>
                    <div className="space-y-3 mt-4">
                      <div className="rounded-2xl bg-white/15 p-3">
                        <div className="rounded-full bg-white/70 w-24 h-2" />
                        <div className="rounded-full bg-white/35 mt-2 w-36 h-2" />
                      </div>
                      <div className="rounded-2xl bg-white/15 p-3">
                        <div className="rounded-full bg-white/70 w-20 h-2" />
                        <div className="rounded-full bg-white/35 mt-2 w-28 h-2" />
                      </div>
                    </div>
                  </div>
                  <div className="shadow-2xl backdrop-blur-md rounded-3xl bg-white/12 border-white/15 border-1 border-solid absolute right-8 top-24 p-4 w-56">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-2xl bg-emerald-400/20 text-emerald-100 flex justify-center items-center">
                        <CheckSquare className="size-5" />
                      </div>
                      <div>
                        <div className="rounded-full bg-white/75 w-24 h-2" />
                        <div className="rounded-full bg-white/35 mt-2 w-32 h-2" />
                      </div>
                    </div>
                    <div className="flex mt-4 justify-between items-center">
                      <div className="rounded-full bg-white/45 w-16 h-2" />
                      <div className="rounded-full bg-white/25 w-10 h-2" />
                    </div>
                  </div>
                  <div className="shadow-2xl backdrop-blur-md rounded-3xl bg-white/12 border-white/15 border-1 border-solid absolute left-20 bottom-8 p-4 w-72">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-full bg-white/20" />
                        <div>
                          <div className="rounded-full bg-white/75 w-28 h-2" />
                          <div className="rounded-full bg-white/35 mt-2 w-20 h-2" />
                        </div>
                      </div>
                      <div className="rounded-full bg-white/15 text-white/85 text-xs leading-4 px-3 py-1">
                        In progress
                      </div>
                    </div>
                    <div className="rounded-full bg-white/15 mt-4 w-full h-2">
                      <div className="w-2/3 rounded-full bg-white/70 h-2" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative text-white/70 text-sm leading-5 flex justify-between items-end">
                <div className="space-y-1">
                  <div className="font-medium text-white/90">
                    Trusted by growing product teams
                  </div>
                  <div>Secure, fast, and built for collaboration.</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="size-10 rounded-full bg-white/15" />
                  <div className="size-10 rounded-full bg-white/15" />
                  <div className="size-10 rounded-full bg-white/15" />
                </div>
              </div>
            </div>
            <div className="relative bg-neutral-100/30 flex p-12 justify-center items-center">
              <div className="z-10 absolute right-6 top-6">
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-11 shadow-sm rounded-full bg-white border-neutral-200 border-1 border-solid"
                >
                  <Sun className="size-5" />
                </Button>
              </div>
              <Card className="max-w-[460px] shadow-[0_20px_60px_rgba(15,23,42,0.08)] rounded-3xl border-neutral-200/70 border-0 border-solid p-8 gap-6 w-full">
                <CardHeader className="p-0 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="size-12 shadow-sm rounded-2xl bg-neutral-900 text-neutral-50 flex justify-center items-center">
                      <RefreshCw className="size-6" />
                    </div>
                    <div>
                      <CardTitle className="text-3xl leading-9 tracking-tight">
                        Create your account 🎉
                      </CardTitle>
                      <CardDescription className="text-base leading-6 mt-2">
                        Join SyncBoard and start organizing work with your team.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0 gap-4">
                  <div className="grid gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="full-name">Full Name</Label>
                      <div className="relative">
                        <User className="pointer-events-none top-1/2 size-4 -translate-y-1/2 text-neutral-500 absolute left-3" />
                        <Input
                          id="full-name"
                          placeholder="Alex Morgan"
                          className="rounded-xl pl-10 h-12"
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <div className="relative">
                        <Mail className="pointer-events-none top-1/2 size-4 -translate-y-1/2 text-neutral-500 absolute left-3" />
                        <Input
                          id="email"
                          placeholder="alex@company.com"
                          className="rounded-xl pl-10 h-12"
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Lock className="pointer-events-none top-1/2 size-4 -translate-y-1/2 text-neutral-500 absolute left-3" />
                        <Input
                          id="password"
                          type="password"
                          placeholder="Create a password"
                          className="rounded-xl pl-10 h-12"
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="confirm-password">Confirm Password</Label>
                      <div className="relative">
                        <ShieldCheck className="pointer-events-none top-1/2 size-4 -translate-y-1/2 text-neutral-500 absolute left-3" />
                        <Input
                          id="confirm-password"
                          type="password"
                          placeholder="Repeat your password"
                          className="rounded-xl pl-10 h-12"
                        />
                      </div>
                    </div>
                    <div className="rounded-2xl bg-neutral-100/30 border-neutral-200 border-1 border-solid flex p-4 items-start gap-3">
                      <Checkbox id="terms" className="mt-0.5" />
                      <div className="grid leading-6 gap-1">
                        <Label htmlFor="terms" className="font-medium">
                          I agree to the Terms and Privacy Policy
                        </Label>
                        <p className="text-neutral-500 text-sm leading-5">
                          By creating an account, you accept our workspace
                          policies and data usage terms.
                        </p>
                      </div>
                    </div>
                    <Button className="rounded-xl bg-neutral-900 text-neutral-50 w-full h-12">
                      Create Account
                    </Button>
                    <div className="flex py-1 items-center gap-4">
                      <div className="bg-neutral-200 flex-1 h-px" />
                      <span className="text-neutral-500 text-sm leading-5">
                        or continue with
                      </span>
                      <div className="bg-neutral-200 flex-1 h-px" />
                    </div>
                    <Button
                      variant="outline"
                      className="rounded-xl w-full h-12"
                    >
                      <FallbackComponent className="size-4 mr-2" />
                      Sign up with Google
                    </Button>
                  </div>
                </CardContent>
                <CardFooter className="text-neutral-500 text-sm leading-5 p-0 justify-center gap-2">
                  <span>Already have an account?</span>
                  <a
                    href="#"
                    className="underline-offset-4 font-medium text-neutral-950"
                  >
                    Log in
                  </a>
                </CardFooter>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
