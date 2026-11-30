import { Card, Badge, Button } from "@/components/ui";
import DataGuard from "@/components/DataGuard";
import ActionButton from "@/components/ActionButton";
import { Plus, Download } from "lucide-react";

export default function ReportsPage() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Analytics & Reporting</h1>
          <p className="text-text-muted text-sm">
            KPIs, trends, PDF/CSV export, executive reports
          </p>
        </div>
        <ActionButton
          label="New Report"
          modalTitle="Generate New Report"
          icon={<Plus className="w-4 h-4 mr-2" />}
          fields={[
            { name: "title", label: "Report Title", placeholder: "Monthly Security Report" },
            { name: "type", label: "Type", type: "select", options: ["Executive", "Technical", "Operations", "Compliance"] },
            { name: "format", label: "Format", type: "select", options: ["PDF", "CSV", "Both"] },
          ]}
        />
      </div>

      <DataGuard>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Reports Generated</p>
            <p className="text-xl font-bold text-text-primary mt-1">156</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Scheduled</p>
            <p className="text-xl font-bold text-text-primary mt-1">12</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Last 24h</p>
            <p className="text-xl font-bold text-text-primary mt-1">4</p>
          </Card>
        </div>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-bg text-text-muted">
                <tr>
                  <th className="px-4 py-2 font-medium">Title</th>
                  <th className="px-4 py-2 font-medium">Type</th>
                  <th className="px-4 py-2 font-medium">Format</th>
                  <th className="px-4 py-2 font-medium">Generated</th>
                  <th className="px-4 py-2 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {[
                  ["Monthly Security Report", "Executive", "PDF", "2h ago", "Download"],
                  ["Vulnerability Summary", "Technical", "CSV", "5h ago", "Download"],
                  ["Incident Response Report", "Operations", "PDF", "1d ago", "Download"],
                  ["Compliance Status - ISO 27001", "Compliance", "PDF", "2d ago", "Download"],
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-card/50">
                    <td className="px-4 py-2 text-text-secondary">{row[0]}</td>
                    <td className="px-4 py-2 text-text-secondary">{row[1]}</td>
                    <td className="px-4 py-2 text-text-secondary">{row[2]}</td>
                    <td className="px-4 py-2 text-text-muted text-xs">{row[3]}</td>
                    <td className="px-4 py-2">
                      <button className="text-xs font-medium text-accent hover:underline">
                        {row[4]}
                      </button>
                    </td>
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
