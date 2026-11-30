"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";

export interface UploadedFile {
  name: string;
  type: "csv" | "pdf";
  size: number;
  data: string; // base64 or parsed CSV data
  parsedData?: Record<string, string>[];
  headers?: string[];
}

interface UploadContextType {
  files: UploadedFile[];
  addFile: (file: UploadedFile) => void;
  removeFile: (name: string) => void;
  hasFiles: boolean;
  clearFiles: () => void;
}

const UploadContext = createContext<UploadContextType | undefined>(undefined);

export function UploadProvider({ children }: { children: ReactNode }) {
  const [files, setFiles] = useState<UploadedFile[]>([]);

  const addFile = useCallback((file: UploadedFile) => {
    setFiles((prev) => [...prev, file]);
  }, []);

  const removeFile = useCallback((name: string) => {
    setFiles((prev) => prev.filter((f) => f.name !== name));
  }, []);

  const clearFiles = useCallback(() => {
    setFiles([]);
  }, []);

  return (
    <UploadContext.Provider value={{ files, addFile, removeFile, hasFiles: files.length > 0, clearFiles }}>
      {children}
    </UploadContext.Provider>
  );
}

export function useUpload() {
  const context = useContext(UploadContext);
  if (!context) {
    throw new Error("useUpload must be used within an UploadProvider");
  }
  return context;
}
