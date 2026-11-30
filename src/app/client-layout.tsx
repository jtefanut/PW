"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
// UI components not needed in layout
import {
  ShieldAlert,
  Users,
  Database,
  Activity,
  PieChart,
  Clock,
  Mail,
  FileText,
  BarChart3,
} from "lucide-react";
import Topbar from "@/components/topbar";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  dashboard: ShieldAlert,
  assets: Database,
  incidents: Activity,
  vulnerabilities: ShieldAlert,
  "threat-intel": ShieldAlert,
  malware: ShieldAlert,
  phishing: Mail,
  siem: Activity,
  mitre: PieChart,
  risks: ShieldAlert,
  compliance: FileText,
  assessments: FileText,
  awareness: Users,
  reports: BarChart3,
  admin: Users,
};

const MENU_ITEMS = [
  { href: "/", label: "Index", icon: "dashboard" },
  { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/assets", label: "Assets", icon: "assets" },
  { href: "/incidents", label: "Incidents", icon: "incidents" },
  { href: "/vulnerabilities", label: "Vulnerabilities", icon: "vulnerabilities" },
  { href: "/threat-intel", label: "Threat Intel", icon: "threat-intel" },
  { href: "/malware", label: "Malware", icon: "malware" },
  { href: "/phishing", label: "Phishing", icon: "phishing" },
  { href: "/siem", label: "SIEM", icon: "siem" },
  { href: "/mitre", label: "MITRE ATT&CK", icon: "mitre" },
  { href: "/risks", label: "Risks", icon: "risks" },
  { href: "/compliance", label: "Compliance", icon: "compliance" },
  { href: "/assessments", label: "Assessments", icon: "assessments" },
  { href: "/awareness", label: "Awareness", icon: "awareness" },
  { href: "/reports", label: "Reports", icon: "reports" },
  { href: "/admin", label: "Administration", icon: "admin" },
];

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isIndex = pathname === "/";

  if (isIndex) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden md:flex md:flex-col w-60 flex-shrink-0 bg-sidebar border-r border-border">
        <div className="p-3 border-b border-border-subtle">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-accent flex items-center justify-center">
              <ShieldAlert className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-semibold text-text-primary text-sm tracking-tight">
              Eloquence<span className="text-accent"> Security</span>
            </span>
          </div>
        </div>

        <nav className="flex-1 p-1.5 space-y-0.5 overflow-y-auto">
          {MENU_ITEMS.map((item) => {
            const Icon = ICONS[item.icon] || ShieldAlert;
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <a
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? "bg-accent/10 text-accent"
                    : "text-text-secondary hover:bg-card hover:text-text-primary"
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </a>
            );
          })}
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        <main className="flex-1 px-6 py-2">{children}</main>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
