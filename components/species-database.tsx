"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Search, Filter, Flower2, MapPin, Calendar, Eye, TrendingUp, Info } from "lucide-react"

// Comprehensive species database
const speciesDatabase = [
  {
    id: 1,
    name: "California Poppy",
    scientificName: "Eschscholzia californica",
    family: "Papaveraceae",
    bloomPeriod: "March - September",
    habitat: "Grasslands, hillsides, roadsides",
    distribution: "California, Oregon, Washington",
    peakWavelength: 580,
    spectralSignature: [
      { wavelength: 400, reflectance: 0.12 },
      { wavelength: 450, reflectance: 0.15 },
      { wavelength: 500, reflectance: 0.25 },
      { wavelength: 550, reflectance: 0.65 },
      { wavelength: 580, reflectance: 0.85 },
      { wavelength: 600, reflectance: 0.75 },
      { wavelength: 650, reflectance: 0.45 },
      { wavelength: 700, reflectance: 0.25 },
    ],
    identificationAccuracy: 98.5,
    conservationStatus: "Least Concern",
    description:
      "California's state flower, known for its vibrant orange petals and distinctive spectral signature at 580nm.",
    imageUrl: "/california-poppy-orange-flower.jpg",
    detectedSites: 15,
    lastSeen: "2 hours ago",
    bloomStage: "Peak",
    characteristics: [
      "Bright orange to yellow petals",
      "Cup-shaped flowers",
      "Feathery blue-green foliage",
      "Closes at night and in cloudy weather",
    ],
  },
  {
    id: 2,
    name: "Desert Lupine",
    scientificName: "Lupinus sparsiflorus",
    family: "Fabaceae",
    bloomPeriod: "February - May",
    habitat: "Desert flats, washes, sandy areas",
    distribution: "Southwestern United States, Northwestern Mexico",
    peakWavelength: 450,
    spectralSignature: [
      { wavelength: 400, reflectance: 0.18 },
      { wavelength: 450, reflectance: 0.75 },
      { wavelength: 500, reflectance: 0.45 },
      { wavelength: 550, reflectance: 0.35 },
      { wavelength: 580, reflectance: 0.25 },
      { wavelength: 600, reflectance: 0.2 },
      { wavelength: 650, reflectance: 0.15 },
      { wavelength: 700, reflectance: 0.12 },
    ],
    identificationAccuracy: 96.8,
    conservationStatus: "Least Concern",
    description:
      "A desert wildflower with distinctive blue-purple spikes, showing strong reflectance in the blue spectrum.",
    imageUrl: "/desert-lupine-purple-blue-wildflower-spikes.jpg",
    detectedSites: 12,
    lastSeen: "1 hour ago",
    bloomStage: "Early",
    characteristics: [
      "Blue to purple flower spikes",
      "Palmate compound leaves",
      "Hairy stems and leaves",
      "Nitrogen-fixing root nodules",
    ],
  },
  {
    id: 3,
    name: "Ghost Flower",
    scientificName: "Mohavea confertiflora",
    family: "Plantaginaceae",
    bloomPeriod: "March - May",
    habitat: "Desert washes, sandy flats",
    distribution: "Mojave Desert",
    peakWavelength: 520,
    spectralSignature: [
      { wavelength: 400, reflectance: 0.25 },
      { wavelength: 450, reflectance: 0.35 },
      { wavelength: 500, reflectance: 0.55 },
      { wavelength: 520, reflectance: 0.65 },
      { wavelength: 550, reflectance: 0.45 },
      { wavelength: 580, reflectance: 0.35 },
      { wavelength: 600, reflectance: 0.25 },
      { wavelength: 650, reflectance: 0.2 },
    ],
    identificationAccuracy: 94.2,
    conservationStatus: "Near Threatened",
    description: "Rare desert flower with pale, ghostly appearance and unique spectral properties in the green range.",
    imageUrl: "/ghost-flower-pale-white-desert-wildflower.jpg",
    detectedSites: 6,
    lastSeen: "3 hours ago",
    bloomStage: "Pre-bloom",
    characteristics: [
      "Pale yellow to white flowers",
      "Snapdragon-like appearance",
      "Sticky, hairy stems",
      "Rare and endemic to Mojave",
    ],
  },
  {
    id: 4,
    name: "Desert Marigold",
    scientificName: "Baileya multiradiata",
    family: "Asteraceae",
    bloomPeriod: "Year-round in favorable conditions",
    habitat: "Desert flats, roadsides, disturbed areas",
    distribution: "Southwestern United States, Northwestern Mexico",
    peakWavelength: 570,
    spectralSignature: [
      { wavelength: 400, reflectance: 0.15 },
      { wavelength: 450, reflectance: 0.2 },
      { wavelength: 500, reflectance: 0.35 },
      { wavelength: 550, reflectance: 0.7 },
      { wavelength: 570, reflectance: 0.8 },
      { wavelength: 600, reflectance: 0.65 },
      { wavelength: 650, reflectance: 0.4 },
      { wavelength: 700, reflectance: 0.2 },
    ],
    identificationAccuracy: 97.1,
    conservationStatus: "Least Concern",
    description:
      "Bright yellow daisy-like flowers that bloom almost year-round, with strong yellow spectral signature.",
    imageUrl: "/desert-marigold-yellow-daisy-flower.jpg",
    detectedSites: 18,
    lastSeen: "30 minutes ago",
    bloomStage: "Peak",
    characteristics: [
      "Bright yellow daisy-like flowers",
      "Woolly gray-green leaves",
      "Long blooming period",
      "Drought tolerant",
    ],
  },
  {
    id: 5,
    name: "Brittlebush",
    scientificName: "Encelia farinosa",
    family: "Asteraceae",
    bloomPeriod: "February - May",
    habitat: "Desert slopes, washes, rocky areas",
    distribution: "Sonoran Desert",
    peakWavelength: 575,
    spectralSignature: [
      { wavelength: 400, reflectance: 0.12 },
      { wavelength: 450, reflectance: 0.18 },
      { wavelength: 500, reflectance: 0.3 },
      { wavelength: 550, reflectance: 0.6 },
      { wavelength: 575, reflectance: 0.75 },
      { wavelength: 600, reflectance: 0.6 },
      { wavelength: 650, reflectance: 0.35 },
      { wavelength: 700, reflectance: 0.2 },
    ],
    identificationAccuracy: 95.6,
    conservationStatus: "Least Concern",
    description: "Common desert shrub with yellow daisy flowers and distinctive silvery foliage.",
    imageUrl: "/brittlebush-yellow-flowers-silvery-leaves-desert.jpg",
    detectedSites: 14,
    lastSeen: "45 minutes ago",
    bloomStage: "Mid",
    characteristics: ["Yellow daisy-like flowers", "Silvery-white fuzzy leaves", "Woody stems", "Resinous fragrance"],
  },
  {
    id: 6,
    name: "Desert Willow",
    scientificName: "Chilopsis linearis",
    family: "Bignoniaceae",
    bloomPeriod: "April - September",
    habitat: "Desert washes, stream beds",
    distribution: "Southwestern United States, Northwestern Mexico",
    peakWavelength: 520,
    spectralSignature: [
      { wavelength: 400, reflectance: 0.2 },
      { wavelength: 450, reflectance: 0.3 },
      { wavelength: 500, reflectance: 0.5 },
      { wavelength: 520, reflectance: 0.6 },
      { wavelength: 550, reflectance: 0.4 },
      { wavelength: 580, reflectance: 0.3 },
      { wavelength: 600, reflectance: 0.25 },
      { wavelength: 650, reflectance: 0.2 },
    ],
    identificationAccuracy: 93.8,
    conservationStatus: "Least Concern",
    description: "Orchid-like flowers ranging from pink to purple, with narrow willow-like leaves.",
    imageUrl: "/desert-willow-pink-purple-orchid-like-flowers.jpg",
    detectedSites: 8,
    lastSeen: "1.5 hours ago",
    bloomStage: "Early",
    characteristics: [
      "Orchid-like tubular flowers",
      "Pink to purple coloration",
      "Narrow linear leaves",
      "Fragrant blooms",
    ],
  },
]

export function SpeciesDatabase() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedFamily, setSelectedFamily] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedSpecies, setSelectedSpecies] = useState(speciesDatabase[0])

  const filteredSpecies = speciesDatabase.filter((species) => {
    const matchesSearch =
      species.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      species.scientificName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFamily = selectedFamily === "all" || species.family === selectedFamily
    const matchesStatus = selectedStatus === "all" || species.bloomStage.toLowerCase() === selectedStatus
    return matchesSearch && matchesFamily && matchesStatus
  })

  const families = [...new Set(speciesDatabase.map((s) => s.family))]
  const bloomStages = [...new Set(speciesDatabase.map((s) => s.bloomStage))]

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Species Search & Filters
          </CardTitle>
          <CardDescription>Search through {speciesDatabase.length} identified wildflower species</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Search Species</label>
              <Input
                placeholder="Search by name or scientific name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Plant Family</label>
              <Select value={selectedFamily} onValueChange={setSelectedFamily}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Families</SelectItem>
                  {families.map((family) => (
                    <SelectItem key={family} value={family}>
                      {family}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Bloom Status</label>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Stages</SelectItem>
                  {bloomStages.map((stage) => (
                    <SelectItem key={stage} value={stage.toLowerCase()}>
                      {stage}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button variant="outline" className="w-full gap-2 bg-transparent">
                <Filter className="h-4 w-4" />
                Advanced Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Species Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSpecies.map((species) => (
          <Card key={species.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-video relative overflow-hidden">
              <img
                src={species.imageUrl || "/placeholder.svg"}
                alt={species.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = "/wildflower.jpg"
                }}
              />
              <div className="absolute top-2 right-2">
                <Badge variant={species.bloomStage === "Peak" ? "default" : "secondary"}>{species.bloomStage}</Badge>
              </div>
            </div>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{species.name}</CardTitle>
                  <CardDescription className="italic">{species.scientificName}</CardDescription>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="ghost" size="sm" onClick={() => setSelectedSpecies(species)}>
                      <Info className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        <Flower2 className="h-5 w-5" />
                        {species.name}
                      </DialogTitle>
                      <DialogDescription className="italic">{species.scientificName}</DialogDescription>
                    </DialogHeader>
                    <SpeciesDetailView species={species} />
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                {species.bloomPeriod}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {species.detectedSites} sites
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Eye className="h-4 w-4" />
                {species.identificationAccuracy}% accuracy
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="h-4 w-4" />
                Peak: {species.peakWavelength}nm
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredSpecies.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <Flower2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No species found</h3>
            <p className="text-muted-foreground">Try adjusting your search criteria or filters.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function SpeciesDetailView({ species }: { species: (typeof speciesDatabase)[0] }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <img
            src={species.imageUrl || "/placeholder.svg"}
            alt={species.name}
            className="w-full h-64 object-cover rounded-lg"
            onError={(e) => {
              e.currentTarget.src = "/wildflower.jpg"
            }}
          />
          <div className="space-y-2">
            <h4 className="font-medium">Description</h4>
            <p className="text-sm text-muted-foreground">{species.description}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-sm text-muted-foreground">Family</h4>
              <p className="text-sm">{species.family}</p>
            </div>
            <div>
              <h4 className="font-medium text-sm text-muted-foreground">Conservation Status</h4>
              <p className="text-sm">{species.conservationStatus}</p>
            </div>
            <div>
              <h4 className="font-medium text-sm text-muted-foreground">Bloom Period</h4>
              <p className="text-sm">{species.bloomPeriod}</p>
            </div>
            <div>
              <h4 className="font-medium text-sm text-muted-foreground">Peak Wavelength</h4>
              <p className="text-sm">{species.peakWavelength}nm</p>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-sm text-muted-foreground mb-2">Habitat</h4>
            <p className="text-sm">{species.habitat}</p>
          </div>

          <div>
            <h4 className="font-medium text-sm text-muted-foreground mb-2">Distribution</h4>
            <p className="text-sm">{species.distribution}</p>
          </div>

          <div>
            <h4 className="font-medium text-sm text-muted-foreground mb-2">Key Characteristics</h4>
            <ul className="text-sm space-y-1">
              {species.characteristics.map((char, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  {char}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div>
        <h4 className="font-medium mb-4">Spectral Signature</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={species.spectralSignature}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="wavelength"
                className="text-xs"
                label={{ value: "Wavelength (nm)", position: "insideBottom", offset: -5 }}
              />
              <YAxis className="text-xs" label={{ value: "Reflectance", angle: -90, position: "insideLeft" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Line
                type="monotone"
                dataKey="reflectance"
                stroke="hsl(var(--chart-1))"
                strokeWidth={3}
                dot={{ fill: "hsl(var(--chart-1))", strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
        <div className="text-center">
          <div className="text-2xl font-bold text-chart-1">{species.identificationAccuracy}%</div>
          <div className="text-sm text-muted-foreground">ID Accuracy</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-chart-2">{species.detectedSites}</div>
          <div className="text-sm text-muted-foreground">Detection Sites</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-chart-3">{species.lastSeen}</div>
          <div className="text-sm text-muted-foreground">Last Detected</div>
        </div>
      </div>
    </div>
  )
}
