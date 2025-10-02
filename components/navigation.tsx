import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Satellite, Flower, BarChart3, Map, Database, Zap } from "lucide-react"
import Link from "next/link"

export function Navigation() {
  return (
    <nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Satellite className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">NASA FloreSpec</span>
            </div>
            <Badge variant="secondary" className="text-xs">
              Proyecto JPL/NASA
            </Badge>
          </Link>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="gap-2" asChild>
              <Link href="/">
                <BarChart3 className="h-4 w-4" />
                Panel
              </Link>
            </Button>
            <Button variant="ghost" size="sm" className="gap-2" asChild>
              <Link href="/map">
                <Map className="h-4 w-4" />
                Mapas
              </Link>
            </Button>
            <Button variant="ghost" size="sm" className="gap-2" asChild>
              <Link href="/spectral">
                <Zap className="h-4 w-4" />
                Espectral
              </Link>
            </Button>
            <Button variant="ghost" size="sm" className="gap-2" asChild>
              <Link href="/species">
                <Flower className="h-4 w-4" />
                Especies
              </Link>
            </Button>
            <Button variant="ghost" size="sm" className="gap-2" asChild>
              <Link href="/data">
                <Database className="h-4 w-4" />
                Datos
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
