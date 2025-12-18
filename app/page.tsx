import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#003d5c] mb-4">Banesco Online - Prototipo LÍA</h1>
          <p className="text-lg text-gray-600">Sistema Adaptativo de Inteligencia Artificial</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Link href="/login" className="block">
            <div className="border-2 border-[#007A53] rounded-lg p-6 hover:bg-gray-50 transition-colors">
              <div className="text-5xl mb-4">🔐</div>
              <h2 className="text-xl font-bold text-[#003d5c] mb-2">Pantalla 1</h2>
              <p className="text-gray-600">Login Dual - Punto de Entrada</p>
            </div>
          </Link>

          <Link href="/onboarding" className="block">
            <div className="border-2 border-[#007A53] rounded-lg p-6 hover:bg-gray-50 transition-colors">
              <div className="text-5xl mb-4">🤖</div>
              <h2 className="text-xl font-bold text-[#003d5c] mb-2">Pantalla 2</h2>
              <p className="text-gray-600">LÍA Onboarding - Clasificador</p>
            </div>
          </Link>

          <Link href="/simple-dashboard" className="block">
            <div className="border-2 border-[#007A53] rounded-lg p-6 hover:bg-gray-50 transition-colors">
              <div className="text-5xl mb-4">👴</div>
              <h2 className="text-xl font-bold text-[#003d5c] mb-2">Pantalla 3</h2>
              <p className="text-gray-600">Dashboard Modo Simple</p>
            </div>
          </Link>

          <Link href="/standard-dashboard" className="block">
            <div className="border-2 border-[#007A53] rounded-lg p-6 hover:bg-gray-50 transition-colors">
              <div className="text-5xl mb-4">💼</div>
              <h2 className="text-xl font-bold text-[#003d5c] mb-2">Pantalla 4</h2>
              <p className="text-gray-600">Dashboard Modo Estándar</p>
            </div>
          </Link>

          <Link href="/management" className="block">
            <div className="border-2 border-[#007A53] rounded-lg p-6 hover:bg-gray-50 transition-colors">
              <div className="text-5xl mb-4">📊</div>
              <h2 className="text-xl font-bold text-[#003d5c] mb-2">Pantalla 5</h2>
              <p className="text-gray-600">Panel de Gerencia</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
