import { Card, Badge, Button } from "@/components/ui";
import DataGuard from "@/components/DataGuard";
import ActionButton from "@/components/ActionButton";
import { ShieldAlert, Plus } from "lucide-react";

const MOCK_VULNS = [
  { id: "1", cveId: "CVE-2024-12345", title: "RCE in Apache Log4j", severity: "critical", cvss: "9.8", asset: "WEB-PROD-01", status: "open", discoveredAt: "2024-11-28" },
  { id: "2", cveId: "CVE-2024-12346", title: "Privilege escalation in Windows", severity: "high", cvss: "7.8", asset: "WKS-FINANCE-12", status: "mitigating", discoveredAt: "2024-11-27" },
  { id: "3", cveId: "CVE-2024-12347", title: "XSS in WordPress plugin", severity: "medium", cvss: "6.1", asset: "APP-CRM-01", status: "open", discoveredAt: "2024-11-26" },
  { id: "4", cveId: "CVE-2024-12348", title: "Information disclosure in SSH", severity: "low", cvss: "3.7", asset: "DB-PROD-01", status: "fixed", discoveredAt: "2024-11-25" },
  { id: "5", cveId: "CVE-2024-12349", title: "SQL injection in web app", severity: "high", cvss: "8.1", asset: "WEB-PROD-01", status: "open", discoveredAt: "2024-11-24" },
  { id: "6", cveId: "CVE-2024-12350", title: "Buffer overflow in OpenSSL", severity: "critical", cvss: "9.1", asset: "FW-EDGE-01", status: "open", discoveredAt: "2024-11-23" },
];

export default function VulnerabilitiesPage() {
  const vulns = MOCK_VULNS;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Vulnerability Management</h1>
          <p className="text-text-muted text-sm">
            CVE, CVSS, CISA KEV, asset mapping, remediation
          </p>
        </div>
        <ActionButton
          label="Import CVE"
          modalTitle="Import CVE Data"
          icon={<Plus className="w-4 h-4 mr-2" />}
          fields={[
            { name: "cveId", label: "CVE ID", placeholder: "CVE-2024-XXXX" },
            { name: "title", label: "Title", placeholder: "RCE in Apache Log4j" },
            { name: "severity", label: "Severity", type: "select", options: ["low", "medium", "high", "critical"] },
            { name: "cvss", label: "CVSS Score", placeholder: "9.8" },
          ]}
        />
      </div>

      <DataGuard>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Total CVEs</p>
            <p className="text-xl font-bold text-text-primary mt-1">{vulns.length}</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Critical</p>
            <p className="text-xl font-bold text-critical mt-1">
              {vulns.filter((v) => v.severity === "critical").length}
            </p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Exploitable</p>
            <p className="text-xl font-bold text-warning mt-1">12</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Patched</p>
            <p className="text-xl font-bold text-success mt-1">
              {vulns.filter((v) => v.status === "fixed").length}
            </p>
          </Card>
        </div>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-bg text-text-muted">
                <tr>
                  <th className="px-4 py-2 font-medium">CVE ID</th>
                  <th className="px-4 py-2 font-medium">Asset</th>
                  <th className="px-4 py-2 font-medium">Severity</th>
                  <th className="px-4 py-2 font-medium">Status</th>
                  <th className="px-4 py-2 font-medium">Discovered</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {vulns.map((v) => (
                  <tr key={v.id} className="hover:bg-card/50">
                    <td className="px-4 py-2 text-text-secondary text-xs">{v.cveId}</td>
                    <td className="px-4 py-2 text-text-secondary">{v.asset}</td>
                    <td className="px-4 py-2 text-text-secondary">
                      <Badge variant={v.severity === "critical" ? "danger" : "warning"}>
                        {v.severity}
                      </Badge>
                    </td>
                    <td className="px-4 py-2 text-text-secondary">
                      <Badge variant={v.status === "fixed" ? "success" : "default"}>
                        {v.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-2 text-text-muted text-xs">{v.discoveredAt}</td>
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
