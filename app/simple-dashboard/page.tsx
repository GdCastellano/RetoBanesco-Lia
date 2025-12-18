"use client"

import { useState } from "react"
import { Send, Search, HelpCircle, Smartphone, X, Building2, CreditCard, Phone } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const searchCommands = [
  {
    keywords: ["pago movil", "pago móvil", "enviar pago", "hacer pago"],
    action: "pagoMovil",
    label: "Hacer un Pago Móvil",
  },
  { keywords: ["ver saldo", "consultar saldo", "mi saldo", "saldo"], action: "verSaldo", label: "Ver mi Saldo" },
  {
    keywords: ["transferencia", "transferir", "enviar dinero"],
    action: "transferir",
    label: "Hacer una Transferencia",
  },
  {
    keywords: ["transferencia mercantil", "transferir mercantil", "enviar mercantil"],
    action: "transferirMercantil",
    label: "Transferir a Mercantil",
  },
  {
    keywords: ["recarga", "recargar", "recarga telefonica", "recarga movistar", "recarga digitel"],
    action: "recarga",
    label: "Recarga Telefónica",
  },
  { keywords: ["recarga movistar"], action: "recargaMovistar", label: "Recarga Movistar" },
  { keywords: ["recarga digitel"], action: "recargaDigitel", label: "Recarga Digitel" },
  { keywords: ["pago servicio", "pagar servicio", "servicios"], action: "pagoServicio", label: "Pago de Servicios" },
  {
    keywords: ["mis transferencias", "ver transferencias", "transferencias"],
    action: "verTransferencias",
    label: "Ver mis Transferencias",
  },
]

export default function SimpleDashboard() {
  const [showSimplePayment, setShowSimplePayment] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [filteredSuggestions, setFilteredSuggestions] = useState<typeof searchCommands>([])

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    if (value.trim().length > 2) {
      const filtered = searchCommands.filter((cmd) =>
        cmd.keywords.some((keyword) => keyword.toLowerCase().includes(value.toLowerCase())),
      )
      setFilteredSuggestions(filtered)
      setShowSuggestions(filtered.length > 0)
    } else {
      setShowSuggestions(false)
    }
  }

  const handleSuggestionClick = (action: string) => {
    setShowSuggestions(false)
    setSearchQuery("")

    switch (action) {
      case "pagoMovil":
        setShowSimplePayment(true)
        break
      case "verSaldo":
        alert("Mostrando saldo de tus cuentas...")
        break
      case "transferir":
      case "transferirMercantil":
        alert("Redirigiendo a Transferencias...")
        break
      case "recarga":
      case "recargaMovistar":
      case "recargaDigitel":
        alert("Redirigiendo a Recargas Telefónicas...")
        break
      case "pagoServicio":
        alert("Redirigiendo a Pago de Servicios...")
        break
      case "verTransferencias":
        alert("Mostrando historial de transferencias...")
        break
    }
  }

  return (
    <>
      <div className="min-h-screen bg-white flex flex-col">
        {/* Header */}
        <header className="bg-[#007A53] py-4 px-6">
          <div className="container mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-white rounded-lg p-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#007A53] rounded-full flex items-center justify-center">
                    <div className="w-4 h-4 bg-white rounded-full"></div>
                  </div>
                  <span className="font-bold text-[#003d5c] text-xl">Banesco</span>
                </div>
              </div>
            </div>

            <div className="flex-1 max-w-xl relative">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  onFocus={() => searchQuery.length > 2 && setShowSuggestions(true)}
                  placeholder="Pregúntale a LÍA... ej: 'quiero hacer un pago móvil'"
                  className="w-full pl-11 pr-4 py-2.5 bg-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-white/50 placeholder:text-gray-400"
                />
              </div>

              {/* Search Suggestions Dropdown */}
              {showSuggestions && (
                <div className="absolute top-full mt-2 w-full bg-white rounded-lg shadow-xl border border-gray-200 z-50 overflow-hidden">
                  <div className="p-2 bg-gray-50 border-b">
                    <p className="text-xs font-semibold text-gray-500">LÍA SUGIERE:</p>
                  </div>
                  {filteredSuggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion.action)}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 border-b last:border-b-0"
                    >
                      <div className="w-8 h-8 bg-[#007A53] rounded-full flex items-center justify-center">
                        <Search className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-medium text-[#003d5c]">{suggestion.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link href="/standard-dashboard">
              <button className="text-white text-sm font-medium hover:underline whitespace-nowrap">
                Cambiar a Modo Estándar
              </button>
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex items-center justify-center px-6 py-8">
          <div className="w-full max-w-4xl">
            <h1 className="text-3xl font-bold text-[#003d5c] text-center mb-8">¿Qué necesitas?</h1>

            {/* Action Buttons Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Consultar Saldo */}
              <button className="bg-white border-2 border-[#007A53] rounded-xl p-8 hover:bg-gray-50 transition-colors shadow-md group">
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-[#007A53] rounded-full flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-lg">
                    <Search className="w-10 h-10 text-white drop-shadow-md" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#003d5c]">Ver Saldo</h2>
                </div>
              </button>

              <button
                onClick={() => setShowSimplePayment(true)}
                className="bg-[#007A53] border-2 border-[#007A53] rounded-xl p-8 hover:bg-[#006644] transition-colors shadow-md group"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-lg">
                    <Smartphone className="w-10 h-10 text-[#007A53] drop-shadow-md" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">Pago Móvil</h2>
                </div>
              </button>

              {/* Transferir */}
              <button className="bg-white border-2 border-[#007A53] rounded-xl p-8 hover:bg-gray-50 transition-colors shadow-md group">
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-[#007A53] rounded-full flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-lg">
                    <Send className="w-10 h-10 text-white drop-shadow-md" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#003d5c]">Transferir</h2>
                </div>
              </button>

              {/* Ayuda / LÍA */}
              <button className="bg-white border-2 border-[#003d5c] rounded-xl p-8 hover:bg-gray-50 transition-colors shadow-md group">
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-[#003d5c] rounded-full flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-lg">
                    <HelpCircle className="w-10 h-10 text-white drop-shadow-md" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#003d5c]">Ayuda</h2>
                </div>
              </button>
            </div>
          </div>
        </main>
      </div>

      {showSimplePayment && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md bg-white p-8 relative shadow-2xl animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setShowSimplePayment(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-1"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="text-2xl font-bold text-[#003d5c] mb-6">Pago Móvil Simple</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Banco</label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select className="w-full pl-11 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#007A53] outline-none appearance-none bg-white">
                    <option>Banesco</option>
                    <option>Banco de Venezuela</option>
                    <option>Mercantil</option>
                    <option>Provincial</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Cédula</label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    className="w-full pl-11 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#007A53] outline-none"
                    placeholder="V-12345678"
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Teléfono</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    className="w-full pl-11 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#007A53] outline-none"
                    placeholder="0414-1234567"
                  />
                </div>
              </div>

              {/* Amount */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Monto</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-lg">Bs.</span>
                  <input
                    type="text"
                    className="w-full pl-14 pr-4 py-3 border-2 border-gray-300 rounded-lg text-2xl font-bold text-[#003d5c] focus:border-[#007A53] outline-none"
                    placeholder="0.00"
                  />
                </div>
              </div>

              <Button className="w-full h-14 bg-[#007A53] hover:bg-[#006644] text-white font-semibold text-lg flex items-center justify-center gap-2 shadow-md">
                <Smartphone className="w-5 h-5" />
                Enviar Pago
              </Button>
            </div>
          </Card>
        </div>
      )}
    </>
  )
}
