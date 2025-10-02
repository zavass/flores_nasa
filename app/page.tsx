import { SpectralDashboard } from "@/components/spectral-dashboard"
import { Navigation } from "@/components/navigation"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-balance mb-4 bg-gradient-to-r from-primary to-chart-1 bg-clip-text text-transparent">
            Sistema de Monitoreo Espectral de Flores NASA
          </h1>
          <p className="text-lg text-muted-foreground text-pretty max-w-3xl">
            Análisis espectral aéreo avanzado para rastrear floraciones de flores silvestres y cambios ecosistémicos.
            Utilizando espectrómetros de imágenes desarrollados por JPL para monitorear ciclos estacionales de flores
            con 97% de precisión.
          </p>
        </div>
        <SpectralDashboard />
      </main>
    </div>
  )
}
