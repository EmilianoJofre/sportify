import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { usersApi } from "@/api/users";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { useAuthContext } from "@/context/AuthContext";
import { useTheme } from "@/hooks/useTheme";
import { useAuthStore } from "@/store/authStore";
import { profileSchema, type ProfileFormValues } from "@/utils/validators";

export function Ajustes() {
  const { user, player } = useAuthContext();
  const updateUser = useAuthStore((state) => state.updateUser);
  const { theme, setTheme } = useTheme();
  const [message, setMessage] = useState<string | null>(null);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      email: user?.email ?? "",
      first_name: user?.first_name ?? "",
      last_name: user?.last_name ?? "",
      phone: user?.phone ?? ""
    }
  });

  useEffect(() => {
    form.reset({
      email: user?.email ?? "",
      first_name: user?.first_name ?? "",
      last_name: user?.last_name ?? "",
      phone: user?.phone ?? ""
    });
  }, [form, user]);

  const updateMutation = useMutation({
    mutationFn: (values: ProfileFormValues) => usersApi.update(user!.id, values),
    onSuccess: (response) => {
      updateUser(response.data, player ?? null);
      setMessage("Profile updated successfully.");
    },
    onError: () => {
      setMessage("We could not save your changes.");
    }
  });

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Settings"
        title="Preferences and account"
        description="Update account details and keep the workspace aligned with the new Linear-inspired design system."
      />

      <div className="grid gap-4 xl:grid-cols-[1fr_0.72fr]">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Profile</CardTitle>
              <p className="mt-2 text-[13px] text-secondary">Basic account information shown across the workspace.</p>
            </div>
            <Badge variant="neutral">{user?.role ?? "user"}</Badge>
          </CardHeader>
          <CardContent>
            {message ? (
              <div className="mb-4 rounded-sm border border-accent/25 bg-accent/10 px-3 py-3 text-[13px] text-primary">
                {message}
              </div>
            ) : null}
            <form className="space-y-4" onSubmit={form.handleSubmit((values) => updateMutation.mutate(values))}>
              <div className="grid gap-4 md:grid-cols-2">
                <Input label="First name" {...form.register("first_name")} error={form.formState.errors.first_name?.message} />
                <Input label="Last name" {...form.register("last_name")} error={form.formState.errors.last_name?.message} />
              </div>
              <Input label="Email" {...form.register("email")} error={form.formState.errors.email?.message} />
              <Input label="Phone" {...form.register("phone")} error={form.formState.errors.phone?.message} />
              <div className="flex justify-end">
                <Button type="submit" variant="primary" disabled={updateMutation.isPending}>
                  {updateMutation.isPending ? "Saving..." : "Save changes"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Theme</CardTitle>
                <p className="mt-2 text-[13px] text-secondary">Dark is the default. Light remains available as an accessibility preference.</p>
              </div>
            </CardHeader>
            <CardContent className="grid gap-2">
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={`rounded-sm border px-3 py-3 text-left text-[13px] transition-colors ${theme === "dark" ? "border-accent bg-accent/10 text-primary" : "border-border bg-panel text-secondary"}`}
              >
                Dark default
              </button>
              <button
                type="button"
                onClick={() => setTheme("light")}
                className={`rounded-sm border px-3 py-3 text-left text-[13px] transition-colors ${theme === "light" ? "border-accent bg-accent/10 text-primary" : "border-border bg-panel text-secondary"}`}
              >
                Light
              </button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>Club settings</CardTitle>
                <p className="mt-2 text-[13px] text-secondary">Read-only summary of the current workspace brand configuration.</p>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 text-[13px] text-secondary">
              <div className="flex items-center justify-between rounded-sm border border-border bg-panel px-3 py-3">
                <span>Brand</span>
                <span className="text-primary">METRIC</span>
              </div>
              <div className="flex items-center justify-between rounded-sm border border-border bg-panel px-3 py-3">
                <span>Primary accent</span>
                <span className="text-primary">#5E6AD2</span>
              </div>
              <div className="flex items-center justify-between rounded-sm border border-border bg-panel px-3 py-3">
                <span>Language</span>
                <span className="text-primary">Spanish</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
