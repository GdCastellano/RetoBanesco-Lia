"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CreditCard, Send, Smartphone, X, UserPlus, ChevronRight, Phone, Search, Building2 } from "lucide-react"
import Link from "next/link"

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

export default function StandardDashboard() {
  const [showQuickPay, setShowQuickPay] = useState(false)
  const [showBeneficiaries, setShowBeneficiaries] = useState(false)
  const [selectedBeneficiary, setSelectedBeneficiary] = useState({
    name: "María Contreras",
    phone: "0414-1234567",
    cedula: "V-18234567",
    bank: "Banesco",
    initials: "MC",
  })
  const [searchQuery, setSearchQuery] = useState("")
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [filteredSuggestions, setFilteredSuggestions] = useState<typeof searchCommands>([])

  const recentBeneficiaries = [
    {
      name: "María Contreras",
      phone: "0414-1234567",
      cedula: "V-18234567",
      initials: "MC",
      bank: "Banesco",
    },
    { name: "Pedro Ramírez", phone: "0424-9876543", cedula: "V-12456789", initials: "PR", bank: "Banesco" },
    { name: "Ana García", phone: "0412-5551234", cedula: "V-25678901", initials: "AG", bank: "Mercantil" },
  ]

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
        setShowQuickPay(true)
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
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-[#007A53] py-4 px-6 shadow-sm">
          <div className="container mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-8">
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

            <div className="flex items-center gap-4">
              <Link href="/simple-dashboard">
                <Button variant="outline" className="bg-white border-white text-[#007A53] hover:bg-gray-100">
                  Modo Simple
                </Button>
              </Link>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-6 py-8">
          {/* Welcome */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#003d5c] mb-1">Bienvenido, Juan</h1>
            <p className="text-sm text-gray-500">Último acceso: Hoy</p>
          </div>

          {/* Frequent Actions - Personalized by LÍA */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <h2 className="text-xl font-bold text-[#003d5c]">Acciones Frecuentes</h2>
              <div className="bg-[#007A53] text-white text-xs px-2 py-0.5 rounded-full">LÍA</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card
                className="p-4 hover:shadow-md transition-shadow cursor-pointer border border-gray-200 hover:border-[#007A53] group"
                onClick={() => setShowQuickPay(true)}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#007A53] rounded-full flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                    <Smartphone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#003d5c]">Pago Móvil</h3>
                    <p className="text-xs text-gray-500">15 veces</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer border border-gray-200 hover:border-[#007A53] group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#007A53] rounded-full flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                    <Send className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#003d5c]">Transferencias</h3>
                    <p className="text-xs text-gray-500">8 veces</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer border border-gray-200 hover:border-[#007A53] group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#007A53] rounded-full flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                    <CreditCard className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#003d5c]">Recargas</h3>
                    <p className="text-xs text-gray-500">6 veces</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Account Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-bold text-[#003d5c] mb-4">Mis Cuentas</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b">
                  <div>
                    <p className="text-sm font-medium text-[#003d5c]">Cuenta Corriente</p>
                    <p className="text-xs text-gray-500">**** 4521</p>
                  </div>
                  <p className="font-bold text-[#003d5c]">Bs. 12,450.00</p>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-[#003d5c]">Cuenta de Ahorros</p>
                    <p className="text-xs text-gray-500">**** 7832</p>
                  </div>
                  <p className="font-bold text-[#003d5c]">Bs. 8,320.00</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-bold text-[#003d5c] mb-4">Movimientos Recientes</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <div>
                    <p className="font-medium text-[#003d5c]">Pago Móvil</p>
                    <p className="text-xs text-gray-500">Hoy, 9:15 AM</p>
                  </div>
                  <p className="font-semibold text-red-600">-Bs. 250.00</p>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <div>
                    <p className="font-medium text-[#003d5c]">Transferencia</p>
                    <p className="text-xs text-gray-500">Ayer</p>
                  </div>
                  <p className="font-semibold text-green-600">+Bs. 1,500.00</p>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <div>
                    <p className="font-medium text-[#003d5c]">Compra POS</p>
                    <p className="text-xs text-gray-500">Ayer</p>
                  </div>
                  <p className="font-semibold text-red-600">-Bs. 85.50</p>
                </div>
              </div>
            </Card>
          </div>
        </main>
      </div>

      {showQuickPay && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md bg-white p-6 relative shadow-2xl animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setShowQuickPay(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-1 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="text-2xl font-bold text-[#003d5c] mb-6">Pago Móvil</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Beneficiario</label>
                <button
                  onClick={() => setShowBeneficiaries(true)}
                  className="w-full flex items-center justify-between gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border-2 border-gray-200 hover:border-[#007A53]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#007A53] rounded-full flex items-center justify-center text-white font-bold shadow-md">
                      {selectedBeneficiary.initials}
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-[#003d5c]">{selectedBeneficiary.name}</p>
                      <p className="text-sm text-gray-600">{selectedBeneficiary.phone}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Banco</label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    className="w-full pl-11 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#007A53] outline-none bg-gray-50"
                    value={selectedBeneficiary.bank}
                    readOnly
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Cédula</label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    className="w-full pl-11 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#007A53] outline-none bg-gray-50"
                    value={selectedBeneficiary.cedula}
                    readOnly
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Teléfono</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    className="w-full pl-11 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#007A53] outline-none bg-gray-50"
                    value={selectedBeneficiary.phone}
                    readOnly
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
                    defaultValue="250.00"
                  />
                </div>
              </div>

              <Button className="w-full h-12 bg-[#007A53] hover:bg-[#006644] text-white font-semibold flex items-center justify-center gap-2 shadow-md">
                <Smartphone className="w-5 h-5" />
                Confirmar Pago
              </Button>
            </div>
          </Card>
        </div>
      )}

      {showBeneficiaries && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[60] p-4">
          <Card className="w-full max-w-md bg-white p-6 relative shadow-2xl animate-in fade-in zoom-in duration-200 max-h-[80vh] overflow-y-auto">
            <button
              onClick={() => setShowBeneficiaries(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-1 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="text-2xl font-bold text-[#003d5c] mb-6">Seleccionar Beneficiario</h2>

            <div className="space-y-4">
              {/* Add New Beneficiary */}
              <button className="w-full flex items-center gap-3 p-4 bg-[#007A53] hover:bg-[#006644] text-white rounded-lg transition-colors shadow-md">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <UserPlus className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="font-semibold">Agregar Nuevo Beneficiario</p>
                </div>
              </button>

              {/* Recent Beneficiaries */}
              <div>
                <h3 className="text-sm font-semibold text-gray-500 mb-3">RECIENTES</h3>
                <div className="space-y-2">
                  {recentBeneficiaries.map((beneficiary, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSelectedBeneficiary(beneficiary)
                        setShowBeneficiaries(false)
                      }}
                      className="w-full flex items-center gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border-2 border-transparent hover:border-[#007A53]"
                    >
                      <div className="w-12 h-12 bg-[#007A53] rounded-full flex items-center justify-center text-white font-bold shadow-md">
                        {beneficiary.initials}
                      </div>
                      <div className="text-left flex-1">
                        <p className="font-semibold text-[#003d5c]">{beneficiary.name}</p>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Phone className="w-3 h-3" />
                          {beneficiary.phone}
                        </div>
                        <p className="text-xs text-gray-500">{beneficiary.bank}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </>
  )
}
