import { prisma } from "@/lib/prisma";
import { Card, Badge } from "@/components/ui";
import KPICard from "@/components/kpi-card";
import DataGuard from "@/components/DataGuard";
import { ShieldAlert, Activity, Database, Clock } from "lucide-react";

export default async function DashboardPage() {
  const [orgCount, assetCount, incidentCount, vulnCount] = await Promise.all([
    prisma.organization.count(),
    prisma.asset.count(),
    prisma.incident.count(),
    prisma.assetVulnerability.count(),
  ]).catch(() => [0, 0, 0, 0]);

  const recentIncidents = await prisma.incident
    .findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { organization: true },
    })
    .catch(() => []);

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-lg font-bold text-text-primary">Dashboard</h1>
          <p className="text-text-muted text-xs">
            Security Operations Center overview
          </p>
        </div>
        <Badge variant="success">All Systems Operational</Badge>
      </div>

      <DataGuard>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
        <KPICard
          title="Organizations"
          value={orgCount}
          change="+2 this month"
          icon={<ShieldAlert className="w-5 h-5" />}
        />
        <KPICard
          title="Assets Monitored"
          value={assetCount}
          icon={<Database className="w-5 h-5" />}
        />
        <KPICard
          title="Active Incidents"
          value={incidentCount}
          icon={<Activity className="w-5 h-5" />}
        />
        <KPICard
          title="Vulnerabilities"
          value={vulnCount}
          icon={<Clock className="w-5 h-5" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
        <Card>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-base font-bold text-text-primary">Recent Incidents</h2>
            <a href="/incidents" className="text-xs text-accent hover:underline">
              View all
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-bg text-text-muted">
                <tr>
                  <th className="px-4 py-2 font-medium">ID</th>
                  <th className="px-4 py-2 font-medium">Title</th>
                  <th className="px-4 py-2 font-medium">Severity</th>
                  <th className="px-4 py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {recentIncidents.map((inc) => (
                  <tr key={inc.id} className="hover:bg-card/50">
                    <td className="px-4 py-2 text-text-secondary text-xs">
                      {inc.title.slice(0, 8)}
                    </td>
                    <td className="px-4 py-2 text-text-secondary">{inc.title}</td>
                    <td className="px-4 py-2 text-text-secondary">
                      <Badge
                        variant={
                          inc.severity === "critical"
                            ? "danger"
                            : inc.severity === "high"
                              ? "warning"
                              : "info"
                        }
                      >
                        {inc.severity}
                      </Badge>
                    </td>
                    <td className="px-4 py-2 text-text-secondary">
                      <Badge variant="default">{inc.status}</Badge>
                    </td>
                  </tr>
                ))}
                {recentIncidents.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-3 text-center text-text-muted text-sm">
                      No incidents found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-base font-bold text-text-primary">Asset Criticality</h2>
          </div>
          <div className="h-48 flex items-end gap-2 p-3">
            {[45, 120, 80, 200, 110, 60, 150].map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-accent rounded-t-sm"
                style={{ height: `${h}px` }}
              />
            ))}
          </div>
          <div className="flex justify-between text-xs text-text-muted mt-2">
            <span>Low</span>
            <span>Medium</span>
            <span>High</span>
            <span>Critical</span>
          </div>
        </Card>
      </div>
      </DataGuard>
    </div>
  );
}
