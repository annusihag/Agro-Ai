import { Link, useLocation } from "react-router-dom";
import { Leaf, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Navbar = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const isLanding = location.pathname === "/";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all ${isLanding ? "bg-background/80 backdrop-blur-lg border-b border-border/50" : "bg-card border-b border-border"}`}>
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl">
          <div className="w-8 h-8 rounded-lg gradient-hero flex items-center justify-center">
            <Leaf className="w-5 h-5 text-primary-foreground" />
          </div>
          <span>CropAI</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Home</Link>
          <Link to="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Dashboard</Link>
          <Link to="/disease-detection" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Disease Detection</Link>
          <Link to="/fertilizer" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Fertilizer</Link>
          <Link to="/admin" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Admin</Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="outline" size="sm" asChild>
            <Link to="/dashboard">Login</Link>
          </Button>
          <Button size="sm" asChild>
            <Link to="/dashboard">Get Started</Link>
          </Button>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-card border-b border-border p-4 space-y-3">
          <Link to="/" className="block text-sm py-2" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/dashboard" className="block text-sm py-2" onClick={() => setOpen(false)}>Dashboard</Link>
          <Link to="/disease-detection" className="block text-sm py-2" onClick={() => setOpen(false)}>Disease Detection</Link>
          <Link to="/fertilizer" className="block text-sm py-2" onClick={() => setOpen(false)}>Fertilizer</Link>
          <Link to="/admin" className="block text-sm py-2" onClick={() => setOpen(false)}>Admin</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
