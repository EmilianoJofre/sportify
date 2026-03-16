import { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { Layout } from "@/components/Layout";
import { ProtectedRoute } from "@/components/ProtectedRoute";

const Dashboard = lazy(() => import("@/pages/Dashboard").then((module) => ({ default: module.Dashboard })));
const EstadoFisico = lazy(() => import("@/pages/EstadoFisico").then((module) => ({ default: module.EstadoFisico })));
const Login = lazy(() => import("@/pages/Login").then((module) => ({ default: module.Login })));
const MiPerfil = lazy(() => import("@/pages/MiPerfil").then((module) => ({ default: module.MiPerfil })));
const Nutricion = lazy(() => import("@/pages/Nutricion").then((module) => ({ default: module.Nutricion })));
const Reportes = lazy(() => import("@/pages/Reportes").then((module) => ({ default: module.Reportes })));
const Resultados = lazy(() => import("@/pages/Resultados").then((module) => ({ default: module.Resultados })));
const Usuarios = lazy(() => import("@/pages/Usuarios").then((module) => ({ default: module.Usuarios })));
const Ajustes = lazy(() => import("@/pages/Ajustes").then((module) => ({ default: module.Ajustes })));

const routeFallback = (
  <div className="flex min-h-screen items-center justify-center bg-canvas px-6 text-[13px] text-secondary">
    Loading workspace...
  </div>
);

export default function App() {
  return (
    <AuthProvider>
      <Suspense fallback={routeFallback}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="players" element={<MiPerfil />} />
            <Route path="matches" element={<Resultados />} />
            <Route path="physical-status" element={<EstadoFisico />} />
            <Route path="nutrition" element={<Nutricion />} />
            <Route path="reports" element={<Reportes />} />
            <Route path="resultados" element={<Resultados />} />
            <Route path="estado-fisico" element={<EstadoFisico />} />
            <Route path="mi-perfil" element={<MiPerfil />} />
            <Route path="nutricion" element={<Nutricion />} />
            <Route path="reportes" element={<Reportes />} />
            <Route
              path="users"
              element={
                <ProtectedRoute roles={["admin"]}>
                  <Usuarios />
                </ProtectedRoute>
              }
            />
            <Route
              path="usuarios"
              element={
                <ProtectedRoute roles={["admin"]}>
                  <Usuarios />
                </ProtectedRoute>
              }
            />
            <Route path="settings" element={<Ajustes />} />
            <Route path="ajustes" element={<Ajustes />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}
