import { useEffect } from "react";
import {
  EyeOff,
  Lock,
  Mail,
  Moon,
  MoreHorizontal,
  RefreshCw,
  ShieldCheck,
  Sun,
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
        <div className="min-h-[956px] bg-slate-50 p-8 w-full">
          <div className="relative min-h-[900px] max-w-[1140px] shadow-[0_24px_80px_rgba(15,23,42,0.08)] rounded-3xl bg-white border-neutral-200 border-1 border-solid flex mx-auto w-full overflow-hidden">
            <div className="z-20 absolute right-6 top-6">
              <Button
                variant="ghost"
                size="icon"
                className="shadow-sm backdrop-blur-sm rounded-full bg-white/80 text-neutral-950 border-neutral-200 border-1 border-solid"
              >
                <Sun className="size-4" />
                <Moon className="size-4 hidden" />
              </Button>
            </div>
            <div className="grid grid-cols-2 flex-1">
              <div className="relative bg-[linear-gradient(135deg,#6366F1_0%,#8B5CF6_100%)] text-white flex p-12 justify-center items-center overflow-hidden">
                <div className="bg-white/18 absolute inset-0" />
                <div className="relative max-w-[420px] flex flex-col gap-8 w-full">
                  <div className="flex items-center gap-3">
                    <div className="size-12 ring-1 ring-white/20 rounded-2xl bg-white/15 flex justify-center items-center">
                      <RefreshCw className="size-6" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-2xl leading-8 tracking-tight">
                        SyncBoard
                      </span>
                      <span className="text-white/80 text-sm leading-5">
                        Task management, reimagined
                      </span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h2 className="max-w-sm leading-tight font-semibold text-4xl leading-10 tracking-tight">
                      Manage tasks. Sync your team. Ship faster.
                    </h2>
                    <p className="max-w-md text-white/80 text-sm leading-6">
                      A streamlined workspace for planning, collaborating, and
                      delivering work with clarity.
                    </p>
                  </div>
                  <div className="relative w-full h-90">
                    <div className="shadow-[0_20px_60px_rgba(15,23,42,0.18)] backdrop-blur-md rounded-2xl bg-white/15 border-white/20 border-1 border-solid absolute left-4 top-8 p-4 w-56">
                      <div className="flex justify-between items-center">
                        <div className="rounded-full bg-white/70 w-20 h-2" />
                        <MoreHorizontal className="size-4 text-white/80" />
                      </div>
                      <div className="space-y-3 mt-4">
                        <div className="rounded-xl bg-white/20 p-3">
                          <div className="rounded-full bg-white/80 w-32 h-2" />
                          <div className="rounded-full bg-white/50 mt-2 w-24 h-2" />
                        </div>
                        <div className="rounded-xl bg-white/20 p-3">
                          <div className="rounded-full bg-white/80 w-28 h-2" />
                          <div className="rounded-full bg-white/50 mt-2 w-20 h-2" />
                        </div>
                      </div>
                    </div>
                    <div className="shadow-[0_20px_60px_rgba(15,23,42,0.18)] backdrop-blur-md rounded-2xl bg-white/15 border-white/20 border-1 border-solid absolute right-6 top-24 p-4 w-52">
                      <div className="flex items-center gap-2">
                        <div className="size-2 rounded-full bg-emerald-300" />
                        <span className="font-medium text-white/80 text-xs leading-4">
                          In Progress
                        </span>
                      </div>
                      <div className="space-y-3 mt-4">
                        <div className="rounded-xl bg-white/20 p-3">
                          <div className="rounded-full bg-white/80 w-28 h-2" />
                          <div className="rounded-full bg-white/50 mt-2 w-16 h-2" />
                        </div>
                        <div className="rounded-xl bg-white/20 p-3">
                          <div className="rounded-full bg-white/80 w-24 h-2" />
                          <div className="rounded-full bg-white/50 mt-2 w-20 h-2" />
                        </div>
                      </div>
                    </div>
                    <div className="shadow-[0_20px_60px_rgba(15,23,42,0.18)] backdrop-blur-md rounded-2xl bg-white/15 border-white/20 border-1 border-solid absolute left-16 bottom-8 p-4 w-60">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <div className="size-8 rounded-full bg-white/20" />
                          <div>
                            <div className="rounded-full bg-white/80 w-20 h-2" />
                            <div className="rounded-full bg-white/50 mt-2 w-14 h-2" />
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <div className="size-2 rounded-full bg-white/70" />
                          <div className="size-2 rounded-full bg-white/40" />
                          <div className="size-2 rounded-full bg-white/40" />
                        </div>
                      </div>
                      <div className="flex mt-4 items-center gap-2">
                        <div className="rounded-full bg-white/25 flex-1 h-2" />
                        <div className="rounded-full bg-white/70 w-16 h-2" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-white/75 text-sm leading-5 flex mt-auto items-center gap-3">
                  <ShieldCheck className="size-4" />
                  <span>Secure access for teams of every size</span>
                </div>
              </div>
              <div className="bg-white flex p-12 justify-center items-center">
                <Card className="max-w-[440px] shadow-[0_18px_50px_rgba(15,23,42,0.08)] rounded-2xl border-neutral-200 border-0 border-solid p-8 gap-6 w-full">
                  <CardHeader className="p-0 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-xl bg-neutral-900 text-neutral-50 flex justify-center items-center">
                        <RefreshCw className="size-5" />
                      </div>
                      <span className="font-semibold text-lg leading-7 tracking-tight">
                        SyncBoard
                      </span>
                    </div>
                    <div className="space-y-2">
                      <CardTitle className="font-semibold text-3xl leading-9 tracking-tight">
                        Welcome back 👋
                      </CardTitle>
                      <CardDescription className="text-neutral-500 text-sm leading-5">
                        Sign in to your account to continue
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0 gap-4">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <div className="relative">
                          <Mail className="pointer-events-none top-1/2 size-4 -translate-y-1/2 text-neutral-500 absolute left-3" />
                          <Input
                            id="email"
                            type="email"
                            placeholder="name@company.com"
                            className="rounded-xl pl-10 h-11"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <div className="relative">
                          <Lock className="pointer-events-none top-1/2 size-4 -translate-y-1/2 text-neutral-500 absolute left-3" />
                          <Input
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            className="rounded-xl px-10 h-11"
                          />
                          <Button
                            variant="ghost"
                            size="icon"
                            className="top-1/2 size-9 -translate-y-1/2 rounded-lg text-neutral-500 absolute right-1"
                          >
                            <EyeOff className="size-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="flex justify-between items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Checkbox id="remember" />
                          <Label
                            htmlFor="remember"
                            className="font-normal text-neutral-500 text-sm leading-5"
                          >
                            Remember me
                          </Label>
                        </div>
                        <a
                          href="#"
                          className="font-medium text-indigo-500 text-sm leading-5"
                        >
                          Forgot password?
                        </a>
                      </div>
                      <Button className="rounded-xl bg-indigo-500 text-white w-full h-11">
                        Log In
                      </Button>
                      <div className="flex py-1 items-center gap-3">
                        <div className="bg-neutral-200 flex-1 h-px" />
                        <span className="uppercase text-neutral-500 text-xs leading-4 tracking-[3.2px]">
                          or continue with
                        </span>
                        <div className="bg-neutral-200 flex-1 h-px" />
                      </div>
                      <Button
                        variant="outline"
                        className="rounded-xl bg-white text-neutral-950 border-neutral-200 border-0 border-solid w-full h-11"
                      >
                        <FallbackComponent className="size-4" />
                        Continue with Google
                      </Button>
                    </div>
                  </CardContent>
                  <CardFooter className="p-0">
                    <div className="text-center text-neutral-500 text-sm leading-5 w-full">
                      Don't have an account?
                      <a href="#" className="font-medium text-indigo-500">
                        Create one
                      </a>
                    </div>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
