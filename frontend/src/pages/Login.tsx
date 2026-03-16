import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { MetricLogo } from "@/components/MetricLogo";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/hooks/useAuth";
import {
  type LoginFormValues,
  type RegisterFormValues,
  loginSchema,
  registerSchema
} from "@/utils/validators";

const demoAccounts = [
  { label: "Admin", email: "admin@metric.local", password: "Password123!" },
  { label: "Coach", email: "coach1@metric.local", password: "Password123!" },
  { label: "Nutrition", email: "nutrition@metric.local", password: "Password123!" },
  { label: "Medical", email: "medical@metric.local", password: "Password123!" },
  { label: "Player", email: "player1@metric.local", password: "Password123!" }
] as const;

export function Login() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const navigate = useNavigate();
  const { isAuthenticated, login, register, isAuthenticating } = useAuth();
  const [feedback, setFeedback] = useState<string | null>(null);

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" }
  });

  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { email: "", password: "", first_name: "", last_name: "", phone: "" }
  });

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  function resolveAuthError(error: unknown, fallback: string) {
    if (isAxiosError<{ error?: string; details?: string[] }>(error)) {
      const apiError = error.response?.data?.error;
      const apiDetails = error.response?.data?.details?.[0];

      if (apiError) return apiError;
      if (apiDetails) return apiDetails;
      if (!error.response) return "The API is not responding. Confirm that the Rails server is running on http://localhost:3000.";
    }

    return fallback;
  }

  async function handleLogin(values: LoginFormValues) {
    try {
      setFeedback(null);
      await login(values);
    } catch (error) {
      setFeedback(resolveAuthError(error, "We could not sign you in. Check your credentials and try again."));
    }
  }

  async function handleRegister(values: RegisterFormValues) {
    try {
      setFeedback(null);
      await register(values);
    } catch (error) {
      setFeedback(resolveAuthError(error, "We could not create the account. Please try again."));
    }
  }

  async function handleDemoLogin(account: (typeof demoAccounts)[number]) {
    loginForm.setValue("email", account.email, { shouldDirty: true, shouldValidate: true });
    loginForm.setValue("password", account.password, { shouldDirty: true, shouldValidate: true });

    try {
      setFeedback(null);
      await login({ email: account.email, password: account.password });
    } catch (error) {
      setFeedback(resolveAuthError(error, `We could not sign in with the ${account.label} demo account.`));
    }
  }

  return (
    <main className="min-h-screen bg-canvas text-primary">
      <div className="mx-auto grid min-h-screen max-w-[1440px] lg:grid-cols-[1.15fr_0.85fr]">
        <section className="flex border-b border-border px-6 py-10 lg:border-b-0 lg:border-r lg:px-10 lg:py-12">
          <div className="flex max-w-xl flex-1 flex-col justify-between">
            <div>
              <MetricLogo />
              <Badge variant="accent" className="mt-8">Linear-inspired UI</Badge>
              <h1 className="mt-6 max-w-lg text-primary">Manage players, health, and competitive performance in one focused workspace.</h1>
              <p className="mt-6 max-w-xl text-[15px] leading-7 text-secondary">
                METRIC now follows a darker, flatter, product-team-inspired design language built for fast scanning,
                clean hierarchy, and minimal UI friction.
              </p>
            </div>

            <div className="mt-10 grid gap-3 md:grid-cols-3">
              {[
                { label: "Players", value: "50+" },
                { label: "Sessions", value: "24h JWT" },
                { label: "Stack", value: "Rails + React" }
              ].map((item) => (
                <div key={item.label} className="rounded-sm border border-border bg-surface px-4 py-4">
                  <p className="text-[12px] uppercase tracking-[0.08em] text-secondary">{item.label}</p>
                  <p className="mt-2 font-heading text-[24px] font-semibold tracking-[-0.03em] text-primary">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="flex items-center px-4 py-10 md:px-8 lg:px-10">
          <Card className="w-full max-w-[480px]">
            <CardHeader>
              <div className="w-full">
                <div className="flex items-center gap-2">
                  <Button variant={mode === "login" ? "primary" : "ghost"} size="sm" onClick={() => setMode("login")}>
                    Sign in
                  </Button>
                  <Button variant={mode === "register" ? "primary" : "ghost"} size="sm" onClick={() => setMode("register")}>
                    Register
                  </Button>
                </div>
                <CardTitle className="mt-6">{mode === "login" ? "Access workspace" : "Create player account"}</CardTitle>
                <p className="mt-2 text-[13px] text-secondary">
                  {mode === "login"
                    ? "Use your METRIC credentials to enter the workspace."
                    : "Open registration is limited to player accounts. Team roles remain admin-managed."}
                </p>
              </div>
            </CardHeader>
            <CardContent>
              {feedback ? (
                <div className="mb-4 rounded-sm border border-danger/30 bg-danger/10 px-3 py-3 text-[13px] text-danger">
                  {feedback}
                </div>
              ) : null}

              {mode === "login" ? (
                <form className="space-y-4" onSubmit={loginForm.handleSubmit(handleLogin)}>
                  <Input
                    label="Email"
                    placeholder="admin@metric.local"
                    {...loginForm.register("email")}
                    error={loginForm.formState.errors.email?.message}
                  />
                  <Input
                    label="Password"
                    type="password"
                    placeholder="Password123!"
                    {...loginForm.register("password")}
                    error={loginForm.formState.errors.password?.message}
                  />
                  <Button type="submit" variant="primary" fullWidth size="lg" disabled={isAuthenticating}>
                    {isAuthenticating ? "Signing in..." : "Sign in"}
                  </Button>

                  <div className="space-y-3 border-t border-border pt-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[12px] uppercase tracking-[0.08em] text-secondary">Demo accounts</p>
                      <span className="text-[12px] text-secondary">Click to sign in instantly</span>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {demoAccounts.map((account) => (
                        <Button
                          key={account.email}
                          type="button"
                          variant="secondary"
                          size="sm"
                          disabled={isAuthenticating}
                          className="h-auto flex-col items-start gap-1 px-3 py-3 text-left"
                          onClick={() => void handleDemoLogin(account)}
                        >
                          <span className="text-[13px] font-medium text-primary">{account.label}</span>
                          <span className="text-[12px] text-secondary">{account.email}</span>
                        </Button>
                      ))}
                    </div>
                  </div>
                </form>
              ) : (
                <form className="space-y-4" onSubmit={registerForm.handleSubmit(handleRegister)}>
                  <div className="grid gap-4 md:grid-cols-2">
                    <Input
                      label="First name"
                      {...registerForm.register("first_name")}
                      error={registerForm.formState.errors.first_name?.message}
                    />
                    <Input
                      label="Last name"
                      {...registerForm.register("last_name")}
                      error={registerForm.formState.errors.last_name?.message}
                    />
                  </div>
                  <Input
                    label="Email"
                    {...registerForm.register("email")}
                    error={registerForm.formState.errors.email?.message}
                  />
                  <Input label="Phone" {...registerForm.register("phone")} />
                  <Input
                    label="Password"
                    type="password"
                    {...registerForm.register("password")}
                    error={registerForm.formState.errors.password?.message}
                  />
                  <Button type="submit" variant="primary" fullWidth size="lg" disabled={isAuthenticating}>
                    {isAuthenticating ? "Creating account..." : "Create account"}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
