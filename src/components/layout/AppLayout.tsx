import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-slate-50 text-neutral-950 flex w-full min-h-screen overflow-visible">
      <Sidebar />
      <div className="min-w-0 flex flex-col flex-1 min-h-screen">
        <Navbar />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
