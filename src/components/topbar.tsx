"use client";

import { useState } from "react";
import { Badge, Button, Modal, Input, Select } from "@/components/ui";
import { useTheme } from "@/contexts/ThemeContext";
import { Sun, Moon } from "lucide-react";

export default function Topbar() {
  const { theme, toggleTheme } = useTheme();
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-bg/80 backdrop-blur-md border-b border-border px-6 py-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-64 px-3 py-1.5 rounded-md border border-border bg-card text-text-primary text-sm placeholder-text-muted focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all duration-150"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md text-text-secondary hover:bg-card hover:text-text-primary transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button className="p-2 rounded-md text-text-secondary hover:bg-card hover:text-text-primary transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <Badge variant="success">Online</Badge>
            <Button variant="outline" size="sm" onClick={() => setSettingsOpen(true)}>
              Settings
            </Button>
          </div>
        </div>
      </header>

      <Modal open={settingsOpen} onClose={() => setSettingsOpen(false)} title="Settings" hideFooter>
        <div className="space-y-4">
          <Select label="Theme" value={theme} onChange={(e) => toggleTheme()}>
            <option value="dark">Dark</option>
            <option value="light">Light</option>
          </Select>
          <Input label="Organization Name" placeholder="Acme Corp" />
          <Input label="Timezone" placeholder="UTC" />
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => setSettingsOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setSettingsOpen(false)}>
              Save
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
