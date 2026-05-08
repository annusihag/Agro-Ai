import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, ScanLine, FlaskConical, BarChart3, Shield, Zap, ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const features = [
  { icon: ScanLine, title: "Disease Detection", desc: "Upload crop images and get instant AI-powered disease diagnosis with treatment recommendations." },
  { icon: FlaskConical, title: "Fertilizer Advisor", desc: "Get personalized fertilizer recommendations based on soil type, crop, and environmental conditions." },
  { icon: BarChart3, title: "Analytics Dashboard", desc: "Track crop health trends, disease patterns, and fertilizer usage with detailed visual analytics." },
  { icon: Shield, title: "Early Warning System", desc: "Receive alerts about potential disease outbreaks based on weather and regional data." },
  { icon: Zap, title: "Real-time Processing", desc: "Get results in seconds with our optimized AI models running on cloud infrastructure." },
  { icon: Leaf, title: "Crop Library", desc: "Access a comprehensive database of crops, diseases, and organic treatment solutions." },
];

const stats = [
  { value: "50+", label: "Crop Types" },
  { value: "200+", label: "Diseases Detected" },
  { value: "95%", label: "Accuracy Rate" },
  { value: "10K+", label: "Farmers Helped" },
];

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Agricultural field" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
        </div>
        <div className="container relative z-10 pt-20">
          <div className="max-w-2xl space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30">
              <Leaf className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Agriculture</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-primary-foreground leading-tight">
              Smarter Crops,<br />
              <span className="text-primary">Healthier Harvests</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 max-w-lg">
              Detect crop diseases instantly and get AI-driven fertilizer recommendations to maximize your yield and protect your harvest.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Button size="lg" asChild>
                <Link to="/disease-detection">
                  Start Detection <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <Link to="/dashboard">View Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl md:text-4xl font-display font-bold text-primary-foreground">{s.value}</div>
                <div className="text-sm text-primary-foreground/70 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Powerful Features for Modern Farming</h2>
            <p className="text-muted-foreground text-lg">Everything you need to monitor crop health and optimize fertilizer usage.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <Card key={f.title} className="group hover:shadow-lg transition-all duration-300 border-border/60 hover:border-primary/30" style={{ animationDelay: `${i * 100}ms` }}>
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center group-hover:gradient-hero transition-all">
                    <f.icon className="w-6 h-6 text-accent-foreground group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="text-xl font-display font-semibold">{f.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 gradient-hero">
        <div className="container text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground">Ready to Transform Your Farming?</h2>
          <p className="text-primary-foreground/80 max-w-lg mx-auto text-lg">Join thousands of farmers using AI to protect their crops and boost productivity.</p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/dashboard">Get Started Free <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-foreground">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2 font-display font-bold text-xl text-primary-foreground">
              <Leaf className="w-5 h-5 text-primary" /> CropAI
            </div>
            <p className="text-sm text-muted-foreground">© 2026 CropAI. AI-Based Crop Disease & Fertilizer Recommendation System.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
