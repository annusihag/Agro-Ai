import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, ScanLine, Activity, Server, MoreVertical, TrendingUp, TrendingDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

const usageData = [
  { day: "Mon", scans: 145, users: 32 },
  { day: "Tue", scans: 198, users: 45 },
  { day: "Wed", scans: 167, users: 38 },
  { day: "Thu", scans: 234, users: 52 },
  { day: "Fri", scans: 210, users: 48 },
  { day: "Sat", scans: 89, users: 22 },
  { day: "Sun", scans: 76, users: 18 },
];

const users = [
  { name: "Rajesh Kumar", email: "rajesh@mail.com", scans: 45, status: "Active", joined: "Mar 2026" },
  { name: "Priya Singh", email: "priya@mail.com", scans: 38, status: "Active", joined: "Feb 2026" },
  { name: "Amit Patel", email: "amit@mail.com", scans: 12, status: "Inactive", joined: "Jan 2026" },
  { name: "Sunita Devi", email: "sunita@mail.com", scans: 67, status: "Active", joined: "Mar 2026" },
  { name: "Vikram Reddy", email: "vikram@mail.com", scans: 23, status: "Active", joined: "Feb 2026" },
];

const diseases = [
  { name: "Late Blight", count: 342, trend: "up" },
  { name: "Powdery Mildew", count: 218, trend: "down" },
  { name: "Bacterial Wilt", count: 156, trend: "up" },
  { name: "Leaf Rust", count: 134, trend: "down" },
  { name: "Anthracnose", count: 98, trend: "up" },
];

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold">Admin Panel</h1>
            <p className="text-muted-foreground mt-1">System overview and management</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm">Export Report</Button>
            <Button size="sm">System Settings</Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Users, label: "Total Users", value: "1,247", change: "+18%", up: true },
            { icon: ScanLine, label: "Total Scans", value: "12,489", change: "+24%", up: true },
            { icon: Activity, label: "API Uptime", value: "99.9%", change: "Stable", up: true },
            { icon: Server, label: "Model Accuracy", value: "95.2%", change: "+1.2%", up: true },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <stat.icon className="w-5 h-5 text-primary" />
                  <span className={`text-xs flex items-center gap-1 ${stat.up ? "text-primary" : "text-destructive"}`}>
                    {stat.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {stat.change}
                  </span>
                </div>
                <div className="text-2xl font-display font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Usage Chart */}
          <Card className="lg:col-span-2">
            <CardHeader><CardTitle className="text-lg font-display">Platform Usage</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={usageData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(150, 15%, 88%)" />
                  <XAxis dataKey="day" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Area type="monotone" dataKey="scans" fill="hsl(152, 60%, 36%, 0.15)" stroke="hsl(152, 60%, 36%)" strokeWidth={2} name="Scans" />
                  <Area type="monotone" dataKey="users" fill="hsl(45, 80%, 55%, 0.15)" stroke="hsl(45, 80%, 55%)" strokeWidth={2} name="Active Users" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Top Diseases */}
          <Card>
            <CardHeader><CardTitle className="text-lg font-display">Top Detected Diseases</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {diseases.map((d, i) => (
                <div key={d.name} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-muted-foreground w-5">{i + 1}</span>
                    <span className="text-sm font-medium">{d.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-display font-semibold">{d.count}</span>
                    {d.trend === "up" ? <TrendingUp className="w-3 h-3 text-destructive" /> : <TrendingDown className="w-3 h-3 text-primary" />}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Users Table */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="text-lg font-display">User Management</CardTitle>
              <Button variant="outline" size="sm">View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-2 font-medium text-muted-foreground">User</th>
                    <th className="text-left py-3 px-2 font-medium text-muted-foreground">Scans</th>
                    <th className="text-left py-3 px-2 font-medium text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-2 font-medium text-muted-foreground">Joined</th>
                    <th className="text-right py-3 px-2"></th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.email} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-2">
                        <div className="font-medium">{u.name}</div>
                        <div className="text-xs text-muted-foreground">{u.email}</div>
                      </td>
                      <td className="py-3 px-2 font-display font-semibold">{u.scans}</td>
                      <td className="py-3 px-2">
                        <Badge variant={u.status === "Active" ? "default" : "secondary"}>{u.status}</Badge>
                      </td>
                      <td className="py-3 px-2 text-muted-foreground">{u.joined}</td>
                      <td className="py-3 px-2 text-right">
                        <Button variant="ghost" size="sm"><MoreVertical className="w-4 h-4" /></Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
