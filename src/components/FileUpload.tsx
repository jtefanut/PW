"use client";

import { useState, useCallback, useRef } from "react";
import { useUpload, UploadedFile } from "@/contexts/UploadContext";
import { Button } from "@/components/ui";
import { Upload, FileText, FileSpreadsheet, X, Check } from "lucide-react";

function parseCSV(text: string): { headers: string[]; rows: Record<string, string>[] } {
  const lines = text.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length === 0) return { headers: [], rows: [] };
  const headers = lines[0].split(",").map((h) => h.trim().replace(/^"|"$/g, ""));
  const rows = lines.slice(1).map((line) => {
    const values = line.split(",").map((v) => v.trim().replace(/^"|"$/g, ""));
    const row: Record<string, string> = {};
    headers.forEach((h, i) => {
      row[h] = values[i] || "";
    });
    return row;
  });
  return { headers, rows };
}

export default function FileUpload() {
  const { addFile, files, removeFile } = useUpload();
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    async (fileList: FileList) => {
      setUploading(true);
      for (let i = 0; i < fileList.length; i++) {
        const file = fileList[i];
        const ext = file.name.split(".").pop()?.toLowerCase();
        if (ext !== "csv" && ext !== "pdf") continue;

        const reader = new FileReader();
        const data = await new Promise<string>((resolve) => {
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });

        const uploaded: UploadedFile = {
          name: file.name,
          type: ext as "csv" | "pdf",
          size: file.size,
          data,
        };

        if (ext === "csv") {
          const text = await new Promise<string>((resolve) => {
            const r = new FileReader();
            r.onload = () => resolve(r.result as string);
            r.readAsText(file);
          });
          const { headers, rows } = parseCSV(text);
          uploaded.headers = headers;
          uploaded.parsedData = rows;
        }

        addFile(uploaded);
      }
      setUploading(false);
    },
    [addFile]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      if (e.dataTransfer.files.length > 0) {
        handleFiles(e.dataTransfer.files);
      }
    },
    [handleFiles]
  );

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const onDragLeave = useCallback(() => {
    setDragOver(false);
  }, []);

  const onClick = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const onChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        handleFiles(e.target.files);
      }
    },
    [handleFiles]
  );

  return (
    <div className="space-y-2">
      {/* Compact drop zone */}
      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onClick={onClick}
        className={`border border-dashed rounded-md px-4 py-2 text-center cursor-pointer transition-all duration-200 flex items-center justify-center gap-3 ${
          dragOver
            ? "border-accent bg-accent/5"
            : "border-border hover:border-accent/50 hover:bg-card/50"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".csv,.pdf"
          multiple
          onChange={onChange}
          className="hidden"
        />
        <Upload className="w-4 h-4 text-accent" />
        <span className="text-xs text-text-muted">
          {uploading ? "Uploading..." : "Drop CSV/PDF here or click to browse"}
        </span>
      </div>

      {/* Uploaded files - compact */}
      {files.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {files.map((file) => (
            <div
              key={file.name}
              className="flex items-center gap-2 px-2 py-1 rounded border border-border bg-card text-xs"
            >
              {file.type === "csv" ? (
                <FileSpreadsheet className="w-3.5 h-3.5 text-success" />
              ) : (
                <FileText className="w-3.5 h-3.5 text-critical" />
              )}
              <span className="text-text-secondary truncate max-w-[120px]">{file.name}</span>
              <button
                onClick={() => removeFile(file.name)}
                className="p-0.5 rounded text-text-muted hover:text-critical transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
