import { Card, Badge, Button } from "@/components/ui";
import DataGuard from "@/components/DataGuard";
import ActionButton from "@/components/ActionButton";
import { Plus } from "lucide-react";

export default function CompliancePage() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-text-primary">GRC & Compliance</h1>
          <p className="text-text-muted text-sm">
            ISO 27001, NIS2, GDPR, controls, evidence, assessments
          </p>
        </div>
        <ActionButton
          label="New Assessment"
          modalTitle="New Compliance Assessment"
          icon={<Plus className="w-4 h-4 mr-2" />}
          fields={[
            { name: "framework", label: "Framework", type: "select", options: ["ISO 27001", "NIS2", "GDPR", "NIST CSF"] },
            { name: "title", label: "Assessment Title", placeholder: "Annual ISO 27001 Review" },
            { name: "description", label: "Description", type: "textarea", placeholder: "Describe the assessment scope..." },
          ]}
        />
      </div>

      <DataGuard>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">ISO 27001</p>
            <p className="text-xl font-bold text-text-primary mt-1">78%</p>
            <div className="mt-2 h-1.5 bg-border rounded-full overflow-hidden">
              <div className="h-full bg-success" style={{ width: "78%" }} />
            </div>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">NIS2</p>
            <p className="text-xl font-bold text-text-primary mt-1">65%</p>
            <div className="mt-2 h-1.5 bg-border rounded-full overflow-hidden">
              <div className="h-full bg-warning" style={{ width: "65%" }} />
            </div>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">GDPR</p>
            <p className="text-xl font-bold text-text-primary mt-1">92%</p>
            <div className="mt-2 h-1.5 bg-border rounded-full overflow-hidden">
              <div className="h-full bg-success" style={{ width: "92%" }} />
            </div>
          </Card>
        </div>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-bg text-text-muted">
                <tr>
                  <th className="px-4 py-2 font-medium">Control ID</th>
                  <th className="px-4 py-2 font-medium">Title</th>
                  <th className="px-4 py-2 font-medium">Framework</th>
                  <th className="px-4 py-2 font-medium">Status</th>
                  <th className="px-4 py-2 font-medium">Last Assessed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {[
                  ["A.9.1.1", "Access control policy", "ISO 27001", "Implemented", "2024-10-15"],
                  ["A.12.1.2", "Change management", "ISO 27001", "Partially", "2024-09-22"],
                  ["NIS2-4", "Incident reporting", "NIS2", "Implemented", "2024-11-01"],
                  ["GDPR-32", "Security of processing", "GDPR", "Implemented", "2024-10-30"],
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-card/50">
                    <td className="px-4 py-2 text-text-secondary text-xs">{row[0]}</td>
                    <td className="px-4 py-2 text-text-secondary">{row[1]}</td>
                    <td className="px-4 py-2 text-text-secondary">{row[2]}</td>
                    <td className="px-4 py-2 text-text-secondary">
                      <Badge variant={row[3] === "Implemented" ? "success" : "warning"}>
                        {row[3]}
                      </Badge>
                    </td>
                    <td className="px-4 py-2 text-text-muted text-xs">{row[4]}</td>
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
