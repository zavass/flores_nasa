import { SpectralAnalysis } from "@/components/spectral-analysis"
import { Navigation } from "@/components/navigation"

export default function SpectralPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-balance mb-2">Advanced Spectral Data Analysis</h1>
          <p className="text-muted-foreground text-pretty">
            Deep dive into hyperspectral imaging data from NASA/JPL aerial sensors across 420 wavelength channels
          </p>
        </div>
        <SpectralAnalysis />
      </main>
    </div>
  )
}
