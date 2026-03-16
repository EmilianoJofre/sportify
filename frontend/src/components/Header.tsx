import { LogOut, Menu } from "lucide-react";
import { useLocation } from "react-router-dom";
import type { User } from "@/types";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const pageMeta: Record<string, { title: string; subtitle: string }> = {
  "/": { title: "Dashboard", subtitle: "Product-style performance overview" },
  "/players": { title: "Players", subtitle: "Profiles, contracts, and individual summaries" },
  "/mi-perfil": { title: "Players", subtitle: "Profiles, contracts, and individual summaries" },
  "/matches": { title: "Matches", subtitle: "Schedule, recent results, and match logs" },
  "/resultados": { title: "Matches", subtitle: "Schedule, recent results, and match logs" },
  "/physical-status": { title: "Physical Status", subtitle: "Assessments, progress, and alerts" },
  "/estado-fisico": { title: "Physical Status", subtitle: "Assessments, progress, and alerts" },
  "/nutrition": { title: "Nutrition", subtitle: "Plans, macros, and active guidance" },
  "/nutricion": { title: "Nutrition", subtitle: "Plans, macros, and active guidance" },
  "/reports": { title: "Reports", subtitle: "Summaries ready for review and export" },
  "/reportes": { title: "Reports", subtitle: "Summaries ready for review and export" },
  "/users": { title: "Users", subtitle: "Roles, access, and organization structure" },
  "/usuarios": { title: "Users", subtitle: "Roles, access, and organization structure" },
  "/settings": { title: "Settings", subtitle: "Preferences, account, and system configuration" },
  "/ajustes": { title: "Settings", subtitle: "Preferences, account, and system configuration" }
};

interface HeaderProps {
  currentUser: User | null;
  onOpenSidebar: () => void;
  onLogout: () => void;
}

export function Header({ currentUser, onOpenSidebar, onLogout }: HeaderProps) {
  const location = useLocation();
  const meta = pageMeta[location.pathname] ?? pageMeta["/"];

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-border bg-canvas/92 px-4 backdrop-blur md:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <Button variant="ghost" size="icon" onClick={onOpenSidebar} className="lg:hidden" aria-label="Open navigation">
          <Menu className="h-4 w-4" />
        </Button>
        <div>
          <p className="text-[12px] font-medium text-primary">{meta.title}</p>
          <p className="text-[12px] text-secondary">{meta.subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-3 md:flex">
          <div className="text-right">
            <p className="text-[13px] font-medium text-primary">{currentUser?.full_name ?? "Active session"}</p>
            <p className="text-[12px] text-secondary">{currentUser?.email ?? "user@metric.local"}</p>
          </div>
          <Badge variant="accent" className="hidden lg:inline-flex">
            {currentUser?.role ?? "user"}
          </Badge>
        </div>
        <Button variant="ghost" size="icon" onClick={onLogout} aria-label="Logout">
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
