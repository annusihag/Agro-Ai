import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ScanLine, FlaskConical, Activity, TrendingUp, AlertTriangle, CheckCircle, Leaf, CloudRain } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const diseaseData = [
  { month: "Jan", detected: 12, resolved: 10 },
  { month: "Feb", detected: 8, resolved: 7 },
  { month: "Mar", detected: 15, resolved: 12 },
  { month: "Apr", detected: 22, resolved: 18 },
  { month: "May", detected: 18, resolved: 16 },
  { month: "Jun", detected: 10, resolved: 9 },
];

const cropHealth = [
  { name: "Healthy", value: 65, color: "hsl(152, 60%, 36%)" },
  { name: "At Risk", value: 20, color: "hsl(45, 80%, 55%)" },
  { name: "Diseased", value: 15, color: "hsl(0, 72%, 51%)" },
];

const yieldData = [
  { week: "W1", yield: 78 },
  { week: "W2", yield: 82 },
  { week: "W3", yield: 75 },
  { week: "W4", yield: 88 },
  { week: "W5", yield: 92 },
  { week: "W6", yield: 95 },
];

const recentScans = [
  { crop: "Tomato", disease: "Late Blight", severity: "High", date: "2 hours ago" },
  { crop: "Rice", disease: "Blast", severity: "Medium", date: "5 hours ago" },
  { crop: "Wheat", disease: "Healthy", severity: "None", date: "1 day ago" },
  { crop: "Corn", disease: "Rust", severity: "Low", date: "2 days ago" },
];

const UserDashboard = () => {
  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Monitor your crop health and recommendations</p>
          </div>
          <div className="flex gap-3">
            <Button asChild>
              <Link to="/disease-detection"><ScanLine className="mr-2 w-4 h-4" /> Scan Crop</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/fertilizer"><FlaskConical className="mr-2 w-4 h-4" /> Get Recommendation</Link>
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Activity, label: "Total Scans", value: "247", change: "+12% this month", color: "text-primary" },
            { icon: CheckCircle, label: "Healthy Crops", value: "65%", change: "+5% improvement", color: "text-primary" },
            { icon: AlertTriangle, label: "Active Alerts", value: "3", change: "2 critical", color: "text-destructive" },
            { icon: TrendingUp, label: "Yield Forecast", value: "92%", change: "Above average", color: "text-secondary" },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  <span className="text-xs text-muted-foreground">{stat.change}</span>
                </div>
                <div className="text-2xl font-display font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <Card className="lg:col-span-2">
            <CardHeader><CardTitle className="text-lg font-display">Disease Detection Trends</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={diseaseData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(150, 15%, 88%)" />
                  <XAxis dataKey="month" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="detected" fill="hsl(0, 72%, 51%)" radius={[4, 4, 0, 0]} name="Detected" />
                  <Bar dataKey="resolved" fill="hsl(152, 60%, 36%)" radius={[4, 4, 0, 0]} name="Resolved" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-lg font-display">Crop Health Overview</CardTitle></CardHeader>
            <CardContent className="flex flex-col items-center">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={cropHealth} innerRadius={50} outerRadius={80} dataKey="value" stroke="none">
                    {cropHealth.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex gap-4 mt-2">
                {cropHealth.map((c) => (
                  <div key={c.name} className="flex items-center gap-1.5 text-xs">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: c.color }} />
                    {c.name}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Yield */}
          <Card>
            <CardHeader><CardTitle className="text-lg font-display">Yield Forecast Trend</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={yieldData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(150, 15%, 88%)" />
                  <XAxis dataKey="week" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Line type="monotone" dataKey="yield" stroke="hsl(152, 60%, 36%)" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Recent Scans */}
          <Card>
            <CardHeader><CardTitle className="text-lg font-display">Recent Scans</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentScans.map((scan, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${scan.severity === "None" ? "bg-primary" : scan.severity === "High" ? "bg-destructive" : "bg-secondary"}`} />
                      <div>
                        <div className="text-sm font-medium">{scan.crop}</div>
                        <div className="text-xs text-muted-foreground">{scan.disease}</div>
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground">{scan.date}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Weather */}
        <Card className="mt-6">
          <CardContent className="p-6">
            <div className="flex flex-wrap items-center gap-6">
              <CloudRain className="w-10 h-10 text-chart-3" />
              <div>
                <div className="font-display font-semibold text-lg">Weather Advisory</div>
                <p className="text-muted-foreground text-sm">High humidity expected this week. Monitor crops for fungal infections. Consider preventive fungicide application.</p>
              </div>
              <Button variant="outline" size="sm" className="ml-auto">View Details</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UserDashboard;
