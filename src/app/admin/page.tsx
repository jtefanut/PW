import { Card, Badge, Button } from "@/components/ui";
import DataGuard from "@/components/DataGuard";
import ActionButton from "@/components/ActionButton";
import { Plus, Users } from "lucide-react";

export default function AdminPage() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Enterprise Administration</h1>
          <p className="text-text-muted text-sm">
            Multi-tenancy, RBAC, users, API keys, audit logs
          </p>
        </div>
        <ActionButton
          label="New User"
          modalTitle="Create New User"
          icon={<Plus className="w-4 h-4 mr-2" />}
          fields={[
            { name: "firstName", label: "First Name", placeholder: "Sarah" },
            { name: "lastName", label: "Last Name", placeholder: "Connor" },
            { name: "email", label: "Email", placeholder: "sarah@acme.com" },
            { name: "role", label: "Role", type: "select", options: ["Org Admin", "SOC Analyst", "Security Engineer", "Auditor", "Read-only User"] },
            { name: "organization", label: "Organization", placeholder: "Acme Corp" },
          ]}
        />
      </div>

      <DataGuard>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Organizations</p>
            <p className="text-xl font-bold text-text-primary mt-1">3</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Users</p>
            <p className="text-xl font-bold text-text-primary mt-1">47</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">API Keys</p>
            <p className="text-xl font-bold text-text-primary mt-1">8</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Audit Events</p>
            <p className="text-xl font-bold text-text-primary mt-1">12,840</p>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card>
            <h3 className="font-bold text-text-primary mb-3">Users</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-bg text-text-muted">
                  <tr>
                    <th className="px-4 py-2 font-medium">Name</th>
                    <th className="px-4 py-2 font-medium">Email</th>
                    <th className="px-4 py-2 font-medium">Role</th>
                    <th className="px-4 py-2 font-medium">Org</th>
                    <th className="px-4 py-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {[
                    ["Sarah Connor", "sarah@acme.com", "Org Admin", "Acme Corp", "Active"],
                    ["Mike Ross", "mike@acme.com", "SOC Analyst", "Acme Corp", "Active"],
                    ["Alex Rivera", "alex@globex.com", "Security Eng", "Globex", "Active"],
                    ["John Smith", "john@globex.com", "Auditor", "Globex", "Active"],
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-card/50">
                      <td className="px-4 py-2 text-text-secondary">{row[0]}</td>
                      <td className="px-4 py-2 text-text-secondary text-xs">{row[1]}</td>
                      <td className="px-4 py-2 text-text-secondary">{row[2]}</td>
                      <td className="px-4 py-2 text-text-secondary">{row[3]}</td>
                      <td className="px-4 py-2 text-text-secondary">{row[4]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card>
            <h3 className="font-bold text-text-primary mb-3">Audit Log (Recent)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-bg text-text-muted">
                  <tr>
                    <th className="px-4 py-2 font-medium">Time</th>
                    <th className="px-4 py-2 font-medium">User</th>
                    <th className="px-4 py-2 font-medium">Action</th>
                    <th className="px-4 py-2 font-medium">Entity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {[
                    ["10:42:15", "sarah@acme.com", "asset.create", "WEB-PROD-02"],
                    ["10:38:02", "mike@acme.com", "incident.update", "INC-001"],
                    ["10:35:44", "alex@globex.com", "vulnerability.patch", "CVE-2024-12345"],
                    ["10:30:11", "john@globex.com", "report.download", "Monthly Security Report"],
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-card/50">
                      <td className="px-4 py-2 text-text-muted text-xs">{row[0]}</td>
                      <td className="px-4 py-2 text-text-secondary text-xs">{row[1]}</td>
                      <td className="px-4 py-2 text-text-secondary">{row[2]}</td>
                      <td className="px-4 py-2 text-text-secondary text-xs">{row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </DataGuard>
    </div>
  );
}
