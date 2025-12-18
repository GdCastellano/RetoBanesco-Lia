"use client"

import { Card } from "@/components/ui/card"
import { TrendingUp, Users, Activity, MessageSquare } from "lucide-react"

export default function ManagementDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#007A53] py-4 px-6 shadow-md">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white rounded-lg p-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#007A53] rounded-full flex items-center justify-center">
                    <div className="w-4 h-4 bg-white rounded-full"></div>
                  </div>
                  <span className="font-bold text-[#003d5c] text-xl">Banesco</span>
                </div>
              </div>
              <span className="text-white font-semibold">Panel de Control LÍA</span>
            </div>
            <div className="text-white text-sm">Gerencia</div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#003d5c] mb-2">Dashboard de Análisis</h1>
          <p className="text-gray-600">Sistema de Inteligencia Adaptativa LÍA</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-[#007A53]" />
              <span className="text-xs text-green-600 font-semibold">+12%</span>
            </div>
            <p className="text-2xl font-bold text-[#003d5c]">8,542</p>
            <p className="text-sm text-gray-600">Usuarios Activos</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Activity className="w-8 h-8 text-[#007A53]" />
              <span className="text-xs text-green-600 font-semibold">+24%</span>
            </div>
            <p className="text-2xl font-bold text-[#003d5c]">93.5%</p>
            <p className="text-sm text-gray-600">Satisfacción</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8 text-[#007A53]" />
              <span className="text-xs text-green-600 font-semibold">+8%</span>
            </div>
            <p className="text-2xl font-bold text-[#003d5c]">45,231</p>
            <p className="text-sm text-gray-600">Transacciones/día</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <MessageSquare className="w-8 h-8 text-[#007A53]" />
              <span className="text-xs text-green-600 font-semibold">+18%</span>
            </div>
            <p className="text-2xl font-bold text-[#003d5c]">4.8/5</p>
            <p className="text-sm text-gray-600">Valoración LÍA</p>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Usage Distribution */}
          <Card className="p-6">
            <h3 className="text-lg font-bold text-[#003d5c] mb-6">Distribución de Usuarios por Modo</h3>
            <div className="flex items-center justify-center">
              <div className="relative w-64 h-64">
                {/* Donut Chart Simulation */}
                <svg viewBox="0 0 100 100" className="transform -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e7eb" strokeWidth="20" />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#007A53"
                    strokeWidth="20"
                    strokeDasharray="175.93 251.33"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#003d5c"
                    strokeWidth="20"
                    strokeDasharray="75.4 251.33"
                    strokeDashoffset="-175.93"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-[#003d5c]">8,542</p>
                    <p className="text-sm text-gray-600">Total</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-[#007A53] rounded"></div>
                  <span className="text-sm font-medium text-gray-700">Modo Estándar</span>
                </div>
                <span className="font-bold text-[#003d5c]">5,985 (70%)</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-[#003d5c] rounded"></div>
                  <span className="text-sm font-medium text-gray-700">Modo Simple</span>
                </div>
                <span className="font-bold text-[#003d5c]">2,557 (30%)</span>
              </div>
            </div>
          </Card>

          {/* Top Functions */}
          <Card className="p-6">
            <h3 className="text-lg font-bold text-[#003d5c] mb-6">Funciones Más Utilizadas</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Pago Móvil</span>
                  <span className="font-bold text-[#003d5c]">42%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-[#007A53] h-3 rounded-full" style={{ width: "42%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Consulta de Saldo</span>
                  <span className="font-bold text-[#003d5c]">28%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-[#007A53] h-3 rounded-full" style={{ width: "28%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Transferencias</span>
                  <span className="font-bold text-[#003d5c]">18%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-[#007A53] h-3 rounded-full" style={{ width: "18%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Recargas</span>
                  <span className="font-bold text-[#003d5c]">12%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-[#007A53] h-3 rounded-full" style={{ width: "12%" }}></div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Sentiment Analysis & Feedback */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sentiment Trend */}
          <Card className="p-6">
            <h3 className="text-lg font-bold text-[#003d5c] mb-6">Satisfacción del Usuario (Últimos 30 días)</h3>
            <div className="relative h-64">
              <svg viewBox="0 0 400 200" className="w-full h-full">
                {/* Grid lines */}
                <line x1="0" y1="180" x2="400" y2="180" stroke="#e5e7eb" strokeWidth="1" />
                <line x1="0" y1="135" x2="400" y2="135" stroke="#e5e7eb" strokeWidth="1" />
                <line x1="0" y1="90" x2="400" y2="90" stroke="#e5e7eb" strokeWidth="1" />
                <line x1="0" y1="45" x2="400" y2="45" stroke="#e5e7eb" strokeWidth="1" />

                {/* Trend line */}
                <polyline
                  points="0,120 50,110 100,100 150,85 200,75 250,65 300,50 350,40 400,30"
                  fill="none"
                  stroke="#007A53"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Area fill */}
                <polygon
                  points="0,120 50,110 100,100 150,85 200,75 250,65 300,50 350,40 400,30 400,180 0,180"
                  fill="#007A53"
                  fillOpacity="0.1"
                />
              </svg>
            </div>
            <div className="flex items-center justify-center gap-8 mt-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-[#007A53]">↑ 24%</p>
                <p className="text-sm text-gray-600">Mejora</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-[#003d5c]">93.5%</p>
                <p className="text-sm text-gray-600">Satisfacción Actual</p>
              </div>
            </div>
          </Card>

          {/* User Feedback */}
          <Card className="p-6">
            <h3 className="text-lg font-bold text-[#003d5c] mb-6">Comentarios Recientes</h3>
            <div className="space-y-4">
              <div className="bg-green-50 border-l-4 border-[#007A53] p-4 rounded">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">⭐⭐⭐⭐⭐</span>
                  <span className="text-xs text-gray-500">Hace 2 horas</span>
                </div>
                <p className="text-sm text-gray-700">
                  "Excelente idea el Modo Simple, mi mamá ahora puede usar la banca digital sin problemas."
                </p>
              </div>

              <div className="bg-green-50 border-l-4 border-[#007A53] p-4 rounded">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">⭐⭐⭐⭐⭐</span>
                  <span className="text-xs text-gray-500">Hace 5 horas</span>
                </div>
                <p className="text-sm text-gray-700">
                  "Muy útil que LÍA organice mis operaciones frecuentes. Ahorro mucho tiempo."
                </p>
              </div>

              <div className="bg-green-50 border-l-4 border-[#007A53] p-4 rounded">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">⭐⭐⭐⭐⭐</span>
                  <span className="text-xs text-gray-500">Hace 1 día</span>
                </div>
                <p className="text-sm text-gray-700">
                  "El pago rápido biométrico es increíble. Súper seguro y conveniente."
                </p>
              </div>

              <div className="bg-blue-50 border-l-4 border-[#003d5c] p-4 rounded">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">⭐⭐⭐⭐</span>
                  <span className="text-xs text-gray-500">Hace 1 día</span>
                </div>
                <p className="text-sm text-gray-700">"Me gustaría que agreguen soporte para Apple Pay en el futuro."</p>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
