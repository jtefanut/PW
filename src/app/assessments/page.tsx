import { Card, Badge, Button } from "@/components/ui";
import DataGuard from "@/components/DataGuard";
import ActionButton from "@/components/ActionButton";
import { Plus } from "lucide-react";

export default function AssessmentsPage() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Security Assessments</h1>
          <p className="text-text-muted text-sm">
            Authorized assessments, findings, recommendations
          </p>
        </div>
        <ActionButton
          label="New Assessment"
          modalTitle="New Security Assessment"
          icon={<Plus className="w-4 h-4 mr-2" />}
          fields={[
            { name: "title", label: "Title", placeholder: "Annual Penetration Test" },
            { name: "type", label: "Type", type: "select", options: ["External", "Internal", "Compliance", "Cloud"] },
            { name: "assessor", label: "Assessor", placeholder: "SecureCorp" },
            { name: "description", label: "Description", type: "textarea", placeholder: "Describe the assessment scope..." },
          ]}
        />
      </div>

      <DataGuard>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Total Assessments</p>
            <p className="text-xl font-bold text-text-primary mt-1">12</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">In Progress</p>
            <p className="text-xl font-bold text-warning mt-1">3</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Completed</p>
            <p className="text-xl font-bold text-success mt-1">7</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Open Findings</p>
            <p className="text-xl font-bold text-critical mt-1">41</p>
          </Card>
        </div>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-bg text-text-muted">
                <tr>
                  <th className="px-4 py-2 font-medium">ID</th>
                  <th className="px-4 py-2 font-medium">Title</th>
                  <th className="px-4 py-2 font-medium">Type</th>
                  <th className="px-4 py-2 font-medium">Status</th>
                  <th className="px-4 py-2 font-medium">Assessor</th>
                  <th className="px-4 py-2 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {[
                  ["ASM-001", "Annual Penetration Test", "External", "Completed", "SecureCorp", "2024-10-15"],
                  ["ASM-002", "Internal Vulnerability Scan", "Internal", "In Progress", "SOC Team", "2024-11-20"],
                  ["ASM-003", "ISO 27001 Gap Analysis", "Compliance", "Completed", "CertBody", "2024-09-05"],
                  ["ASM-004", "Cloud Security Review", "Cloud", "Scheduled", "CloudSec", "2024-12-10"],
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-card/50">
                    <td className="px-4 py-2 text-text-secondary text-xs">{row[0]}</td>
                    <td className="px-4 py-2 text-text-secondary">{row[1]}</td>
                    <td className="px-4 py-2 text-text-secondary">{row[2]}</td>
                    <td className="px-4 py-2 text-text-secondary">
                      <Badge variant={row[3] === "Completed" ? "success" : "warning"}>
                        {row[3]}
                      </Badge>
                    </td>
                    <td className="px-4 py-2 text-text-secondary">{row[4]}</td>
                    <td className="px-4 py-2 text-text-muted text-xs">{row[5]}</td>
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
