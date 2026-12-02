import { Header } from './components/Header'
import { Catalog } from './components/Catalog'
import { StarterKit } from './components/StarterKit'
import { Blueprints } from './components/Blueprints'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main>
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-copper-200 bg-copper-50 px-3 py-1 text-xs font-semibold text-copper-700 mb-6">
            Free · Open Source · No account required
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Build UIs faster
          </h1>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            A catalog of free and open-source UI resources — component libraries, icons,
            fonts, styling, animation, AI tools, design tools, and color palettes — plus a
            client-side starter-kit generator and 3D UI blueprints so you can ship today.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#catalog"
              className="rounded-xl border border-copper-300 bg-copper-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-copper-700 transition"
            >
              Browse catalog
            </a>
            <a
              href="#builder"
              className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition"
            >
              Starter kit
            </a>
            <a
              href="#blueprints"
              className="rounded-xl border border-slate-900 bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition"
            >
              3D UI Blueprints
            </a>
          </div>
        </section>
        <Catalog />
        <StarterKit />
        <Blueprints />
      </main>
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <p className="text-xs text-slate-400 text-center">
            UI Forge — educational catalog. All links point to the official project home or GitHub repository.
            Costs reflect the free tier; some services offer paid upgrades.
          </p>
        </div>
      </footer>
    </div>
  )
}
