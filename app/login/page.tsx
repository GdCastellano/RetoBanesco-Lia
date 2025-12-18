import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sparkles, User } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="bg-[#007A53] py-4 px-6">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-lg p-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[#007A53] rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
                <span className="font-bold text-[#003d5c] text-xl">Banesco</span>
              </div>
            </div>
            <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-full">
              <Sparkles className="w-4 h-4 text-white" />
              <span className="text-white text-sm font-medium">LÍA</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-16 h-16 bg-[#007A53] rounded-full flex items-center justify-center">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <div className="w-6 h-6 bg-[#007A53] rounded-full"></div>
                </div>
              </div>
            </div>
            <h1 className="text-3xl font-bold text-[#003d5c] mb-2">Banesco Contigo</h1>
            <p className="text-gray-600">Bienvenido a tu banco digital</p>
          </div>

          {/* Login Buttons */}
          <div className="space-y-4">
            <Link href="/onboarding" className="block">
              <Button className="w-full h-16 text-lg font-semibold bg-[#007A53] hover:bg-[#006644] text-white flex items-center justify-center gap-3">
                <User className="w-6 h-6" />
                Acceder como Cliente
              </Button>
            </Link>
          </div>

          {/* Footer Info */}
          <div className="mt-8 text-center text-sm text-gray-500">
            <p>Potenciado por LÍA - Sistema Adaptativo de IA</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 py-4 px-6 text-center text-sm text-gray-600">
        <p>© 2025 Banesco. Todos los derechos reservados.</p>
      </footer>
    </div>
  )
}
