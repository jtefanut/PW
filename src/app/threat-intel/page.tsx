import { Card, Badge, Button } from "@/components/ui";
import DataGuard from "@/components/DataGuard";
import ActionButton from "@/components/ActionButton";
import { ShieldAlert, Plus } from "lucide-react";

const MOCK_INDICATORS = [
  { id: "1", value: "185.220.101.42", type: "ip", confidence: 90, source: "AbuseIPDB", isActive: true },
  { id: "2", value: "evil-domain.xyz", type: "domain", confidence: 85, source: "URLhaus", isActive: true },
  { id: "3", value: "a1b2c3d4e5f6...", type: "hash", confidence: 75, source: "VirusTotal", isActive: true },
  { id: "4", value: "http://phish.site/login", type: "url", confidence: 95, source: "PhishTank", isActive: true },
  { id: "5", value: "malware@evil.com", type: "email", confidence: 80, source: "Spamhaus", isActive: true },
  { id: "6", value: "192.168.1.100", type: "ip", confidence: 60, source: "Internal", isActive: false },
];

export default function ThreatIntelPage() {
  const indicators = MOCK_INDICATORS;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Threat Intelligence</h1>
          <p className="text-text-muted text-sm">
            IOC management, threat actors, campaigns, feeds
          </p>
        </div>
        <ActionButton
          label="Add IOC"
          modalTitle="Add New Indicator"
          icon={<Plus className="w-4 h-4 mr-2" />}
          fields={[
            { name: "type", label: "Type", type: "select", options: ["ip", "domain", "url", "hash", "email"] },
            { name: "value", label: "Value", placeholder: "185.220.101.42" },
            { name: "confidence", label: "Confidence (0-100)", placeholder: "90" },
            { name: "source", label: "Source", placeholder: "AbuseIPDB" },
          ]}
        />
      </div>

      <DataGuard>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Total IOCs</p>
            <p className="text-xl font-bold text-text-primary mt-1">{indicators.length}</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Critical</p>
            <p className="text-xl font-bold text-critical mt-1">12</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Active Feeds</p>
            <p className="text-xl font-bold text-text-primary mt-1">4</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Last 24h</p>
            <p className="text-xl font-bold text-text-primary mt-1">89</p>
          </Card>
        </div>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-bg text-text-muted">
                <tr>
                  <th className="px-4 py-2 font-medium">Value</th>
                  <th className="px-4 py-2 font-medium">Type</th>
                  <th className="px-4 py-2 font-medium">Confidence</th>
                  <th className="px-4 py-2 font-medium">Source</th>
                  <th className="px-4 py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {indicators.map((ind) => (
                  <tr key={ind.id} className="hover:bg-card/50">
                    <td className="px-4 py-2 text-text-secondary text-xs">{ind.value}</td>
                    <td className="px-4 py-2 text-text-secondary">{ind.type}</td>
                    <td className="px-4 py-2 text-text-secondary">{ind.confidence}%</td>
                    <td className="px-4 py-2 text-text-secondary">{ind.source || "-"}</td>
                    <td className="px-4 py-2 text-text-secondary">
                      <Badge variant={ind.isActive ? "success" : "default"}>
                        {ind.isActive ? "Active" : "Inactive"}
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
