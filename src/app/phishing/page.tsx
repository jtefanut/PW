import { Card, Badge, Button } from "@/components/ui";
import DataGuard from "@/components/DataGuard";
import ActionButton from "@/components/ActionButton";
import { Mail, Plus } from "lucide-react";

const MOCK_PHISHING = [
  { id: "1", sender: "security@paypal-verif.com", subject: "Account verification required", riskScore: "92/100", spf: "Fail", dmarc: "Fail", status: "Quarantined" },
  { id: "2", sender: "invoice@quickbooks.net", subject: "Invoice #INV-4421", riskScore: "15/100", spf: "Pass", dmarc: "Pass", status: "Clean" },
  { id: "3", sender: "hr@company-payroll.xyz", subject: "Salary statement December", riskScore: "88/100", spf: "Fail", dmarc: "Fail", status: "Quarantined" },
  { id: "4", sender: "newsletter@github.com", subject: "GitHub Security Update", riskScore: "5/100", spf: "Pass", dmarc: "Pass", status: "Clean" },
];

export default function PhishingPage() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Phishing & Email Security</h1>
          <p className="text-text-muted text-sm">
            URL analysis, email headers, SPF/DKIM/DMARC, risk scoring
          </p>
        </div>
        <ActionButton
          label="Analyze Message"
          modalTitle="Analyze Email/Message"
          icon={<Plus className="w-4 h-4 mr-2" />}
          fields={[
            { name: "sender", label: "Sender", placeholder: "sender@example.com" },
            { name: "subject", label: "Subject", placeholder: "Account verification required" },
            { name: "body", label: "Message Body", type: "textarea", placeholder: "Paste message content..." },
          ]}
        />
      </div>

      <DataGuard>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Messages Analyzed</p>
            <p className="text-xl font-bold text-text-primary mt-1">3,891</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Phishing Detected</p>
            <p className="text-xl font-bold text-critical mt-1">87</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Spoofed Domains</p>
            <p className="text-xl font-bold text-warning mt-1">23</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Quarantined</p>
            <p className="text-xl font-bold text-text-primary mt-1">12</p>
          </Card>
        </div>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-bg text-text-muted">
                <tr>
                  <th className="px-4 py-2 font-medium">Sender</th>
                  <th className="px-4 py-2 font-medium">Subject</th>
                  <th className="px-4 py-2 font-medium">Risk Score</th>
                  <th className="px-4 py-2 font-medium">SPF</th>
                  <th className="px-4 py-2 font-medium">DMARC</th>
                  <th className="px-4 py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {MOCK_PHISHING.map((row) => (
                  <tr key={row.id} className="hover:bg-card/50">
                    <td className="px-4 py-2 text-text-secondary text-xs">{row.sender}</td>
                    <td className="px-4 py-2 text-text-secondary">{row.subject}</td>
                    <td className="px-4 py-2 text-text-secondary text-xs">{row.riskScore}</td>
                    <td className="px-4 py-2 text-text-secondary">{row.spf}</td>
                    <td className="px-4 py-2 text-text-secondary">{row.dmarc}</td>
                    <td className="px-4 py-2 text-text-secondary">
                      <Badge variant={row.status === "Quarantined" ? "danger" : "success"}>
                        {row.status}
                      </Badge>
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
