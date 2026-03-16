import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { authApi } from "@/api/auth";
import { useAuthContext } from "@/context/AuthContext";
import { useAuthStore } from "@/store/authStore";
import type { LoginFormValues, RegisterFormValues } from "@/utils/validators";

export function useAuth() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const authContext = useAuthContext();
  const setSession = useAuthStore((state) => state.setSession);
  const clearSession = useAuthStore((state) => state.clearSession);

  const loginMutation = useMutation({
    mutationFn: (payload: LoginFormValues) => authApi.login(payload),
    onSuccess: (session) => {
      setSession(session);
      queryClient.invalidateQueries({ queryKey: ["auth"] });
      navigate("/");
    }
  });

  const registerMutation = useMutation({
    mutationFn: (payload: RegisterFormValues) => authApi.register(payload),
    onSuccess: (session) => {
      setSession(session);
      queryClient.invalidateQueries({ queryKey: ["auth"] });
      navigate("/");
    }
  });

  function logout() {
    clearSession();
    queryClient.clear();
    navigate("/login");
  }

  return {
    ...authContext,
    login: loginMutation.mutateAsync,
    register: registerMutation.mutateAsync,
    logout,
    isAuthenticating: loginMutation.isPending || registerMutation.isPending,
    authError:
      (loginMutation.error as Error | null)?.message ??
      (registerMutation.error as Error | null)?.message ??
      null
  };
}
