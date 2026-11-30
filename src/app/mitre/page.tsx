import { Card, Badge, Button } from "@/components/ui";
import DataGuard from "@/components/DataGuard";
import ActionButton from "@/components/ActionButton";
import { ShieldAlert, Search } from "lucide-react";

export default function MitrePage() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-text-primary">MITRE ATT&CK Explorer</h1>
          <p className="text-text-muted text-sm">
            Tactics, techniques, sub-techniques, groups, software
          </p>
        </div>
        <ActionButton
          label="Search Techniques"
          modalTitle="Search MITRE Techniques"
          icon={<Search className="w-4 h-4 mr-2" />}
          fields={[
            { name: "query", label: "Search Query", placeholder: "T1059 - Command and Scripting Interpreter" },
            { name: "tactic", label: "Tactic", type: "select", options: ["Reconnaissance", "Initial Access", "Execution", "Persistence", "Privilege Escalation", "Defense Evasion", "Credential Access", "Discovery", "Lateral Movement", "Collection", "Exfiltration", "Impact"] },
          ]}
        />
      </div>

      <DataGuard>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Tactics</p>
            <p className="text-xl font-bold text-text-primary mt-1">14</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Techniques</p>
            <p className="text-xl font-bold text-text-primary mt-1">193</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Covered</p>
            <p className="text-xl font-bold text-success mt-1">67%</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Threat Groups</p>
            <p className="text-xl font-bold text-text-primary mt-1">12</p>
          </Card>
        </div>

        <Card>
          <div className="overflow-x-auto p-4">
            <div className="flex gap-2">
              {[
                { name: "Reconnaissance", techniques: 12 },
                { name: "Resource Development", techniques: 8 },
                { name: "Initial Access", techniques: 15 },
                { name: "Execution", techniques: 11 },
                { name: "Persistence", techniques: 14 },
                { name: "Privilege Escalation", techniques: 10 },
              ].map((tactic, i) => (
                <div key={i} className="min-w-[140px] bg-bg rounded-lg border border-border-subtle p-3">
                  <h4 className="text-sm font-semibold text-text-primary mb-1">{tactic.name}</h4>
                  <p className="text-xs text-text-muted">{tactic.techniques} techniques</p>
                  <div className="mt-2 h-1 bg-border rounded-full overflow-hidden">
                    <div className="h-full bg-accent" style={{ width: `${(tactic.techniques / 15) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </DataGuard>
    </div>
  );
}
