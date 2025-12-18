import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Sparkles, Zap, Compass } from "lucide-react"

export default function OnboardingPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="bg-[#007A53] py-4 px-6">
        <div className="container mx-auto">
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
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-3xl">
          {/* LÍA Avatar */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-[#007A53] to-[#005a3d] rounded-full mb-6 relative">
              <Sparkles className="w-12 h-12 text-white" />
              <div className="absolute -top-1 -right-1 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
                <div className="w-6 h-6 bg-[#007A53] rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">AI</span>
                </div>
              </div>
            </div>
            <h1 className="text-4xl font-bold text-[#003d5c] mb-3">¡Hola! Soy Lía</h1>
            <p className="text-xl text-gray-600">¿Cómo prefieres usar tu banco?</p>
          </div>

          {/* Mode Selection Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Modo Rápido */}
            <Link href="/standard-dashboard" className="block group">
              <Card className="h-full p-8 border-2 border-gray-200 hover:border-[#007A53] hover:shadow-lg transition-all cursor-pointer">
                <div className="flex flex-col items-center text-center h-full">
                  <div className="w-20 h-20 bg-[#007A53] rounded-full flex items-center justify-center mb-6 shadow-md">
                    <Zap className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#003d5c] mb-3">Modo Rápido</h2>
                  <p className="text-gray-600 text-lg flex-1">Soy experto. Quiero control total.</p>
                  <div className="mt-6 px-6 py-2 bg-gray-100 rounded-full text-sm text-gray-600 group-hover:bg-[#007A53] group-hover:text-white transition-colors">
                    Para usuarios experimentados
                  </div>
                </div>
              </Card>
            </Link>

            {/* Modo Guiado */}
            <Link href="/simple-dashboard" className="block group">
              <Card className="h-full p-8 border-2 border-gray-200 hover:border-[#007A53] hover:shadow-lg transition-all cursor-pointer">
                <div className="flex flex-col items-center text-center h-full">
                  <div className="w-20 h-20 bg-[#007A53] rounded-full flex items-center justify-center mb-6 shadow-md">
                    <Compass className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#003d5c] mb-3">Modo Guiado</h2>
                  <p className="text-gray-600 text-lg flex-1">Prefiero ayuda y simplicidad.</p>
                  <div className="mt-6 px-6 py-2 bg-gray-100 rounded-full text-sm text-gray-600 group-hover:bg-[#007A53] group-hover:text-white transition-colors">
                    Interfaz simplificada
                  </div>
                </div>
              </Card>
            </Link>
          </div>

          {/* Info Text */}
          <div className="mt-8 text-center">
            <p className="text-gray-500">Puedes cambiar de modo en cualquier momento desde tu dashboard</p>
          </div>
        </div>
      </main>
    </div>
  )
}
