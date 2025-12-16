"use client";

import { FileUploadZone } from "@/components/file-upload-zone";
import { NeuralLoading } from "@/components/neural-loading";
import { ProcessingState } from "@/components/processing-state";
import { ResultsTable } from "@/components/results-table";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const { toast } = useToast();
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<any[] | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitialLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (isInitialLoading) {
    return <NeuralLoading />;
  }

  const handleFileUpload = async (uploadedFile: File) => {
    setFile(uploadedFile);
    setIsProcessing(true);
    setResults(null);

    const formData = new FormData();
    formData.append("file", uploadedFile);

    try {
      const res = await fetch("http://127.0.0.1:8000/procesar-catalogo", {
        method: "POST",
        body: formData,
      });
      console.log("res :", res);
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({
          detail: "Error desconocido del servidor.",
        }));
        throw new Error(errorData.detail || `Error: ${res.status}`);
      }

      const resultData = await res.json();
      if (resultData && resultData.data) {
        setResults(resultData.data);
      } else {
        // Fallback por si la estructura no es la esperada
        throw new Error(
          "El formato de la respuesta del servidor es incorrecto."
        );
      }
    } catch (error) {
      console.error("Error al procesar el catálogo:", error);
      toast({
        variant: "destructive",
        title: "Error al procesar el archivo",
        description:
          error instanceof Error
            ? error.message
            : "Ocurrió un error inesperado.",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center">
            <Image
              src="/logo.png"
              alt="ContentGen AI Logo"
              width={450}
              height={450}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-6xl space-y-8">
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
              Transforma tu catálogo con{" "}
              <span className="text-accent-500">IA generativa</span>
            </h2>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              Carga tu archivo de productos y deja que nuestra IA genere
              descripciones profesionales y consistentes en segundos.
            </p>
          </div>

          {/* Upload Zone */}
          <FileUploadZone
            onFileUpload={handleFileUpload}
            disabled={isProcessing}
          />

          {/* Processing State */}
          {isProcessing && <ProcessingState fileName={file?.name} />}

          {/* Results Table */}
          {results && results.length > 0 && !isProcessing && (
            <ResultsTable data={results} fileName={file?.name} />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-20">
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-sm text-muted-foreground">
            Powered by Group 9 · Versión 3.7
          </p>
        </div>
      </footer>
    </div>
  );
}
