import { useQuery } from "@tanstack/react-query";
import {
  Activity,
  AlertTriangle,
  CheckCircle,
  CloudRain,
  FlaskConical,
  Leaf,
  ScanLine,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { api } from "@/services/api";

const statCards = [
  { key: "total_scans", label: "Total Scans", icon: Activity, color: "text-primary" },
  { key: "healthy_ratio", label: "Healthy Crops", icon: CheckCircle, color: "text-primary" },
  { key: "active_alerts", label: "Active Alerts", icon: AlertTriangle, color: "text-destructive" },
  { key: "yield_forecast", label: "Yield Forecast", icon: TrendingUp, color: "text-secondary" },
] as const;

export default function UserDashboardPage() {
  const { token, user } = useAuth();

  const { data, isLoading, error } = useQuery({
    queryKey: ["dashboard-summary"],
    queryFn: () => api.getDashboardSummary(token ?? ""),
    enabled: !!token,
  });

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container py-8">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="mt-1 text-muted-foreground">
              Welcome back, {user?.full_name}. Monitor crop health activity and saved recommendations.
            </p>
          </div>
          <div className="flex gap-3">
            <Button asChild>
              <Link to="/disease-detection">
                <ScanLine className="mr-2 h-4 w-4" />
                Scan Crop
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/fertilizer">
                <FlaskConical className="mr-2 h-4 w-4" />
                Get Recommendation
              </Link>
            </Button>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-2xl border border-destructive/20 bg-destructive/10 px-5 py-4 text-sm text-destructive">
            {error instanceof Error ? error.message : "Unable to load dashboard summary"}
          </div>
        )}

        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statCards.map((stat) => {
            const rawValue = data?.stats?.[stat.key] ?? 0;
            const displayValue =
              stat.key === "healthy_ratio" || stat.key === "yield_forecast" ? `${Number(rawValue).toFixed(0)}%` : rawValue;

            return (
              <Card key={stat.label}>
                <CardContent className="p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                    <span className="text-xs text-muted-foreground">{isLoading ? "Loading..." : "Live data"}</span>
                  </div>
                  <div className="text-2xl font-bold">{displayValue}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mb-8 grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Disease Detection Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={data?.disease_trends ?? []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(150 15% 88%)" />
                  <XAxis dataKey="month" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="detected" fill="hsl(0 72% 51%)" radius={[4, 4, 0, 0]} name="Detected" />
                  <Bar dataKey="resolved" fill="hsl(152 60% 36%)" radius={[4, 4, 0, 0]} name="Resolved" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Crop Health Overview</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={data?.health_overview ?? []} innerRadius={50} outerRadius={80} dataKey="value" stroke="none">
                    {(data?.health_overview ?? []).map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-2 flex gap-4">
                {(data?.health_overview ?? []).map((entry) => (
                  <div key={entry.name} className="flex items-center gap-1.5 text-xs">
                    <div className="h-2.5 w-2.5 rounded-full" style={{ background: entry.color }} />
                    {entry.name}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Yield Forecast Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={data?.yield_forecast_trend ?? []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(150 15% 88%)" />
                  <XAxis dataKey="week" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Line type="monotone" dataKey="yield" stroke="hsl(152 60% 36%)" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Recent Scans</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {(data?.recent_scans ?? []).length === 0 ? (
                  <div className="rounded-xl bg-muted/50 p-5 text-sm text-muted-foreground">
                    Start with your first crop scan and it will appear here.
                  </div>
                ) : (
                  (data?.recent_scans ?? []).map((scan, index) => (
                    <div key={`${scan.crop}-${index}`} className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`h-2 w-2 rounded-full ${
                            scan.severity === "None"
                              ? "bg-primary"
                              : scan.severity === "High"
                                ? "bg-destructive"
                                : "bg-secondary"
                          }`}
                        />
                        <div>
                          <div className="text-sm font-medium">{scan.crop}</div>
                          <div className="text-xs text-muted-foreground">{scan.disease}</div>
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground">{scan.date_label}</div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6">
          <CardContent className="p-6">
            <div className="flex flex-wrap items-center gap-6">
              <CloudRain className="h-10 w-10 text-chart-3" />
              <div className="max-w-2xl">
                <div className="text-lg font-semibold">Weather Advisory</div>
                <p className="text-sm text-muted-foreground">
                  {data?.weather_advisory ??
                    "Monitoring is active. Connect a trained model and more scan history to enrich this advisory feed."}
                </p>
              </div>
              <div className="ml-auto flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-4 py-2 text-xs font-medium text-accent-foreground">
                <Leaf className="h-3.5 w-3.5 text-primary" />
                Protected data view
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
