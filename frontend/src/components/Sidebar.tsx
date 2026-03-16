import { ActivitySquare, Apple, ChevronLeft, LayoutDashboard, Settings, Shield, UserRound, Users, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { MetricLogo } from "./MetricLogo";
import { cn } from "@/utils/cn";

const navigation = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/players", label: "Players", icon: UserRound },
  { to: "/matches", label: "Matches", icon: ActivitySquare },
  { to: "/physical-status", label: "Physical Status", icon: Shield },
  { to: "/nutrition", label: "Nutrition", icon: Apple },
  { to: "/reports", label: "Reports", icon: ActivitySquare },
  { to: "/users", label: "Users", icon: Users },
  { to: "/settings", label: "Settings", icon: Settings }
];

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onClose: () => void;
  onToggleCollapse: () => void;
}

export function Sidebar({ collapsed, mobileOpen, onClose, onToggleCollapse }: SidebarProps) {
  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden",
          mobileOpen ? "block" : "hidden"
        )}
        onClick={onClose}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-[240px] flex-col border-r border-border bg-surface transition-transform duration-200",
          collapsed && "lg:w-[72px]",
          mobileOpen ? "translate-x-0" : "-translate-x-[120%] lg:translate-x-0"
        )}
      >
        <div className={cn("flex h-14 items-center border-b border-border px-3", collapsed ? "justify-center" : "justify-between")}>
          {!collapsed ? <MetricLogo /> : <MetricLogo compact />}
          <Button variant="ghost" size="icon" onClick={onClose} className="lg:hidden" aria-label="Close navigation">
            <X className="h-4 w-4" />
          </Button>
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-2 py-4">
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  "flex h-9 items-center gap-3 rounded-sm px-3 text-[13px] font-medium transition-colors",
                  isActive ? "bg-accent/12 text-primary" : "text-secondary hover:bg-panel hover:text-primary",
                  collapsed && "justify-center px-0"
                )
              }
            >
              <Icon className="h-4 w-4" />
              {!collapsed ? <span className="truncate">{label}</span> : null}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-border p-2">
          <Button variant="ghost" fullWidth onClick={onToggleCollapse} className={cn("justify-start", collapsed && "justify-center")}>
            <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
            {!collapsed ? <span>Collapse</span> : null}
          </Button>
        </div>
      </aside>
    </>
  );
}
