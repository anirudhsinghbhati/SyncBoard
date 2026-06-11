import { ShieldAlert, Users, Server, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AdminDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="font-semibold text-4xl leading-10 tracking-tight text-neutral-950">
          Admin Dashboard
        </h1>
        <p className="text-neutral-500 text-sm leading-5">
          Workspace administration, system health, and security controls.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Total Active Users</CardTitle>
            <Users className="h-4 w-4 text-neutral-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,248</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">System Status</CardTitle>
            <Server className="h-4 w-4 text-neutral-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">Operational</div>
            <p className="text-xs text-muted-foreground">Uptime 99.98% (last 30d)</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Security Incidents</CardTitle>
            <ShieldAlert className="h-4 w-4 text-neutral-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">0 Pending</div>
            <p className="text-xs text-muted-foreground">All threats neutralized</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Security Policy</CardTitle>
            <ShieldCheck className="h-4 w-4 text-neutral-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-indigo-600">Enforced</div>
            <p className="text-xs text-muted-foreground">MFA & SSO Active</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-lg font-bold text-neutral-950 mb-4">System Alerts</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-50 border border-amber-200">
              <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-amber-800">SSO Certificate Renewal Required</p>
                <p className="text-xs text-amber-600">Expires in 14 days</p>
              </div>
              <Badge variant="secondary" className="bg-amber-100 text-amber-800 hover:bg-amber-100">Warning</Badge>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200">
              <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-emerald-800">Weekly Backup Successful</p>
                <p className="text-xs text-emerald-600">Completed 6 hours ago</p>
              </div>
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">Success</Badge>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-bold text-neutral-950 mb-4">Recent Audit Activity</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm py-2 border-b">
              <div>
                <span className="font-semibold">Alex Morgan</span> changed workspace permissions
              </div>
              <div className="text-xs text-neutral-500">2 mins ago</div>
            </div>
            <div className="flex justify-between items-center text-sm py-2 border-b">
              <div>
                <span className="font-semibold">Emma Watson</span> added to Admin Group
              </div>
              <div className="text-xs text-neutral-500">1 hour ago</div>
            </div>
            <div className="flex justify-between items-center text-sm py-2">
              <div>
                <span className="font-semibold">System</span> rotated database security keys
              </div>
              <div className="text-xs text-neutral-500">Yesterday</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
