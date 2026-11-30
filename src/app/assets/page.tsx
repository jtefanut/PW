import { Card, Badge, Button } from "@/components/ui";
import { DataTable } from "@/components/data-table";
import { Database, Search } from "lucide-react";
import DataGuard from "@/components/DataGuard";
import ActionButton from "@/components/ActionButton";

const MOCK_ASSETS = [
  { name: "WEB-PROD-01", type: "server", criticality: "critical", ipAddress: "10.0.1.10", owner: "Infra Team", isActive: "Active" },
  { name: "DB-PROD-01", type: "server", criticality: "critical", ipAddress: "10.0.1.20", owner: "Infra Team", isActive: "Active" },
  { name: "MAIL-EXCHANGE-01", type: "server", criticality: "high", ipAddress: "10.0.1.30", owner: "Infra Team", isActive: "Active" },
  { name: "WKS-MARKETING-45", type: "workstation", criticality: "medium", ipAddress: "10.0.5.45", owner: "John Doe", isActive: "Active" },
  { name: "WKS-FINANCE-12", type: "workstation", criticality: "high", ipAddress: "10.0.5.12", owner: "Jane Smith", isActive: "Active" },
  { name: "FW-EDGE-01", type: "network", criticality: "critical", ipAddress: "10.0.0.1", owner: "Network Team", isActive: "Active" },
  { name: "APP-CRM-01", type: "application", criticality: "high", ipAddress: "10.0.2.5", owner: "Dev Team", isActive: "Active" },
  { name: "DOMAIN-ACME", type: "domain", criticality: "high", ipAddress: "-", owner: "IT Admin", isActive: "Active" },
  { name: "CLOUD-AWS-01", type: "cloud", criticality: "medium", ipAddress: "-", owner: "Cloud Team", isActive: "Active" },
  { name: "IOT-SENSOR-03", type: "iot", criticality: "low", ipAddress: "10.0.6.3", owner: "IoT Team", isActive: "Inactive" },
];

export default function AssetsPage() {
  const assets = MOCK_ASSETS;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Asset Management</h1>
          <p className="text-text-muted text-sm">
            Inventory, ownership, criticality, relationships
          </p>
        </div>
        <ActionButton
          label="Add Asset"
          modalTitle="Add New Asset"
          icon={<Database className="w-4 h-4 mr-2" />}
          fields={[
            { name: "name", label: "Asset Name", placeholder: "WEB-PROD-01" },
            { name: "type", label: "Type", type: "select", options: ["server", "workstation", "network", "application", "domain", "cloud", "iot"] },
            { name: "criticality", label: "Criticality", type: "select", options: ["low", "medium", "high", "critical"] },
            { name: "ipAddress", label: "IP Address", placeholder: "10.0.1.10" },
            { name: "owner", label: "Owner", placeholder: "Infra Team" },
          ]}
        />
      </div>

      <DataGuard>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Total Assets</p>
            <p className="text-xl font-bold text-text-primary mt-1">{assets.length}</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Critical</p>
            <p className="text-xl font-bold text-critical mt-1">
              {assets.filter((a) => a.criticality === "critical").length}
            </p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Servers</p>
            <p className="text-xl font-bold text-text-primary mt-1">
              {assets.filter((a) => a.type === "server").length}
            </p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Workstations</p>
            <p className="text-xl font-bold text-text-primary mt-1">
              {assets.filter((a) => a.type === "workstation").length}
            </p>
          </Card>
        </div>

        <Card>
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-text-muted" />
              <input
                className="pl-2 text-sm outline-none bg-transparent text-text-primary placeholder-text-muted"
                placeholder="Search assets..."
              />
            </div>
          </div>
          <DataTable
            columns={[
              { key: "name", header: "Name" },
              { key: "type", header: "Type" },
              { key: "criticality", header: "Criticality" },
              { key: "ipAddress", header: "IP Address" },
              { key: "owner", header: "Owner" },
              { key: "isActive", header: "Status" },
            ]}
            data={assets}
          />
        </Card>
      </DataGuard>
    </div>
  );
}
