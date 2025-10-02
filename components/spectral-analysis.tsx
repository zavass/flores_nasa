"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  BarChart,
  Bar,
} from "recharts"
import { Download, Zap, Eye, TrendingUp, Layers, Palette } from "lucide-react"

// Enhanced spectral data with more wavelengths
const fullSpectralData = [
  { wavelength: 380, flowers: 0.08, leaves: 0.12, soil: 0.15, water: 0.02 },
  { wavelength: 400, flowers: 0.12, leaves: 0.15, soil: 0.18, water: 0.03 },
  { wavelength: 420, flowers: 0.14, leaves: 0.17, soil: 0.2, water: 0.04 },
  { wavelength: 450, flowers: 0.15, leaves: 0.18, soil: 0.22, water: 0.05 },
  { wavelength: 480, flowers: 0.22, leaves: 0.19, soil: 0.18, water: 0.06 },
  { wavelength: 500, flowers: 0.25, leaves: 0.2, soil: 0.15, water: 0.08 },
  { wavelength: 520, flowers: 0.35, leaves: 0.25, soil: 0.14, water: 0.1 },
  { wavelength: 550, flowers: 0.65, leaves: 0.35, soil: 0.12, water: 0.12 },
  { wavelength: 580, flowers: 0.75, leaves: 0.3, soil: 0.11, water: 0.14 },
  { wavelength: 600, flowers: 0.55, leaves: 0.25, soil: 0.1, water: 0.15 },
  { wavelength: 620, flowers: 0.45, leaves: 0.2, soil: 0.09, water: 0.16 },
  { wavelength: 650, flowers: 0.28, leaves: 0.15, soil: 0.08, water: 0.18 },
  { wavelength: 680, flowers: 0.2, leaves: 0.45, soil: 0.1, water: 0.2 },
  { wavelength: 700, flowers: 0.25, leaves: 0.85, soil: 0.12, water: 0.22 },
  { wavelength: 720, flowers: 0.22, leaves: 0.88, soil: 0.14, water: 0.24 },
  { wavelength: 750, flowers: 0.2, leaves: 0.9, soil: 0.15, water: 0.25 },
  { wavelength: 780, flowers: 0.18, leaves: 0.87, soil: 0.16, water: 0.26 },
  { wavelength: 800, flowers: 0.18, leaves: 0.85, soil: 0.18, water: 0.28 },
  { wavelength: 850, flowers: 0.16, leaves: 0.82, soil: 0.2, water: 0.3 },
  { wavelength: 900, flowers: 0.15, leaves: 0.8, soil: 0.22, water: 0.32 },
]

// Classification accuracy data
const classificationData = [
  { species: "California Poppy", accuracy: 98.5, samples: 1247 },
  { species: "Desert Lupine", accuracy: 96.8, samples: 892 },
  { species: "Ghost Flower", accuracy: 94.2, samples: 634 },
  { species: "Desert Marigold", accuracy: 97.1, samples: 1089 },
  { species: "Brittlebush", accuracy: 95.6, samples: 756 },
  { species: "Desert Willow", accuracy: 93.8, samples: 523 },
]

// Temporal spectral changes
const temporalData = [
  { day: 1, peak580: 0.45, peak700: 0.65, bloomIndex: 0.3 },
  { day: 5, peak580: 0.52, peak700: 0.68, bloomIndex: 0.4 },
  { day: 10, peak580: 0.65, peak700: 0.72, bloomIndex: 0.6 },
  { day: 15, peak580: 0.75, peak700: 0.85, bloomIndex: 0.8 },
  { day: 20, peak580: 0.82, peak700: 0.9, bloomIndex: 0.9 },
  { day: 25, peak580: 0.78, peak700: 0.88, bloomIndex: 0.85 },
  { day: 30, peak580: 0.65, peak700: 0.82, bloomIndex: 0.7 },
  { day: 35, peak580: 0.45, peak700: 0.75, bloomIndex: 0.5 },
]

export function SpectralAnalysis() {
  const [selectedSpecies, setSelectedSpecies] = useState("all")
  const [wavelengthRange, setWavelengthRange] = useState([400, 800])
  const [analysisMode, setAnalysisMode] = useState("reflectance")

  const filteredSpectralData = fullSpectralData.filter(
    (d) => d.wavelength >= wavelengthRange[0] && d.wavelength <= wavelengthRange[1],
  )

  return (
    <div className="space-y-6">
      {/* Analysis Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Spectral Analysis Controls
          </CardTitle>
          <CardDescription>Configure analysis parameters and visualization settings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Analysis Mode</label>
              <Select value={analysisMode} onValueChange={setAnalysisMode}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="reflectance">Reflectance Analysis</SelectItem>
                  <SelectItem value="derivative">Derivative Spectroscopy</SelectItem>
                  <SelectItem value="normalized">Normalized Difference</SelectItem>
                  <SelectItem value="classification">Classification Model</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Target Species</label>
              <Select value={selectedSpecies} onValueChange={setSelectedSpecies}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Species</SelectItem>
                  <SelectItem value="poppy">California Poppy</SelectItem>
                  <SelectItem value="lupine">Desert Lupine</SelectItem>
                  <SelectItem value="marigold">Desert Marigold</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Wavelength Range (nm)</label>
              <div className="px-2">
                <Slider
                  value={wavelengthRange}
                  onValueChange={setWavelengthRange}
                  min={380}
                  max={900}
                  step={10}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>{wavelengthRange[0]}nm</span>
                  <span>{wavelengthRange[1]}nm</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="signatures" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="signatures">Spectral Signatures</TabsTrigger>
          <TabsTrigger value="classification">Classification</TabsTrigger>
          <TabsTrigger value="temporal">Temporal Analysis</TabsTrigger>
          <TabsTrigger value="indices">Vegetation Indices</TabsTrigger>
        </TabsList>

        <TabsContent value="signatures" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="h-5 w-5" />
                    Hyperspectral Reflectance Signatures
                  </CardTitle>
                  <CardDescription>
                    Reflectance patterns across {filteredSpectralData.length} wavelength channels
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={filteredSpectralData}>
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
                      <ReferenceLine x={550} stroke="hsl(var(--chart-1))" strokeDasharray="2 2" />
                      <ReferenceLine x={680} stroke="hsl(var(--chart-2))" strokeDasharray="2 2" />
                      <Line
                        type="monotone"
                        dataKey="flowers"
                        stroke="hsl(var(--chart-1))"
                        strokeWidth={3}
                        name="Flowers"
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="leaves"
                        stroke="hsl(var(--chart-2))"
                        strokeWidth={2}
                        name="Leaves"
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="soil"
                        stroke="hsl(var(--chart-3))"
                        strokeWidth={2}
                        name="Soil"
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="water"
                        stroke="hsl(var(--chart-4))"
                        strokeWidth={2}
                        name="Water"
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Key Spectral Features</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-chart-1"></div>
                      <span className="text-sm font-medium">Flower Peak (580nm)</span>
                    </div>
                    <p className="text-xs text-muted-foreground pl-5">
                      Strong reflectance peak characteristic of flower pigments
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-chart-2"></div>
                      <span className="text-sm font-medium">Red Edge (700nm)</span>
                    </div>
                    <p className="text-xs text-muted-foreground pl-5">
                      Chlorophyll absorption edge for vegetation health
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-chart-3"></div>
                      <span className="text-sm font-medium">Soil Baseline</span>
                    </div>
                    <p className="text-xs text-muted-foreground pl-5">Consistent low reflectance across spectrum</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Analysis Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Spectral Resolution</span>
                    <span className="text-sm font-medium">2.5nm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Spatial Resolution</span>
                    <span className="text-sm font-medium">1m/pixel</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Signal-to-Noise</span>
                    <span className="text-sm font-medium">450:1</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Processing Time</span>
                    <span className="text-sm font-medium">2.3s/image</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="classification" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5" />
                  Species Classification Accuracy
                </CardTitle>
                <CardDescription>Machine learning model performance by species</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={classificationData} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis type="number" domain={[90, 100]} className="text-xs" />
                    <YAxis dataKey="species" type="category" className="text-xs" width={100} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="accuracy" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Model Performance Metrics</CardTitle>
                <CardDescription>Overall classification system statistics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Overall Accuracy</span>
                    <span className="font-medium">97.2%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div className="h-2 rounded-full bg-chart-1" style={{ width: "97.2%" }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Precision</span>
                    <span className="font-medium">96.8%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div className="h-2 rounded-full bg-chart-2" style={{ width: "96.8%" }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Recall</span>
                    <span className="font-medium">95.4%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div className="h-2 rounded-full bg-chart-3" style={{ width: "95.4%" }}></div>
                  </div>
                </div>
                <div className="pt-2 border-t">
                  <div className="text-sm text-muted-foreground mb-2">Training Dataset</div>
                  <div className="flex justify-between text-sm">
                    <span>Total Samples</span>
                    <span className="font-medium">6,141</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Validation Split</span>
                    <span className="font-medium">20%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="temporal" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Temporal Spectral Evolution
              </CardTitle>
              <CardDescription>Changes in spectral signatures throughout the blooming cycle</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={temporalData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="day"
                    className="text-xs"
                    label={{ value: "Days from bloom start", position: "insideBottom", offset: -5 }}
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
                    dataKey="peak580"
                    stroke="hsl(var(--chart-1))"
                    strokeWidth={3}
                    name="580nm Peak"
                  />
                  <Line
                    type="monotone"
                    dataKey="peak700"
                    stroke="hsl(var(--chart-2))"
                    strokeWidth={3}
                    name="700nm Peak"
                  />
                  <Line
                    type="monotone"
                    dataKey="bloomIndex"
                    stroke="hsl(var(--chart-4))"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Bloom Index"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="indices" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">NDVI</CardTitle>
                <CardDescription>Normalized Difference Vegetation Index</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-chart-2 mb-2">0.847</div>
                <p className="text-sm text-muted-foreground">Healthy vegetation detected</p>
                <div className="mt-3 w-full bg-secondary rounded-full h-2">
                  <div className="h-2 rounded-full bg-chart-2" style={{ width: "84.7%" }}></div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">PRI</CardTitle>
                <CardDescription>Photochemical Reflectance Index</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-chart-1 mb-2">0.156</div>
                <p className="text-sm text-muted-foreground">Active photosynthesis</p>
                <div className="mt-3 w-full bg-secondary rounded-full h-2">
                  <div className="h-2 rounded-full bg-chart-1" style={{ width: "65%" }}></div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">ARI</CardTitle>
                <CardDescription>Anthocyanin Reflectance Index</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-chart-4 mb-2">2.34</div>
                <p className="text-sm text-muted-foreground">High flower pigment content</p>
                <div className="mt-3 w-full bg-secondary rounded-full h-2">
                  <div className="h-2 rounded-full bg-chart-4" style={{ width: "78%" }}></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Export Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Data Export
          </CardTitle>
          <CardDescription>Download spectral analysis results and raw data</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Export JSON
            </Button>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Export Images
            </Button>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Layers className="h-4 w-4" />
              Generate Report
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
