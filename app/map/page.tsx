import { FlowerMap } from "@/components/flower-map"
import { Navigation } from "@/components/navigation"

export default function MapPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-balance mb-2">Interactive Flower Monitoring Map</h1>
          <p className="text-muted-foreground text-pretty">
            Real-time spectral data from NASA/JPL aerial monitoring sites across North America
          </p>
        </div>
        <FlowerMap />
      </main>
    </div>
  )
}
