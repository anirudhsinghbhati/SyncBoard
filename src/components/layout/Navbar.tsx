import { Bell, Plus, Search, SunMedium, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="bg-white border-neutral-200 border-t-0 border-r-0 border-b-1 border-l-0 border-solid flex px-8 py-4 justify-between items-center h-19 shrink-0 shadow-sm">
      <div className="relative w-130 flex items-center">
        <Search className="absolute left-4 size-4 text-neutral-500 pointer-events-none" />
        <input
          className="w-full pl-11 pr-4 py-2 text-sm leading-5 rounded-full bg-slate-50 border-neutral-200 border-1 border-solid focus:outline-none focus:ring-1 focus:ring-neutral-900"
          placeholder="Search tasks, boards, members..."
        />
      </div>

      <div className="flex items-center gap-4">
        <Button className="rounded-full bg-neutral-900 text-neutral-50 text-sm font-medium px-5 py-3 h-11 gap-2 hover:bg-neutral-800">
          <Plus className="size-4" />
          Quick Add
        </Button>

        <button className="relative size-11 shadow-sm rounded-full bg-white text-neutral-950 border-neutral-200 border-1 border-solid flex justify-center items-center hover:bg-neutral-50">
          <Bell className="size-4" />
          <span className="size-2 rounded-full bg-red-500 absolute right-2 top-2" />
        </button>

        <button className="size-11 shadow-sm rounded-full bg-white text-neutral-950 border-neutral-200 border-1 border-solid flex justify-center items-center hover:bg-neutral-50">
          <SunMedium className="size-4" />
        </button>

        <button className="shadow-sm rounded-full bg-white border-neutral-200 border-1 border-solid flex pl-1 pr-2 py-1 items-center gap-2 hover:bg-neutral-50">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTAzMTh8MHwxfHNlYXJjaHwxfHx3b21hbnxlbnwxfHx8fDE3NTQ5MjM3Nzd8MA&ixlib=rb-4.1.0&q=80&w=400"
            alt="User profile"
            className="size-8 object-cover rounded-full"
          />
          <ChevronDown className="size-4 text-neutral-500" />
        </button>
      </div>
    </header>
  );
}
