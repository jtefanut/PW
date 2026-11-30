import { Card, Badge, Button } from "@/components/ui";
import DataGuard from "@/components/DataGuard";
import ActionButton from "@/components/ActionButton";
import { Activity, Plus } from "lucide-react";

export default function SiemPage() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-text-primary">SIEM & Log Management</h1>
          <p className="text-text-muted text-sm">
            Ingestion, normalization, correlation, detection rules
          </p>
        </div>
        <ActionButton
          label="Add Log Source"
          modalTitle="Add Log Source"
          icon={<Plus className="w-4 h-4 mr-2" />}
          fields={[
            { name: "name", label: "Source Name", placeholder: "Windows Event Logs" },
            { name: "type", label: "Type", type: "select", options: ["syslog", "windows", "json", "api", "custom"] },
            { name: "endpoint", label: "Endpoint", placeholder: "https://logs.example.com" },
          ]}
        />
      </div>

      <DataGuard>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Log Sources</p>
            <p className="text-xl font-bold text-text-primary mt-1">8</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Events (24h)</p>
            <p className="text-xl font-bold text-text-primary mt-1">452,310</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Active Alerts</p>
            <p className="text-xl font-bold text-critical mt-1">23</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Rules</p>
            <p className="text-xl font-bold text-text-primary mt-1">156</p>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card>
            <h3 className="font-bold text-text-primary mb-3">Events per Hour</h3>
            <div className="h-48 flex items-end gap-2 p-3">
              {[120, 240, 180, 320, 280, 410, 350, 480, 520, 450, 600, 580].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 bg-accent rounded-t-sm"
                  style={{ height: `${h / 10}px` }}
                />
              ))}
            </div>
            <div className="flex justify-between text-xs text-text-muted mt-2">
              <span>00:00</span>
              <span>06:00</span>
              <span>12:00</span>
              <span>18:00</span>
              <span>23:00</span>
            </div>
          </Card>

          <Card>
            <h3 className="font-bold text-text-primary mb-3">Recent Alerts</h3>
            <div className="space-y-2">
              {[
                ["Failed SSH login", "10.0.1.50", "High", "5m ago"],
                ["Multiple failed logins", "10.0.2.100", "Medium", "12m ago"],
                ["Suspicious outbound connection", "10.0.1.10", "High", "45m ago"],
                ["Port scan detected", "10.0.5.20", "Medium", "2h ago"],
              ].map((alert, i) => (
                <div key={i} className="flex justify-between items-center p-2.5 rounded-lg border border-border-subtle bg-bg">
                  <div>
                    <div className="text-sm font-medium text-text-primary">{alert[0]}</div>
                    <div className="text-xs text-text-muted">{alert[1]}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={alert[2] === "High" ? "warning" : "info"}>
                      {alert[2]}
                    </Badge>
                    <span className="text-xs text-text-muted">{alert[3]}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </DataGuard>
    </div>
  );
}
