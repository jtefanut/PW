import { Card, Badge, Button } from "@/components/ui";
import DataGuard from "@/components/DataGuard";
import ActionButton from "@/components/ActionButton";
import { Plus, Users } from "lucide-react";

export default function AwarenessPage() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Security Awareness</h1>
          <p className="text-text-muted text-sm">
            Training, quizzes, phishing simulations, statistics
          </p>
        </div>
        <ActionButton
          label="New Campaign"
          modalTitle="New Awareness Campaign"
          icon={<Plus className="w-4 h-4 mr-2" />}
          fields={[
            { name: "name", label: "Campaign Name", placeholder: "Q1 2025 Phishing Simulation" },
            { name: "type", label: "Type", type: "select", options: ["Phishing Simulation", "Training Course", "Quiz", "Video"] },
            { name: "description", label: "Description", type: "textarea", placeholder: "Describe the campaign..." },
          ]}
        />
      </div>

      <DataGuard>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Users Trained</p>
            <p className="text-xl font-bold text-text-primary mt-1">1,240</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Completion Rate</p>
            <p className="text-xl font-bold text-success mt-1">94%</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Phish Click Rate</p>
            <p className="text-xl font-bold text-warning mt-1">3.2%</p>
          </Card>
          <Card className="p-3">
            <p className="text-xs text-text-muted uppercase font-medium">Active Courses</p>
            <p className="text-xl font-bold text-text-primary mt-1">6</p>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card>
            <h3 className="font-bold text-text-primary mb-3">Course Completion</h3>
            <div className="space-y-2">
              {[
                ["Phishing Basics", "89%"],
                ["Password Security", "96%"],
                ["Safe Browsing", "91%"],
                ["Social Engineering", "87%"],
              ].map((course, i) => (
                <div key={i} className="flex justify-between items-center">
                  <div className="flex-1">
                    <div className="text-sm text-text-secondary">{course[0]}</div>
                    <div className="w-full bg-border rounded-full h-1.5 mt-1">
                      <div className="h-full bg-accent rounded-full" style={{ width: course[1] }} />
                    </div>
                  </div>
                  <span className="text-xs font-medium text-text-primary ml-4">{course[1]}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="font-bold text-text-primary mb-3">Recent Phishing Simulations</h3>
            <div className="space-y-2">
              {[
                ["Q4 2024 Simulation", "12% click rate", "2h ago"],
                ["Q3 2024 Simulation", "18% click rate", "3 months ago"],
                ["Q2 2024 Simulation", "24% click rate", "6 months ago"],
              ].map((sim, i) => (
                <div key={i} className="flex justify-between items-center p-2.5 rounded-lg border border-border-subtle bg-bg">
                  <div>
                    <div className="text-sm font-medium text-text-primary">{sim[0]}</div>
                    <div className="text-xs text-text-muted">{sim[1]}</div>
                  </div>
                  <span className="text-xs text-text-muted">{sim[2]}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </DataGuard>
    </div>
  );
}
