import { useState } from "react";
import { Leaf, Menu, ShieldCheck, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { APP_NAME, APP_SUBTITLE } from "@/config/app";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { cn } from "@/lib/utils";

const baseLinkClass = "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";

function AppLink({ to, label, onClick }: { to: string; label: string; onClick?: () => void }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) => cn(baseLinkClass, isActive && "text-foreground")}
    >
      {label}
    </NavLink>
  );
}

export default function AppNavbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();

  const navLinks = [
    { to: "/", label: "Home", visible: true },
    { to: "/dashboard", label: "Dashboard", visible: !!user },
    { to: "/disease-detection", label: "Disease Detection", visible: !!user },
    { to: "/fertilizer", label: "Fertilizer", visible: !!user },
    { to: "/admin", label: "Admin", visible: user?.role === "admin" },
  ].filter((item) => item.visible);

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-lg">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 font-display text-xl font-bold">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl gradient-hero shadow-sm">
            <Leaf className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="leading-tight">
            <span className="block">{APP_NAME}</span>
            <span className="block text-xs font-body font-medium text-muted-foreground">{APP_SUBTITLE}</span>
          </div>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <AppLink key={link.to} to={link.to} label={link.label} />
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {!user ? (
            <>
              <Button variant="outline" size="sm" asChild>
                <Link to="/login">Login</Link>
              </Button>
              <Button size="sm" asChild>
                <Link to="/signup">Sign Up</Link>
              </Button>
            </>
          ) : (
            <>
              {user.role === "admin" && (
                <div className="flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                  Admin
                </div>
              )}
              <div className="text-right">
                <p className="text-sm font-medium">{user.full_name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
              <Button variant="outline" size="sm" onClick={logout}>
                Logout
              </Button>
            </>
          )}
        </div>

        <button className="md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-card md:hidden">
          <div className="container flex flex-col gap-3 py-4">
            {navLinks.map((link) => (
              <AppLink key={link.to} to={link.to} label={link.label} onClick={() => setOpen(false)} />
            ))}
            {!user ? (
              <div className="flex gap-3 pt-2">
                <Button variant="outline" className="flex-1" asChild>
                  <Link to="/login" onClick={() => setOpen(false)}>
                    Login
                  </Link>
                </Button>
                <Button className="flex-1" asChild>
                  <Link to="/signup" onClick={() => setOpen(false)}>
                    Sign Up
                  </Link>
                </Button>
              </div>
            ) : (
              <Button
                variant="outline"
                onClick={() => {
                  logout();
                  setOpen(false);
                }}
              >
                Logout
              </Button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
