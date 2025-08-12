'use client';

import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const temperatureData = [
  { time: '00:00', temperature: 18, humidity: 65 },
  { time: '03:00', temperature: 16, humidity: 68 },
  { time: '06:00', temperature: 15, humidity: 72 },
  { time: '09:00', temperature: 22, humidity: 58 },
  { time: '12:00', temperature: 28, humidity: 45 },
  { time: '15:00', temperature: 32, humidity: 38 },
  { time: '18:00', temperature: 29, humidity: 42 },
  { time: '21:00', temperature: 24, humidity: 52 },
];

const precipitationData = [
  { day: 'Seg', precipitation: 2.4 },
  { day: 'Ter', precipitation: 0.8 },
  { day: 'Qua', precipitation: 5.2 },
  { day: 'Qui', precipitation: 0.0 },
  { day: 'Sex', precipitation: 1.6 },
  { day: 'Sáb', precipitation: 8.3 },
  { day: 'Dom', precipitation: 3.1 },
];

const windData = [
  { direction: 'N', speed: 12, frequency: 18 },
  { direction: 'NE', speed: 8, frequency: 15 },
  { direction: 'E', speed: 6, frequency: 12 },
  { direction: 'SE', speed: 14, frequency: 22 },
  { direction: 'S', speed: 16, frequency: 25 },
  { direction: 'SW', speed: 11, frequency: 8 },
  { direction: 'W', speed: 9, frequency: 0 },
  { direction: 'NW', speed: 13, frequency: 0 },
];

const sensorData = [
  { name: 'Funcionando', value: 85, color: '#22c55e' },
  { name: 'Manutenção', value: 10, color: '#f59e0b' },
  { name: 'Offline', value: 5, color: '#ef4444' },
];

const chartConfig = {
  temperature: {
    label: 'Temperatura',
    color: '#f59e0b',
  },
  humidity: {
    label: 'Umidade',
    color: '#3b82f6',
  },
  precipitation: {
    label: 'Precipitação',
    color: '#06b6d4',
  },
  wind: {
    label: 'Vento',
    color: '#8b5cf6',
  },
};

export default function Page() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="overflow-hidden">
        <header className="flex h-16 shrink-0 items-center gap-2 border-b min-w-0">
          <div className="flex items-center gap-2 px-4 min-w-0 flex-1">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb className="min-w-0">
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="/dashboard">
                    Dashboard
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>Meteorológico</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
          <div className="flex items-center space-x-2 px-4 shrink-0">
            <Badge className="bg-green-50 text-black border-green-200 whitespace-nowrap">
              ● Ao Vivo
            </Badge>
            <span className="text-sm text-gray-500 whitespace-nowrap hidden sm:inline">Última atualização: 18:00</span>
          </div>
        </header>

        <div className="flex-1 overflow-auto">
          <div className="flex flex-col gap-4 p-2 sm:p-4 max-w-full min-h-0">
            {/* Header Principal */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-2 md:space-y-0 max-w-full">
              <div className="min-w-0">
                <h1 className="text-2xl sm:text-3xl font-bold text-black">Dashboard Meteorológico</h1>
                <p className="text-gray-600 mt-1">Monitoramento em tempo real - São Paulo, SP</p>
              </div>
            </div>

          {/* Alertas */}
          <Alert className="border-yellow-200 bg-yellow-50 max-w-full">
            <svg className="w-4 h-4 text-yellow-600 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <AlertDescription className="text-yellow-800 min-w-0">
              <strong>Alerta de Chuva:</strong> Precipitação intensa prevista para as próximas 2 horas.
            </AlertDescription>
          </Alert>

          {/* Cards de Métricas Principais */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 max-w-full min-w-0">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Temperatura</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-black">28°C</div>
                <div className="flex items-center mt-2">
                  <svg className="w-4 h-4 text-red-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-red-600 font-medium">+2.3°C</span>
                  <span className="text-sm text-gray-500 ml-1">vs ontem</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Umidade</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-black">65%</div>
                <Progress value={65} className="mt-2" />
                <span className="text-sm text-gray-500 mt-1">Ideal: 40-60%</span>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Pressão</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-black">1013</div>
                <div className="text-sm text-gray-500">hPa</div>
                <Badge className="mt-2 bg-green-50 text-green-700 border-green-200">
                  Estável
                </Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Vento</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-black">12</div>
                <div className="text-sm text-gray-500">km/h SE</div>
                <div className="flex items-center mt-2">
                  <div className="w-4 h-4 bg-yellow-400 rounded-full mr-2"></div>
                  <span className="text-sm text-gray-600">Moderado</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Gráficos Principais */}
          <Tabs defaultValue="temperature" className="space-y-2 sm:space-y-4 max-w-full min-w-0">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 gap-1 sm:gap-2 text-xs sm:text-sm overflow-x-auto min-w-0">
              <TabsTrigger value="temperature">Temperatura</TabsTrigger>
              <TabsTrigger value="precipitation">Precipitação</TabsTrigger>
              <TabsTrigger value="wind">Vento</TabsTrigger>
              <TabsTrigger value="sensors">Sensores</TabsTrigger>
            </TabsList>

            <TabsContent value="temperature">
              <Card className="max-w-full min-w-0">
                <CardHeader>
                  <CardTitle>Temperatura e Umidade - Últimas 24h</CardTitle>
                  <CardDescription>
                    Monitoramento contínuo dos níveis de temperatura e umidade
                  </CardDescription>
                </CardHeader>
                <CardContent className="max-w-full min-w-0 overflow-hidden">
                  <ChartContainer config={chartConfig} className="min-h-[300px] sm:min-h-[400px] w-full">
                    <ResponsiveContainer width="100%" height={400}>
                      <LineChart data={temperatureData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200" />
                        <XAxis dataKey="time" className="text-gray-600" />
                        <YAxis className="text-gray-600" />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line 
                          type="monotone" 
                          dataKey="temperature" 
                          stroke="#f59e0b" 
                          strokeWidth={3}
                          dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="humidity" 
                          stroke="#3b82f6" 
                          strokeWidth={3}
                          dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="precipitation">
              <Card className="max-w-full min-w-0">
                <CardHeader>
                  <CardTitle>Precipitação Semanal</CardTitle>
                  <CardDescription>
                    Quantidade de chuva registrada nos últimos 7 dias
                  </CardDescription>
                </CardHeader>
                <CardContent className="max-w-full min-w-0 overflow-hidden">
                  <ChartContainer config={chartConfig} className="min-h-[300px] sm:min-h-[400px] w-full">
                    <ResponsiveContainer width="100%" height={400}>
                      <BarChart data={precipitationData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200" />
                        <XAxis dataKey="day" className="text-gray-600" />
                        <YAxis className="text-gray-600" />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="precipitation" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="wind">
              <Card className="max-w-full min-w-0">
                <CardHeader>
                  <CardTitle>Análise de Vento</CardTitle>
                  <CardDescription>
                    Direção e velocidade do vento por direção cardeal
                  </CardDescription>
                </CardHeader>
                <CardContent className="max-w-full min-w-0 overflow-hidden">
                  <ChartContainer config={chartConfig} className="min-h-[300px] sm:min-h-[400px] w-full">
                    <ResponsiveContainer width="100%" height={400}>
                      <AreaChart data={windData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200" />
                        <XAxis dataKey="direction" className="text-gray-600" />
                        <YAxis className="text-gray-600" />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Area 
                          type="monotone" 
                          dataKey="speed" 
                          stroke="#8b5cf6" 
                          fill="#8b5cf6" 
                          fillOpacity={0.3}
                          strokeWidth={2}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="sensors">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 sm:gap-4 max-w-full min-w-0">
                <Card className="max-w-full min-w-0">
                  <CardHeader>
                    <CardTitle>Status dos Sensores</CardTitle>
                    <CardDescription>
                      Estado operacional da rede de sensores
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="max-w-full min-w-0">
                    <ChartContainer config={chartConfig} className="min-h-[250px] sm:min-h-[300px] w-full">
                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                          <Pie
                            data={sensorData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {sensorData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <ChartTooltip content={<ChartTooltipContent />} />
                        </PieChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                    <div className="mt-4 space-y-2">
                      {sensorData.map((item, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div 
                              className="w-3 h-3 rounded-full mr-2" 
                              style={{ backgroundColor: item.color }}
                            ></div>
                            <span className="text-sm text-gray-600">{item.name}</span>
                          </div>
                          <span className="text-sm font-medium">{item.value}%</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="max-w-full min-w-0">
                  <CardHeader>
                    <CardTitle>Estações Ativas</CardTitle>
                    <CardDescription>
                      Monitoramento das estações meteorológicas
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 max-w-full min-w-0">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                        <div>
                          <div className="font-medium text-green-800">Estação Centro</div>
                          <div className="text-sm text-green-600">Online • 15 sensores</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Ativo</Badge>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                        <div>
                          <div className="font-medium text-yellow-800">Estação Sul</div>
                          <div className="text-sm text-yellow-600">Manutenção • 12 sensores</div>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-800">Manutenção</Badge>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                        <div>
                          <div className="font-medium text-green-800">Estação Norte</div>
                          <div className="text-sm text-green-600">Online • 18 sensores</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Ativo</Badge>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                        <div>
                          <div className="font-medium text-green-800">Estação Oeste</div>
                          <div className="text-sm text-green-600">Online • 14 sensores</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Ativo</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Cards Adicionais */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4 max-w-full min-w-0">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Previsão 48h</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Hoje 18:00</span>
                  <div className="flex items-center">
                    <span className="text-yellow-500 mr-2">☀️</span>
                    <span className="font-medium">29°C</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Amanhã 06:00</span>
                  <div className="flex items-center">
                    <span className="text-blue-500 mr-2">🌧️</span>
                    <span className="font-medium">22°C</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Amanhã 18:00</span>
                  <div className="flex items-center">
                    <span className="text-gray-500 mr-2">☁️</span>
                    <span className="font-medium">25°C</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Qualidade do Ar</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600 mb-2">Boa</div>
                <Progress value={75} className="mb-2" />
                <div className="text-sm text-gray-600">
                  <div>PM2.5: 12 μg/m³</div>
                  <div>PM10: 25 μg/m³</div>
                  <div>O₃: 45 μg/m³</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Índice UV</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600 mb-2">Alto (8)</div>
                <Progress value={80} className="mb-2" />
                <div className="text-sm text-gray-600">
                  Recomenda-se proteção solar entre 10h-16h
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
