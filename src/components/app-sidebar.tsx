"use client"

import * as React from "react"
import {
  Cloud,
  CloudRain,
  Gauge,
  Home,
  LineChart,
  MapPin,
  Settings,
  Thermometer,
  Wind,
  Zap,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "Admin Orvall",
    email: "admin@orvall.com.br",
    avatar: "/avatars/admin.jpg",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: Home,
      isActive: true,
      items: [
        {
          title: "Visão Geral",
          url: "/dashboard",
        },
        {
          title: "Tempo Real",
          url: "/dashboard/realtime",
        },
        {
          title: "Histórico",
          url: "/dashboard/history",
        },
      ],
    },
    {
      title: "Estações",
      url: "#",
      icon: MapPin,
      items: [
        {
          title: "Estação Centro",
          url: "/dashboard/stations/centro",
        },
        {
          title: "Estação Sul",
          url: "/dashboard/stations/sul",
        },
        {
          title: "Estação Norte",
          url: "/dashboard/stations/norte",
        },
        {
          title: "Estação Oeste",
          url: "/dashboard/stations/oeste",
        },
      ],
    },
    {
      title: "Sensores",
      url: "#",
      icon: Gauge,
      items: [
        {
          title: "Temperatura",
          url: "/dashboard/sensors/temperature",
        },
        {
          title: "Umidade",
          url: "/dashboard/sensors/humidity",
        },
        {
          title: "Pressão",
          url: "/dashboard/sensors/pressure",
        },
        {
          title: "Vento",
          url: "/dashboard/sensors/wind",
        },
      ],
    },
    {
      title: "Relatórios",
      url: "#",
      icon: LineChart,
      items: [
        {
          title: "Diário",
          url: "/dashboard/reports/daily",
        },
        {
          title: "Semanal",
          url: "/dashboard/reports/weekly",
        },
        {
          title: "Mensal",
          url: "/dashboard/reports/monthly",
        },
        {
          title: "Personalizado",
          url: "/dashboard/reports/custom",
        },
      ],
    },
    {
      title: "Configurações",
      url: "#",
      icon: Settings,
      items: [
        {
          title: "Alertas",
          url: "/dashboard/settings/alerts",
        },
        {
          title: "Usuários",
          url: "/dashboard/settings/users",
        },
        {
          title: "API",
          url: "/dashboard/settings/api",
        },
        {
          title: "Sistema",
          url: "/dashboard/settings/system",
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: "Suporte",
      url: "/support",
      icon: Cloud,
    },
    {
      title: "Documentação",
      url: "/docs",
      icon: LineChart,
    },
  ],
  projects: [
    {
      name: "Previsão do Tempo",
      url: "/dashboard/weather",
      icon: CloudRain,
    },
    {
      name: "Análise Climática",
      url: "/dashboard/climate",
      icon: Thermometer,
    },
    {
      name: "Monitoramento",
      url: "/dashboard/monitoring",
      icon: Wind,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="/dashboard">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-yellow-400 text-black">
                  <Zap className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">Orvall</span>
                  <span className="truncate text-xs">Meteorologia</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
