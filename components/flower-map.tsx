"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Satellite, TrendingUp, Flower2, Eye, Thermometer } from "lucide-react"

// Mock monitoring sites data
const monitoringSites = [
  {
    id: 1,
    name: "Antelope Valley",
    location: "California",
    coordinates: { lat: 34.7, lng: -118.2 },
    status: "Peak Bloom",
    species: 15,
    coverage: 92,
    temperature: 22,
    lastUpdate: "2 hours ago",
    spectralSignature: "Strong 580nm peak",
    bloomStage: "peak",
  },
  {
    id: 2,
    name: "Mojave Desert",
    location: "California",
    coordinates: { lat: 35.0, lng: -117.5 },
    status: "Early Bloom",
    species: 8,
    coverage: 35,
    temperature: 28,
    lastUpdate: "1 hour ago",
    spectralSignature: "Emerging 550nm signal",
    bloomStage: "early",
  },
  {
    id: 3,
    name: "Carrizo Plain",
    location: "California",
    coordinates: { lat: 35.2, lng: -119.8 },
    status: "Pre-Bloom",
    species: 3,
    coverage: 12,
    temperature: 18,
    lastUpdate: "30 minutes ago",
    spectralSignature: "Vegetation baseline",
    bloomStage: "pre",
  },
  {
    id: 4,
    name: "Death Valley",
    location: "California",
    coordinates: { lat: 36.5, lng: -117.0 },
    status: "Super Bloom",
    species: 22,
    coverage: 98,
    temperature: 25,
    lastUpdate: "45 minutes ago",
    spectralSignature: "Multiple peak signatures",
    bloomStage: "super",
  },
  {
    id: 5,
    name: "Joshua Tree",
    location: "California",
    coordinates: { lat: 33.9, lng: -115.9 },
    status: "Mid Bloom",
    species: 12,
    coverage: 67,
    temperature: 24,
    lastUpdate: "1.5 hours ago",
    spectralSignature: "Moderate 570nm response",
    bloomStage: "mid",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "Super Bloom":
      return "bg-purple-500"
    case "Peak Bloom":
      return "bg-pink-500"
    case "Mid Bloom":
      return "bg-orange-500"
    case "Early Bloom":
      return "bg-yellow-500"
    case "Pre-Bloom":
      return "bg-green-500"
    default:
      return "bg-gray-500"
  }
}

const getStatusBadgeVariant = (status: string) => {
  switch (status) {
    case "Super Bloom":
      return "default"
    case "Peak Bloom":
      return "secondary"
    case "Mid Bloom":
      return "outline"
    case "Early Bloom":
      return "outline"
    case "Pre-Bloom":
      return "outline"
    default:
      return "outline"
  }
}

export function FlowerMap() {
  const [selectedSite, setSelectedSite] = useState(monitoringSites[0])
  const [viewMode, setViewMode] = useState("satellite")

  return (
    <div className="space-y-6">
      {/* Map Controls */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Satellite className="h-5 w-5" />
                Monitoring Network Overview
              </CardTitle>
              <CardDescription>{monitoringSites.length} active monitoring sites across California</CardDescription>
            </div>
            <Tabs value={viewMode} onValueChange={setViewMode}>
              <TabsList>
                <TabsTrigger value="satellite">Satellite</TabsTrigger>
                <TabsTrigger value="spectral">Spectral</TabsTrigger>
                <TabsTrigger value="terrain">Terrain</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive Map Area */}
        <div className="lg:col-span-2">
          <Card className="h-[600px]">
            <CardContent className="p-0 h-full">
              <div className="relative h-full bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950 rounded-lg overflow-hidden">
                {/* Map Background */}
                <div className="absolute inset-0 opacity-20">
                  <svg viewBox="0 0 800 600" className="w-full h-full">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                </div>

                {/* Monitoring Sites */}
                {monitoringSites.map((site, index) => (
                  <div
                    key={site.id}
                    className={`absolute cursor-pointer transition-all duration-200 ${
                      selectedSite.id === site.id ? "scale-125 z-10" : "hover:scale-110"
                    }`}
                    style={{
                      left: `${20 + index * 15}%`,
                      top: `${30 + (index % 3) * 20}%`,
                    }}
                    onClick={() => setSelectedSite(site)}
                  >
                    <div className="relative">
                      <div className={`w-4 h-4 rounded-full ${getStatusColor(site.status)} animate-pulse`}></div>
                      <div
                        className={`absolute -inset-2 rounded-full ${getStatusColor(site.status)} opacity-30 animate-ping`}
                      ></div>
                      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                        <div className="bg-card border rounded px-2 py-1 text-xs font-medium shadow-lg">
                          {site.name}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm border rounded-lg p-3">
                  <h4 className="text-sm font-medium mb-2">Bloom Status</h4>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                      <span>Super Bloom</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-pink-500"></div>
                      <span>Peak Bloom</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                      <span>Mid Bloom</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <span>Early Bloom</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <span>Pre-Bloom</span>
                    </div>
                  </div>
                </div>

                {/* View Mode Indicator */}
                <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm border rounded-lg px-3 py-2">
                  <div className="text-xs text-muted-foreground">View: {viewMode}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Site Details Panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{selectedSite.name}</CardTitle>
                <Badge variant={getStatusBadgeVariant(selectedSite.status)}>{selectedSite.status}</Badge>
              </div>
              <CardDescription>{selectedSite.location}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="text-sm text-muted-foreground">Species Count</div>
                  <div className="text-2xl font-bold flex items-center gap-1">
                    <Flower2 className="h-4 w-4 text-primary" />
                    {selectedSite.species}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-sm text-muted-foreground">Coverage</div>
                  <div className="text-2xl font-bold flex items-center gap-1">
                    <Eye className="h-4 w-4 text-primary" />
                    {selectedSite.coverage}%
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Bloom Progress</span>
                  <span>{selectedSite.coverage}%</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${getStatusColor(selectedSite.status)}`}
                    style={{ width: `${selectedSite.coverage}%` }}
                  ></div>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Temperature</span>
                  <div className="flex items-center gap-1">
                    <Thermometer className="h-3 w-3" />
                    <span className="text-sm font-medium">{selectedSite.temperature}°C</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Spectral Signature</span>
                  <span className="text-sm font-medium">{selectedSite.spectralSignature}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Last Update</span>
                  <span className="text-sm font-medium">{selectedSite.lastUpdate}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Site Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <TrendingUp className="h-4 w-4" />
                View Spectral Analysis
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <MapPin className="h-4 w-4" />
                Get Coordinates
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <Satellite className="h-4 w-4" />
                Download Data
              </Button>
            </CardContent>
          </Card>

          {/* Network Status */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Network Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Active Sites</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium">{monitoringSites.length}/5</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Data Quality</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium">Excellent</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Satellite Link</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium">Strong</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
