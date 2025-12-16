"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle2, Copy, Download } from "lucide-react";
import { useState } from "react";

interface ResultsTableProps {
  data: Array<{
    id: string;
    nombre: string;
    keywords_detectadas: string;
    descripcion_ia: string;
  }>;
  fileName?: string;
}

export function ResultsTable({ data, fileName }: ResultsTableProps) {
  const { toast } = useToast();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleDownloadCSV = () => {
    // Create CSV content
    const headers = ["ID", "Producto", "Keywords", "Descripción"];
    const csvRows = [
      headers.join(","),
      ...data.map((row) =>
        [
          row.id,
          `"${row.nombre}"`,
          `"${row.keywords_detectadas}"`,
          `"${row.descripcion_ia.replace(/"/g, '""')}"`,
        ].join(",")
      ),
    ];
    const csvContent = csvRows.join("\n");

    // Create and download file
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `${fileName?.replace(/\.[^/.]+$/, "")}_descriptions.csv` ||
        "descriptions.csv"
    );
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Archivo descargado",
      description: "Las descripciones se han exportado exitosamente.",
    });
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);

    toast({
      title: "Copiado",
      description: "Descripción copiada al portapapeles.",
    });
  };

  return (
    <Card className="border-2 border-border">
      <TooltipProvider>
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-green-500/10 p-2">
                <CheckCircle2 className="h-6 w-6 text-green-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  Generación Completada
                </h3>
                <p className="text-sm text-muted-foreground">
                  {data.length} descripciones generadas exitosamente
                </p>
              </div>
            </div>
            <Button onClick={handleDownloadCSV} size="lg">
              <Download className="h-4 w-4 mr-2" />
              Descargar CSV
            </Button>
          </div>

          {/* Table */}
          <div className="rounded-lg border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="w-[80px]">ID</TableHead>
                    <TableHead className="w-[250px]">Producto</TableHead>
                    <TableHead className="w-[200px]">
                      Keywords Detectadas
                    </TableHead>
                    <TableHead>Descripción Generada</TableHead>
                    <TableHead className="w-[100px]">Acción</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.map((row) => (
                    <TableRow key={row.id} className="hover:bg-muted/20">
                      <TableCell className="font-mono text-muted-foreground">
                        #{row.id}
                      </TableCell>
                      <TableCell className="font-medium">
                        {row.nombre}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        <span className="inline-flex items-center rounded-full bg-accent-500/10 px-3 py-1 text-xs font-medium text-accent-500">
                          {row.keywords_detectadas}
                        </span>
                      </TableCell>
                      <TableCell className="max-w-md">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <p className="text-sm text-muted-foreground line-clamp-2 cursor-help">
                              {row.descripcion_ia}
                            </p>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="max-w-xs">{row.descripcion_ia}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCopy(row.descripcion_ia, row.id)}
                        >
                          {copiedId === row.id ? (
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </TooltipProvider>
    </Card>
  );
}
