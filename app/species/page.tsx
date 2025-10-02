import { SpeciesDatabase } from "@/components/species-database"
import { Navigation } from "@/components/navigation"

export default function SpeciesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-balance mb-2">Flower Species Database</h1>
          <p className="text-muted-foreground text-pretty">
            Comprehensive catalog of wildflower species identified through NASA/JPL spectral analysis
          </p>
        </div>
        <SpeciesDatabase />
      </main>
    </div>
  )
}
