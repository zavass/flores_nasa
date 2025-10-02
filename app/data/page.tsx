import { RealTimeMonitoring } from "@/components/real-time-monitoring"
import { Navigation } from "@/components/navigation"

export default function DataPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-balance mb-2">Monitoreo de Datos en Tiempo Real</h1>
          <p className="text-muted-foreground text-pretty">
            Flujos de datos en vivo de sensores aéreos NASA/JPL y sistemas de monitoreo satelital
          </p>
        </div>
        <RealTimeMonitoring />
      </main>
    </div>
  )
}
