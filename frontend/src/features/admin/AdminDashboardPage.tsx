import { useQuery } from "@tanstack/react-query";
import { Activity, MoreVertical, ScanLine, Server, TrendingDown, TrendingUp, Users } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { api } from "@/services/api";

export default function AdminDashboardPage() {
  const { token, user } = useAuth();

  const { data, error } = useQuery({
    queryKey: ["admin-summary"],
    queryFn: () => api.getAdminSummary(token ?? ""),
    enabled: !!token,
  });

  const stats = [
    { icon: Users, label: "Total Users", value: data?.stats.total_users ?? 0, change: "Registered accounts", up: true },
    { icon: ScanLine, label: "Total Scans", value: data?.stats.total_scans ?? 0, change: "Saved crop scans", up: true },
    { icon: Activity, label: "API Uptime", value: data?.stats.api_uptime ?? "Booting", change: "Backend health", up: true },
    {
      icon: Server,
      label: "Model Accuracy",
      value: `${(data?.stats.model_accuracy ?? 0).toFixed(1)}%`,
      change: "Based on saved predictions",
      up: (data?.stats.model_accuracy ?? 0) > 0,
    },
  ];

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container py-8">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-3xl font-bold">Admin Panel</h1>
            <p className="mt-1 text-muted-foreground">System overview and management for {user?.full_name}.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm">System Health</Button>
            <Button size="sm">Manage Platform</Button>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-2xl border border-destructive/20 bg-destructive/10 px-5 py-4 text-sm text-destructive">
            {error instanceof Error ? error.message : "Unable to load admin summary"}
          </div>
        )}

        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-5">
                <div className="mb-3 flex items-center justify-between">
                  <stat.icon className="h-5 w-5 text-primary" />
                  <span className={`flex items-center gap-1 text-xs ${stat.up ? "text-primary" : "text-destructive"}`}>
                    {stat.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {stat.change}
                  </span>
                </div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mb-8 grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Platform Usage</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={data?.usage_data ?? []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(150 15% 88%)" />
                  <XAxis dataKey="day" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Area type="monotone" dataKey="scans" fill="hsl(152 60% 36% / 0.15)" stroke="hsl(152 60% 36%)" strokeWidth={2} name="Scans" />
                  <Area type="monotone" dataKey="users" fill="hsl(45 80% 55% / 0.15)" stroke="hsl(45 80% 55%)" strokeWidth={2} name="Active Users" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Top Detected Diseases</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {(data?.top_diseases ?? []).length === 0 ? (
                <div className="rounded-xl bg-muted/50 p-5 text-sm text-muted-foreground">No completed disease predictions yet.</div>
              ) : (
                (data?.top_diseases ?? []).map((disease, index) => (
                  <div key={disease.name} className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                    <div className="flex items-center gap-3">
                      <span className="w-5 text-xs font-bold text-muted-foreground">{index + 1}</span>
                      <span className="text-sm font-medium">{disease.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold">{disease.count}</span>
                      {disease.trend === "up" ? (
                        <TrendingUp className="h-3 w-3 text-destructive" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-primary" />
                      )}
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">Recent Users</CardTitle>
              <Button variant="outline" size="sm">Latest Activity</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-2 py-3 text-left font-medium text-muted-foreground">User</th>
                    <th className="px-2 py-3 text-left font-medium text-muted-foreground">Scans</th>
                    <th className="px-2 py-3 text-left font-medium text-muted-foreground">Status</th>
                    <th className="px-2 py-3 text-left font-medium text-muted-foreground">Joined</th>
                    <th className="px-2 py-3 text-right"></th>
                  </tr>
                </thead>
                <tbody>
                  {(data?.users ?? []).length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-2 py-6 text-center text-muted-foreground">
                        User records will appear here as people sign up.
                      </td>
                    </tr>
                  ) : (
                    (data?.users ?? []).map((account) => (
                      <tr key={account.email} className="border-b border-border/50 transition-colors hover:bg-muted/30">
                        <td className="px-2 py-3">
                          <div className="font-medium">{account.name}</div>
                          <div className="text-xs text-muted-foreground">{account.email}</div>
                        </td>
                        <td className="px-2 py-3 font-semibold">{account.scans}</td>
                        <td className="px-2 py-3">
                          <Badge variant={account.status === "Active" ? "default" : "secondary"}>{account.status}</Badge>
                        </td>
                        <td className="px-2 py-3 text-muted-foreground">{account.joined}</td>
                        <td className="px-2 py-3 text-right">
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
