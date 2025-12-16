"use client"

import { cn } from "@/lib/utils"

import { Card } from "@/components/ui/card"
import { Brain, Loader2 } from "lucide-react"

interface ProcessingStateProps {
  fileName?: string
}

export function ProcessingState({ fileName }: ProcessingStateProps) {
  return (
    <Card className="border-2 border-accent-500/30 bg-gradient-to-br from-accent-500/5 to-primary/5">
      <div className="p-12">
        <div className="flex flex-col items-center gap-6 text-center">
          {/* Animated Icon */}
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-accent-500/20 animate-ping" />
            <div className="relative rounded-full bg-accent-500/10 p-6">
              <Brain className="h-12 w-12 text-accent-500 animate-pulse" />
            </div>
          </div>

          {/* Text */}
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-foreground">Generando contenido...</h3>
            <p className="text-muted-foreground max-w-md">
              Nuestro modelo de IA está analizando <span className="font-medium text-foreground">{fileName}</span> y
              generando descripciones únicas para cada producto
            </p>
          </div>

          {/* Progress Steps */}
          <div className="w-full max-w-md space-y-3 mt-4">
            <ProcessingStep label="Analizando estructura del archivo" active />
            <ProcessingStep label="Procesando datos de productos" active />
            <ProcessingStep label="Generando descripciones con IA" active />
            <ProcessingStep label="Optimizando resultados" />
          </div>
        </div>
      </div>
    </Card>
  )
}

function ProcessingStep({ label, active }: { label: string; active?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className={cn("rounded-full p-1 transition-colors", active ? "bg-accent-500" : "bg-muted")}>
        {active ? <Loader2 className="h-3 w-3 text-white animate-spin" /> : <div className="h-3 w-3" />}
      </div>
      <span
        className={cn("text-sm transition-colors", active ? "text-foreground font-medium" : "text-muted-foreground")}
      >
        {label}
      </span>
    </div>
  )
}
