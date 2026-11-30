"use client";

import { useLocale } from "@/contexts/LocaleContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import Link from "next/link";
import { ShieldAlert, Database, Activity, Mail, PieChart, FileText, Users, BarChart3, Lock, ArrowRight, Zap, ShieldCheck, Sun, Moon } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

const MODULES = [
  { key: "dashboard", href: "/dashboard", icon: ShieldAlert, color: "text-accent", bg: "bg-accent/10", border: "border-accent/20" },
  { key: "assets", href: "/assets", icon: Database, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
  { key: "incidents", href: "/incidents", icon: Activity, color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/20" },
  { key: "vulns", href: "/vulnerabilities", icon: ShieldAlert, color: "text-orange-500", bg: "bg-orange-500/10", border: "border-orange-500/20" },
  { key: "threat", href: "/threat-intel", icon: ShieldAlert, color: "text-purple-500", bg: "bg-purple-500/10", border: "border-purple-500/20" },
  { key: "malware", href: "/malware", icon: ShieldAlert, color: "text-rose-500", bg: "bg-rose-500/10", border: "border-rose-500/20" },
  { key: "phishing", href: "/phishing", icon: Mail, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20" },
  { key: "siem", href: "/siem", icon: Activity, color: "text-cyan-500", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
  { key: "mitre", href: "/mitre", icon: PieChart, color: "text-indigo-500", bg: "bg-indigo-500/10", border: "border-indigo-500/20" },
  { key: "risks", href: "/risks", icon: ShieldAlert, color: "text-teal-500", bg: "bg-teal-500/10", border: "border-teal-500/20" },
  { key: "compliance", href: "/compliance", icon: FileText, color: "text-text-secondary", bg: "bg-card", border: "border-border" },
  { key: "assessments", href: "/assessments", icon: FileText, color: "text-text-secondary", bg: "bg-card", border: "border-border" },
  { key: "awareness", href: "/awareness", icon: Users, color: "text-green-500", bg: "bg-green-500/10", border: "border-green-500/20" },
  { key: "reports", href: "/reports", icon: BarChart3, color: "text-sky-500", bg: "bg-sky-500/10", border: "border-sky-500/20" },
  { key: "admin", href: "/admin", icon: Lock, color: "text-text-muted", bg: "bg-card", border: "border-border" },
];

export default function IndexPage() {
  const { t } = useLocale();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <ShieldAlert className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-text-primary text-lg tracking-tight">
              {t("brand")}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md text-text-secondary hover:bg-card hover:text-text-primary transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <Link href="/dashboard" className="btn-primary text-sm">
              {t("hero_cta")}
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium uppercase tracking-wider mb-6">
            <Zap className="w-3.5 h-3.5" />
            Enterprise Cybersecurity Platform
          </div>
          <h1 className="text-5xl font-semibold text-text-primary leading-tight mb-4">
            {t("hero_title")}
          </h1>
          <p className="text-lg text-text-secondary leading-relaxed mb-8 max-w-2xl">
            {t("hero_subtitle")}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/dashboard" className="btn-primary inline-flex items-center gap-2 px-6 py-3">
              {t("hero_cta")} <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="#modules" className="btn-outline inline-flex items-center gap-2 px-6 py-3">
              {t("hero_secondary")}
            </a>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="max-w-7xl mx-auto px-6 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: t("kpi_orgs"), value: "3" },
            { label: t("kpi_assets"), value: "1,847" },
            { label: t("kpi_incidents"), value: "12" },
            { label: t("kpi_vulns"), value: "23" },
          ].map((kpi, i) => (
            <div key={i} className="bg-card rounded-lg border border-border shadow-card p-5 hover:shadow-card-hover transition-all duration-150">
              <p className="text-xs text-text-muted uppercase tracking-wider font-medium">{kpi.label}</p>
              <p className="text-2xl font-bold text-text-primary mt-1">{kpi.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Modules */}
      <div id="modules" className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-text-primary mb-2">{t("modules_title")}</h2>
          <p className="text-text-muted text-sm">{t("modules_subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.href}
                href={mod.href}
                className={`group bg-card rounded-lg border ${mod.border} shadow-card p-4 hover:shadow-card-hover hover:border-accent/30 transition-all duration-150`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-md ${mod.bg} ${mod.color} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-text-primary mb-0.5 group-hover:text-accent transition-colors text-sm">
                      {t(`module_${mod.key}`)}
                    </h3>
                    <p className="text-xs text-text-muted leading-relaxed line-clamp-2">
                      {t(`module_${mod.key}_desc`)}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-accent group-hover:translate-x-1 transition-all flex-shrink-0 mt-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Figure - reprezentare schematică */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <figure className="bg-card rounded-lg border border-border p-6 text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <ShieldAlert className="w-16 h-16 text-accent/30" />
            <Activity className="w-12 h-12 text-success/30" />
            <Database className="w-12 h-12 text-warning/30" />
          </div>
          <figcaption className="text-xs text-text-muted">
            Reprezentare schematică a arhitecturii platformei Eloquence Security (SOC, Threat Intel, Asset Management).
          </figcaption>
        </figure>
      </div>

      {/* Resurse externe */}
      <div className="max-w-7xl mx-auto px-6 pb-8">
        <h3 className="text-sm font-semibold text-text-primary mb-3">Resurse externe</h3>
        <div className="flex flex-wrap gap-4">
          <a href="https://www.cert-ro.ro" target="_blank" rel="noopener noreferrer" className="text-xs text-accent hover:underline">
            CERT-RO (extern)
          </a>
          <a href="https://attack.mitre.org" target="_blank" rel="noopener noreferrer" className="text-xs text-accent hover:underline">
            MITRE ATT&CK (extern)
          </a>
          <a href="https://nvd.nist.gov" target="_blank" rel="noopener noreferrer" className="text-xs text-accent hover:underline">
            NVD - National Vulnerability Database (extern)
          </a>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-accent" />
            <span className="font-semibold text-text-primary text-sm">{t("brand")}</span>
            <span className="text-text-muted text-sm">{t("footer_desc")}</span>
          </div>
          <p className="text-xs text-text-muted">{t("footer_text")}</p>
        </div>
      </footer>
    </div>
  );
}
