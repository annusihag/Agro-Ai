import { ArrowRight, BarChart3, FlaskConical, Leaf, ScanLine, Shield, Sprout, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroBg from "@/assets/hero-bg.jpg";
import { APP_DESCRIPTION, APP_NAME } from "@/config/app";
import { useAuth } from "@/features/auth/hooks/use-auth";

const features = [
  {
    icon: ScanLine,
    title: "Crop Disease Analysis",
    desc: "Upload crop images, store each scan securely, and connect them to a Python-based TensorFlow and OpenCV pipeline.",
  },
  {
    icon: FlaskConical,
    title: "Fertilizer Planning",
    desc: "Collect soil and weather inputs in a clean workflow and connect them to a trainable fertilizer recommendation model.",
  },
  {
    icon: BarChart3,
    title: "Protected Dashboards",
    desc: "Track farmer activity, recent scans, and recommendation history through login-protected user and admin dashboards.",
  },
  {
    icon: Shield,
    title: "Secure Access Control",
    desc: "Only authenticated users can access crop analysis tools, while admin-only routes stay protected with role checks.",
  },
  {
    icon: Zap,
    title: "API-Ready Platform",
    desc: "Frontend and backend are split cleanly so the interface stays responsive while Python services handle data and inference.",
  },
  {
    icon: Leaf,
    title: "Training-Friendly Setup",
    desc: "Model folders, artifact locations, and inference bridges are prepared for real training once datasets are added.",
  },
];

const stats = [
  { value: "95%", label: "Disease Detection Accuracy" },
  { value: "24/7", label: "Weather Monitoring" },
  { value: "Real-time", label: "Soil Insights" },
  { value: "Smart AI", label: "Crop Recommendations" },
];

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      <section className="relative flex min-h-[92vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Agricultural field" className="h-full w-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/35" />
        </div>

        <div className="container relative z-10 pt-20">
          <div className="max-w-3xl space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/20 px-4 py-2">
              <Sprout className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI for crop disease analysis and fertilizer planning</span>
            </div>

            <h1 className="text-4xl font-bold leading-tight text-primary-foreground md:text-6xl">
              Smarter crops,
              <br />
              <span className="text-primary">cleaner farm decisions.</span>
            </h1>

            <p className="max-w-xl text-lg text-primary-foreground/75">
              {APP_NAME} keeps the current modern farming UI while adding secure login, dashboards, a real Python backend,
              database storage, and training-ready ML structure.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Button size="lg" asChild>
                <Link to={user ? "/dashboard" : "/signup"}>
                  {user ? "Open Dashboard" : "Create Account"} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                asChild
              >
                <Link to={user ? "/disease-detection" : "/login"}>{user ? "Analyze Crops" : "Login to Continue"}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary py-16">
        <div className="container">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-primary-foreground md:text-4xl">{stat.value}</div>
                <div className="mt-1 text-sm text-primary-foreground/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="container">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Same UI direction, stronger product foundation</h2>
            <p className="text-lg text-muted-foreground">{APP_DESCRIPTION}</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card
                key={feature.title}
                className="group border-border/60 transition-all duration-300 hover:border-primary/30 hover:shadow-lg"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <CardContent className="space-y-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent transition-all group-hover:gradient-hero">
                    <feature.icon className="h-6 w-6 text-accent-foreground transition-colors group-hover:text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="gradient-hero py-24">
        <div className="container space-y-6 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground md:text-4xl">Ready to make the project fully usable?</h2>
          <p className="mx-auto max-w-xl text-lg text-primary-foreground/80">
            Sign in to access protected analysis tools, dashboards, and the new API-connected workflow.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to={user ? "/dashboard" : "/signup"}>
              {user ? "Go to Dashboard" : "Start With Signup"} <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      <footer className="bg-foreground py-12">
        <div className="container flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2 text-xl font-bold text-primary-foreground">
            <Leaf className="h-5 w-5 text-primary" />
            {APP_NAME}
          </div>
          <p className="text-sm text-muted-foreground">Copyright 2026 {APP_NAME}. Crop disease analysis and fertilizer recommendation system.</p>
        </div>
      </footer>
    </div>
  );
}
