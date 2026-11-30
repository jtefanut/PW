import { Card, Badge, Button } from "@/components/ui";
import DataGuard from "@/components/DataGuard";
import ActionButton from "@/components/ActionButton";
import { Plus } from "lucide-react";

export default function RisksPage() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Risk Management</h1>
          <p className="text-text-muted text-sm">
            Risk register, probability, impact, scoring, mitigation
          </p>
        </div>
        <ActionButton
          label="Add Risk"
          modalTitle="Add New Risk"
          icon={<Plus className="w-4 h-4 mr-2" />}
          fields={[
            { name: "title", label: "Risk Title", placeholder: "Unpatched internet-facing server" },
            { name: "probability", label: "Probability", type: "select", options: ["low", "medium", "high"] },
            { name: "impact", label: "Impact", type: "select", options: ["low", "medium", "high", "critical"] },
            { name: "description", label: "Description", type: "textarea", placeholder: "Describe the risk..." },
          ]}
        />
      </div>

      <DataGuard>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Open Risks</p>
            <p className="text-xl font-bold text-text-primary mt-1">24</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Critical</p>
            <p className="text-xl font-bold text-critical mt-1">5</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Mitigated</p>
            <p className="text-xl font-bold text-success mt-1">12</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Accepted</p>
            <p className="text-xl font-bold text-text-primary mt-1">7</p>
          </Card>
        </div>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-bg text-text-muted">
                <tr>
                  <th className="px-4 py-2 font-medium">ID</th>
                  <th className="px-4 py-2 font-medium">Title</th>
                  <th className="px-4 py-2 font-medium">Probability</th>
                  <th className="px-4 py-2 font-medium">Impact</th>
                  <th className="px-4 py-2 font-medium">Score</th>
                  <th className="px-4 py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {[
                  ["RISK-001", "Unpatched internet-facing server", "High", "High", "25", "Open"],
                  ["RISK-002", "No MFA on admin accounts", "Medium", "Critical", "20", "Mitigating"],
                  ["RISK-003", "Legacy Windows 2008 R2", "High", "Medium", "18", "Open"],
                  ["RISK-004", "Third-party vendor access", "Low", "High", "10", "Accepted"],
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-card/50">
                    <td className="px-4 py-2 text-text-secondary text-xs">{row[0]}</td>
                    <td className="px-4 py-2 text-text-secondary">{row[1]}</td>
                    <td className="px-4 py-2 text-text-secondary">{row[2]}</td>
                    <td className="px-4 py-2 text-text-secondary">{row[3]}</td>
                    <td className="px-4 py-2 text-text-secondary">{row[4]}</td>
                    <td className="px-4 py-2 text-text-secondary">{row[5]}</td>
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
