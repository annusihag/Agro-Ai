import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container flex min-h-[75vh] items-center justify-center">
        <div className="max-w-xl space-y-5 rounded-3xl border border-border bg-card p-10 text-center shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">404</p>
          <h1 className="text-4xl font-bold">Page not found</h1>
          <p className="text-muted-foreground">
            The page you requested does not exist in the restructured Smart Agro Care application.
          </p>
          <Button asChild>
            <Link to="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
