"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { FileSpreadsheet, Upload, X } from "lucide-react";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";

interface FileUploadZoneProps {
  onFileUpload: (file: File) => void;
  disabled?: boolean;
}

export function FileUploadZone({
  onFileUpload,
  disabled,
}: FileUploadZoneProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setSelectedFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "text/csv": [".csv"],
      "application/vnd.ms-excel": [".xls"],
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
        ".xlsx",
      ],
    },
    maxFiles: 1,
    disabled,
  });

  const handleProcess = () => {
    if (selectedFile) {
      onFileUpload(selectedFile);
    }
  };

  const handleRemove = () => {
    setSelectedFile(null);
  };

  return (
    <Card className="border-2 border-dashed border-border bg-card/50 backdrop-blur-sm">
      <div className="p-8">
        <div className="space-y-6">
          {/* Dropzone */}
          <div
            {...getRootProps()}
            className={cn(
              "relative rounded-xl border-2 border-dashed transition-all duration-200 p-12 text-center cursor-pointer",
              isDragActive
                ? "border-accent-500 bg-accent-500/5"
                : "border-border bg-muted/30 hover:border-accent-500/50 hover:bg-accent-500/5",
              disabled && "opacity-50 cursor-not-allowed"
            )}
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center gap-4">
              <div className="rounded-full bg-primary/10 p-4">
                <Upload className="h-8 w-8 text-primary" />
              </div>
              <div className="space-y-2">
                <p className="text-lg font-semibold text-foreground">
                  {isDragActive
                    ? "Suelta el archivo aquí"
                    : "Arrastra tu archivo o haz clic para seleccionar"}
                </p>
                <p className="text-sm text-muted-foreground">
                  Formatos soportados: CSV, XLS, XLSX
                </p>
              </div>
            </div>
          </div>

          {/* Selected File */}
          {selectedFile && (
            <div className="flex items-center gap-4 rounded-lg border border-border bg-muted/50 p-4">
              <div className="rounded-md bg-accent-500/10 p-2">
                <FileSpreadsheet className="h-6 w-6 text-accent-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">
                  {selectedFile.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {(selectedFile.size / 1024).toFixed(2)} KB
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleRemove}
                disabled={disabled}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          )}

          {/* Action Button */}
          {selectedFile && (
            <Button
              onClick={handleProcess}
              disabled={disabled}
              className="w-full h-12 text-base font-semibold"
              size="lg"
            >
              Generar Descripciones con IA
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
