"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts"
import { TrendingUp, Satellite, Flower2, Eye, Zap } from "lucide-react"

// Mock data for spectral analysis
const spectralData = [
  { wavelength: 400, reflectance: 0.12, flowers: 0.08, leaves: 0.15, soil: 0.18 },
  { wavelength: 450, reflectance: 0.15, flowers: 0.12, leaves: 0.18, soil: 0.22 },
  { wavelength: 500, reflectance: 0.25, flowers: 0.35, leaves: 0.2, soil: 0.15 },
  { wavelength: 550, reflectance: 0.45, flowers: 0.65, leaves: 0.35, soil: 0.12 },
  { wavelength: 600, reflectance: 0.35, flowers: 0.55, leaves: 0.25, soil: 0.1 },
  { wavelength: 650, reflectance: 0.28, flowers: 0.45, leaves: 0.15, soil: 0.08 },
  { wavelength: 700, reflectance: 0.65, flowers: 0.25, leaves: 0.85, soil: 0.12 },
  { wavelength: 750, reflectance: 0.75, flowers: 0.2, leaves: 0.9, soil: 0.15 },
  { wavelength: 800, reflectance: 0.7, flowers: 0.18, leaves: 0.85, soil: 0.18 },
]

const bloomingData = [
  { month: "Jan", coverage: 5, species: 2 },
  { month: "Feb", coverage: 8, species: 3 },
  { month: "Mar", coverage: 25, species: 8 },
  { month: "Apr", coverage: 65, species: 15 },
  { month: "May", coverage: 85, species: 22 },
  { month: "Jun", coverage: 45, species: 18 },
  { month: "Jul", coverage: 30, species: 12 },
  { month: "Aug", coverage: 20, species: 8 },
  { month: "Sep", coverage: 35, species: 14 },
  { month: "Oct", coverage: 15, species: 6 },
  { month: "Nov", coverage: 8, species: 3 },
  { month: "Dec", coverage: 3, species: 1 },
]

export function SpectralDashboard() {
  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sitios de Monitoreo Activos</CardTitle>
            <Satellite className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">247</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +12% desde el mes pasado
              </span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Especies Identificadas</CardTitle>
            <Flower2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,847</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +156 nuevas especies
              </span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Precisión de Clasificación</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">97.2%</div>
            <p className="text-xs text-muted-foreground">Diferenciación flor vs. hoja</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bandas Espectrales</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">420</div>
            <p className="text-xs text-muted-foreground">Canales de longitud de onda analizados</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Spectral Signatures */}
        <Card>
          <CardHeader>
            <CardTitle>Análisis de Firmas Espectrales</CardTitle>
            <CardDescription>
              Patrones de reflectancia a través de diferentes longitudes de onda para flores, hojas y suelo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={spectralData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="wavelength"
                  className="text-xs"
                  label={{ value: "Longitud de Onda (nm)", position: "insideBottom", offset: -5 }}
                />
                <YAxis className="text-xs" label={{ value: "Reflectancia", angle: -90, position: "insideLeft" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Line type="monotone" dataKey="flowers" stroke="hsl(var(--chart-1))" strokeWidth={2} name="Flores" />
                <Line type="monotone" dataKey="leaves" stroke="hsl(var(--chart-2))" strokeWidth={2} name="Hojas" />
                <Line type="monotone" dataKey="soil" stroke="hsl(var(--chart-3))" strokeWidth={2} name="Suelo" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Seasonal Blooming Patterns */}
        <Card>
          <CardHeader>
            <CardTitle>Patrones de Floración Estacional</CardTitle>
            <CardDescription>Porcentaje de cobertura floral y diversidad de especies durante el año</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={bloomingData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="coverage"
                  stroke="hsl(var(--chart-4))"
                  fill="hsl(var(--chart-4))"
                  fillOpacity={0.3}
                  name="Cobertura %"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Current Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Estado Actual de Floración</CardTitle>
            <CardDescription>Monitoreo en tiempo real a través de regiones</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Campos de Amapola de California</span>
                <Badge variant="secondary">Floración Máxima</Badge>
              </div>
              <Progress value={92} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Flores Silvestres del Desierto</span>
                <Badge variant="outline">Floración Temprana</Badge>
              </div>
              <Progress value={35} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Praderas de Montaña</span>
                <Badge variant="outline">Pre-Floración</Badge>
              </div>
              <Progress value={15} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Descubrimientos Recientes</CardTitle>
            <CardDescription>Últimos hallazgos del análisis espectral</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-chart-1 rounded-full mt-2"></div>
              <div className="text-sm">
                <p className="font-medium">Nueva variante de especie detectada</p>
                <p className="text-muted-foreground text-xs">Firma espectral única a 580nm</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-chart-2 rounded-full mt-2"></div>
              <div className="text-sm">
                <p className="font-medium">Cambio en tiempo de floración observado</p>
                <p className="text-muted-foreground text-xs">2 semanas antes del promedio histórico</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-chart-3 rounded-full mt-2"></div>
              <div className="text-sm">
                <p className="font-medium">Modelo de clasificación mejorado</p>
                <p className="text-muted-foreground text-xs">Precisión mejorada al 97.2%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Rendimiento del Sistema</CardTitle>
            <CardDescription>Métricas de salud del sistema de monitoreo</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">Procesamiento de Datos</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-muted-foreground">En Línea</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Conexión Satelital</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-muted-foreground">Estable</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Clasificación IA</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-xs text-muted-foreground">Procesando</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Almacenamiento de Datos</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-muted-foreground">87% Disponible</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
