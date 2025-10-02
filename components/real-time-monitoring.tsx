"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import {
  Activity,
  Satellite,
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  Database,
  Wifi,
  Bell,
  Settings,
  Play,
  Pause,
  RefreshCw,
} from "lucide-react"

// Mock real-time data
const generateRealtimeData = () => {
  const now = new Date()
  return Array.from({ length: 20 }, (_, i) => ({
    time: new Date(now.getTime() - (19 - i) * 60000).toLocaleTimeString(),
    spectralIntensity: 0.4 + Math.random() * 0.4,
    bloomIndex: 0.3 + Math.random() * 0.5,
    temperature: 20 + Math.random() * 15,
    humidity: 30 + Math.random() * 40,
  }))
}

const systemAlerts = [
  {
    id: 1,
    type: "warning",
    message: "Deriva de calibración espectral detectada en Sitio 3",
    timestamp: "hace 2 minutos",
    severity: "medium",
  },
  {
    id: 2,
    type: "info",
    message: "Nueva firma de especie detectada: 97% de confianza",
    timestamp: "hace 5 minutos",
    severity: "low",
  },
  {
    id: 3,
    type: "success",
    message: "Verificación de calidad de datos aprobada para todos los sitios activos",
    timestamp: "hace 8 minutos",
    severity: "low",
  },
  {
    id: 4,
    type: "error",
    message: "Tiempo de espera de comunicación con Sitio 7",
    timestamp: "hace 12 minutos",
    severity: "high",
  },
  {
    id: 5,
    type: "info",
    message: "Mantenimiento programado completado en sensor de imágenes",
    timestamp: "hace 15 minutos",
    severity: "low",
  },
]

const dataStreams = [
  {
    id: "spectral",
    name: "Análisis Espectral",
    status: "active",
    dataRate: "2.4 MB/s",
    lastUpdate: "hace 1s",
    quality: 98,
  },
  {
    id: "imaging",
    name: "Imágenes Hiperespectrales",
    status: "active",
    dataRate: "15.7 MB/s",
    lastUpdate: "hace 0.5s",
    quality: 95,
  },
  {
    id: "classification",
    name: "Clasificación IA",
    status: "processing",
    dataRate: "850 KB/s",
    lastUpdate: "hace 2s",
    quality: 97,
  },
  {
    id: "environmental",
    name: "Sensores Ambientales",
    status: "active",
    dataRate: "45 KB/s",
    lastUpdate: "hace 1s",
    quality: 99,
  },
  {
    id: "satellite",
    name: "Telemetría Satelital",
    status: "standby",
    dataRate: "120 KB/s",
    lastUpdate: "hace 30s",
    quality: 92,
  },
]

export function RealTimeMonitoring() {
  const [realtimeData, setRealtimeData] = useState(generateRealtimeData())
  const [isMonitoring, setIsMonitoring] = useState(true)
  const [alertsEnabled, setAlertsEnabled] = useState(true)
  const [autoRefresh, setAutoRefresh] = useState(true)

  useEffect(() => {
    if (!isMonitoring) return

    const interval = setInterval(() => {
      setRealtimeData((prev) => {
        const newData = [...prev.slice(1)]
        const now = new Date()
        newData.push({
          time: now.toLocaleTimeString(),
          spectralIntensity: 0.4 + Math.random() * 0.4,
          bloomIndex: 0.3 + Math.random() * 0.5,
          temperature: 20 + Math.random() * 15,
          humidity: 30 + Math.random() * 40,
        })
        return newData
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [isMonitoring])

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "error":
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      default:
        return <Clock className="h-4 w-4 text-blue-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500"
      case "processing":
        return "bg-yellow-500"
      case "standby":
        return "bg-blue-500"
      case "error":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="space-y-6">
      {/* System Controls */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Centro de Control del Sistema
              </CardTitle>
              <CardDescription>Monitorear y controlar sistemas de adquisición de datos en tiempo real</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Switch checked={isMonitoring} onCheckedChange={setIsMonitoring} />
                <span className="text-sm">Monitoreo en Vivo</span>
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={alertsEnabled} onCheckedChange={setAlertsEnabled} />
                <span className="text-sm">Alertas</span>
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={autoRefresh} onCheckedChange={setAutoRefresh} />
                <span className="text-sm">Actualización Automática</span>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <Button
              variant={isMonitoring ? "destructive" : "default"}
              size="sm"
              onClick={() => setIsMonitoring(!isMonitoring)}
              className="gap-2"
            >
              {isMonitoring ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isMonitoring ? "Pausar" : "Iniciar"} Monitoreo
            </Button>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <RefreshCw className="h-4 w-4" />
              Actualizar Datos
            </Button>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Settings className="h-4 w-4" />
              Configuración del Sistema
            </Button>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="streams" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="streams">Flujos de Datos</TabsTrigger>
          <TabsTrigger value="realtime">Gráficos en Tiempo Real</TabsTrigger>
          <TabsTrigger value="alerts">Alertas del Sistema</TabsTrigger>
          <TabsTrigger value="performance">Rendimiento</TabsTrigger>
        </TabsList>

        <TabsContent value="streams" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {dataStreams.map((stream) => (
              <Card key={stream.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(stream.status)}`}></div>
                      {stream.name}
                    </CardTitle>
                    <Badge variant={stream.status === "active" ? "default" : "secondary"}>
                      {stream.status === "active"
                        ? "activo"
                        : stream.status === "processing"
                          ? "procesando"
                          : "en espera"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Tasa de Datos</div>
                      <div className="text-lg font-semibold">{stream.dataRate}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Última Actualización</div>
                      <div className="text-lg font-semibold">{stream.lastUpdate}</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Calidad de Datos</span>
                      <span>{stream.quality}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div className="h-2 rounded-full bg-chart-1" style={{ width: `${stream.quality}%` }}></div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      Ver Detalles
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      Configurar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="realtime" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Intensidad Espectral
                </CardTitle>
                <CardDescription>Fuerza de señal espectral en tiempo real</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={realtimeData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="time" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="spectralIntensity"
                      stroke="hsl(var(--chart-1))"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Índice de Floración
                </CardTitle>
                <CardDescription>Índice calculado de actividad floral</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={realtimeData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="time" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="bloomIndex"
                      stroke="hsl(var(--chart-2))"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Condiciones Ambientales</CardTitle>
                <CardDescription>Monitoreo de temperatura y humedad</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={realtimeData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="time" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="temperature"
                      stroke="hsl(var(--chart-3))"
                      strokeWidth={2}
                      dot={false}
                      name="Temperatura (°C)"
                    />
                    <Line
                      type="monotone"
                      dataKey="humidity"
                      stroke="hsl(var(--chart-4))"
                      strokeWidth={2}
                      dot={false}
                      name="Humedad (%)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Estado del Sistema</CardTitle>
                <CardDescription>Métricas operacionales actuales</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-chart-1">
                      {realtimeData[realtimeData.length - 1]?.spectralIntensity.toFixed(3)}
                    </div>
                    <div className="text-sm text-muted-foreground">Intensidad Actual</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-chart-2">
                      {realtimeData[realtimeData.length - 1]?.bloomIndex.toFixed(3)}
                    </div>
                    <div className="text-sm text-muted-foreground">Índice de Floración</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-chart-3">
                      {realtimeData[realtimeData.length - 1]?.temperature.toFixed(1)}°C
                    </div>
                    <div className="text-sm text-muted-foreground">Temperatura</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-chart-4">
                      {realtimeData[realtimeData.length - 1]?.humidity.toFixed(1)}%
                    </div>
                    <div className="text-sm text-muted-foreground">Humedad</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Alertas del Sistema
                  </CardTitle>
                  <CardDescription>Notificaciones y advertencias recientes del sistema</CardDescription>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-96">
                    <div className="space-y-3">
                      {systemAlerts.map((alert) => (
                        <div key={alert.id} className="flex items-start gap-3 p-3 rounded-lg border bg-card/50">
                          {getAlertIcon(alert.type)}
                          <div className="flex-1 space-y-1">
                            <p className="text-sm font-medium">{alert.message}</p>
                            <p className="text-xs text-muted-foreground">{alert.timestamp}</p>
                          </div>
                          <Badge
                            variant={
                              alert.severity === "high"
                                ? "destructive"
                                : alert.severity === "medium"
                                  ? "default"
                                  : "secondary"
                            }
                          >
                            {alert.severity === "high" ? "alta" : alert.severity === "medium" ? "media" : "baja"}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Resumen de Alertas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Críticas</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span className="text-sm font-medium">1</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Advertencias</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm font-medium">1</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Información</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm font-medium">3</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Configuración de Alertas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Notificaciones por Email</span>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Alertas SMS</span>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Notificaciones Push</span>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Alertas de Sonido</span>
                    <Switch defaultChecked />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Tiempo de Actividad del Sistema</CardTitle>
                <Satellite className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">99.8%</div>
                <p className="text-xs text-muted-foreground">Últimos 30 días</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Rendimiento de Datos</CardTitle>
                <Database className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">18.2 GB/h</div>
                <p className="text-xs text-muted-foreground">Tasa actual</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Latencia de Procesamiento</CardTitle>
                <Zap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2.3s</div>
                <p className="text-xs text-muted-foreground">Respuesta promedio</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Estado de Red</CardTitle>
                <Wifi className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">Excelente</div>
                <p className="text-xs text-muted-foreground">Fuerza de señal</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Resumen de Salud del Sistema</CardTitle>
              <CardDescription>Métricas integrales de rendimiento del sistema</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Uso de CPU</span>
                  <span>34%</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div className="h-2 rounded-full bg-chart-1" style={{ width: "34%" }}></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Uso de Memoria</span>
                  <span>67%</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div className="h-2 rounded-full bg-chart-2" style={{ width: "67%" }}></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Uso de Almacenamiento</span>
                  <span>45%</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div className="h-2 rounded-full bg-chart-3" style={{ width: "45%" }}></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Ancho de Banda de Red</span>
                  <span>78%</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div className="h-2 rounded-full bg-chart-4" style={{ width: "78%" }}></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
