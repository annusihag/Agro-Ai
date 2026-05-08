import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { APP_NAME, DEFAULT_ADMIN_EMAIL, DEFAULT_ADMIN_PASSWORD } from "@/config/app";
import AuthSplitLayout from "@/features/auth/components/AuthSplitLayout";
import { useAuth } from "@/features/auth/hooks/use-auth";
import type { LoginPayload } from "@/types/api";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, user } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  if (user) {
    return <Navigate to={user.role === "admin" ? "/admin" : "/dashboard"} replace />;
  }

  async function onSubmit(values: LoginValues) {
    setError(null);

    try {
      const payload: LoginPayload = {
        email: values.email,
        password: values.password,
      };
      const response = await login(payload);
      const nextPath = (location.state as { from?: { pathname?: string } } | undefined)?.from?.pathname;
      navigate(nextPath ?? (response.user.role === "admin" ? "/admin" : "/dashboard"), { replace: true });
    } catch (submissionError) {
      const message = submissionError instanceof Error ? submissionError.message : "Unable to login";
      setError(message);
    }
  }

  return (
    <AuthSplitLayout title={`Login to ${APP_NAME}`} subtitle="Access your protected crop analysis tools and dashboard." badge="Secure Login">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email address</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="farmer@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="Enter your password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {error && <div className="rounded-xl border border-destructive/20 bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</div>}

          <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              "Login"
            )}
          </Button>
        </form>
      </Form>

      <div className="space-y-3 rounded-2xl bg-muted/50 p-4 text-sm text-muted-foreground">
        <p>
          Default admin account: <span className="font-medium text-foreground">{DEFAULT_ADMIN_EMAIL}</span>
        </p>
        <p>
          Default admin password: <span className="font-medium text-foreground">{DEFAULT_ADMIN_PASSWORD}</span>
        </p>
      </div>

      <p className="text-sm text-muted-foreground">
        Need an account?{" "}
        <Link to="/signup" className="font-semibold text-primary">
          Create one here
        </Link>
      </p>
    </AuthSplitLayout>
  );
}
