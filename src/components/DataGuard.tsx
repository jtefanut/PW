"use client";

import { useUpload } from "@/contexts/UploadContext";
import FileUpload from "@/components/FileUpload";
import { AlertCircle } from "lucide-react";

interface DataGuardProps {
  children: React.ReactNode;
  title?: string;
}

export default function DataGuard({ children, title }: DataGuardProps) {
  const { hasFiles } = useUpload();

  return (
    <div className="space-y-3">
      {!hasFiles && (
        <div className="flex items-center gap-2 p-2 rounded border border-warning/20 bg-warning/5">
          <AlertCircle className="w-4 h-4 text-warning flex-shrink-0" />
          <p className="text-xs text-text-muted">
            No files uploaded yet. Upload a CSV or PDF to import data, or use the buttons above to add entries.
          </p>
        </div>
      )}
      <FileUpload />
      {children}
    </div>
  );
}
