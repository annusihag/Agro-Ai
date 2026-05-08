import type { ReactNode } from "react";
import { Leaf, ShieldCheck } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

type AuthSplitLayoutProps = {
  title: string;
  subtitle: string;
  badge: string;
  children: ReactNode;
};

export default function AuthSplitLayout({ title, subtitle, badge, children }: AuthSplitLayoutProps) {
  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container grid min-h-[calc(100vh-5rem)] gap-8 py-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative hidden overflow-hidden rounded-[2rem] lg:block">
          <img src={heroBg} alt="Healthy crops in an agricultural field" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-foreground/90 via-foreground/70 to-primary/50" />
          <div className="absolute inset-0 flex flex-col justify-between p-10 text-primary-foreground">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/20 px-4 py-2 text-sm">
              <Leaf className="h-4 w-4 text-primary" />
              {badge}
            </div>

            <div className="max-w-xl space-y-4">
              <h2 className="text-4xl font-bold leading-tight">Secure access for disease analysis and fertilizer intelligence.</h2>
              <p className="text-lg text-primary-foreground/80">
                The dashboard and prediction tools are now protected. Sign in to continue your crop monitoring workflow.
              </p>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/10 bg-primary-foreground/10 px-4 py-2 text-sm">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Role-based access for user and admin dashboards
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="w-full max-w-xl space-y-6 rounded-[2rem] border border-border bg-card p-8 shadow-lg shadow-primary/5">
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">{badge}</p>
              <h1 className="text-3xl font-bold">{title}</h1>
              <p className="text-muted-foreground">{subtitle}</p>
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
