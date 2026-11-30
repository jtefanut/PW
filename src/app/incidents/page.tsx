import { Card, Badge } from "@/components/ui";
import DataGuard from "@/components/DataGuard";
import ActionButton from "@/components/ActionButton";
import { Activity, Plus } from "lucide-react";

const MOCK_INCIDENTS = [
  { id: "INC-001", title: "Suspicious login detected in Brussels office", severity: "high", status: "open", assignedTo: "Sarah Connor", startedAt: "2h ago" },
  { id: "INC-002", title: "Phishing campaign targeting Finance department", severity: "critical", status: "investigating", assignedTo: "Mike Ross", startedAt: "5h ago" },
  { id: "INC-003", title: "Malware detected on workstation WKS-44", severity: "high", status: "resolved", assignedTo: "Sarah Connor", startedAt: "1d ago" },
  { id: "INC-004", title: "Data exfiltration attempt from DB server", severity: "critical", status: "open", assignedTo: "Alex Rivera", startedAt: "3d ago" },
  { id: "INC-005", title: "Unauthorized access to admin panel", severity: "medium", status: "resolved", assignedTo: "John Smith", startedAt: "4d ago" },
  { id: "INC-006", title: "DDoS attack on web server", severity: "high", status: "resolved", assignedTo: "Mike Ross", startedAt: "6d ago" },
];

export default function IncidentsPage() {
  const incidents = MOCK_INCIDENTS;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Incident Response</h1>
          <p className="text-text-muted text-sm">
            Tickets, severity, evidence, timeline, workflows
          </p>
        </div>
        <ActionButton
          label="New Incident"
          modalTitle="Create New Incident"
          icon={<Plus className="w-4 h-4 mr-2" />}
          fields={[
            { name: "title", label: "Title", placeholder: "Suspicious login detected" },
            { name: "severity", label: "Severity", type: "select", options: ["low", "medium", "high", "critical"] },
            { name: "description", label: "Description", type: "textarea", placeholder: "Describe the incident..." },
            { name: "assignedTo", label: "Assign To", placeholder: "Sarah Connor" },
          ]}
        />
      </div>

      <DataGuard>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Open Incidents</p>
            <p className="text-xl font-bold text-critical mt-1">
              {incidents.filter((i) => i.status === "open").length}
            </p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Critical</p>
            <p className="text-xl font-bold text-critical mt-1">
              {incidents.filter((i) => i.severity === "critical").length}
            </p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Resolved Today</p>
            <p className="text-xl font-bold text-success mt-1">4</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">MTTR</p>
            <p className="text-xl font-bold text-text-primary mt-1">4.2h</p>
          </Card>
        </div>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-bg text-text-muted">
                <tr>
                  <th className="px-4 py-2 font-medium">ID</th>
                  <th className="px-4 py-2 font-medium">Title</th>
                  <th className="px-4 py-2 font-medium">Severity</th>
                  <th className="px-4 py-2 font-medium">Status</th>
                  <th className="px-4 py-2 font-medium">Assigned To</th>
                  <th className="px-4 py-2 font-medium">Started</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {incidents.map((inc) => (
                  <tr key={inc.id} className="hover:bg-card/50">
                    <td className="px-4 py-2 text-text-secondary text-xs">{inc.id}</td>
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
                      <Badge
                        variant={
                          inc.status === "open"
                            ? "danger"
                            : inc.status === "investigating"
                              ? "warning"
                              : "success"
                        }
                      >
                        {inc.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-2 text-text-secondary">{inc.assignedTo}</td>
                    <td className="px-4 py-2 text-text-muted text-xs">{inc.startedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </DataGuard>
    </div>
  );
}
