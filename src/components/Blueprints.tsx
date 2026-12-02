import { useState } from 'react'
import { Check, Copy, ExternalLink, Layers, Sparkles, Terminal } from 'lucide-react'
import { BLUEPRINTS } from '../data/blueprints'

export function Blueprints() {
  const [activeId, setActiveId] = useState(BLUEPRINTS[0].id)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const active = BLUEPRINTS.find((b) => b.id === activeId) ?? BLUEPRINTS[0]

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(null), 1800)
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <section
      id="blueprints"
      className="border-t border-slate-200 bg-white py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-copper-200 bg-copper-50 px-3 py-1 text-xs font-semibold text-copper-700 mb-4">
              <Sparkles className="h-3.5 w-3.5" />
              3D UI Website Blueprints
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Production 3D WebGL Blueprints
            </h2>
            <p className="mt-3 text-base text-slate-600 max-w-2xl">
              Step-by-step architectural blueprints modeled after our live{' '}
              <span className="font-semibold text-slate-800">Vagabond 3D Demo</span> and{' '}
              <span className="font-semibold text-slate-800">Lusion.co</span> — ready to
              scaffold, copy into an AI prompt, or adapt with UI Forge resources.
            </p>
          </div>

          {/* Blueprint Switcher Pills */}
          <div className="flex flex-wrap gap-2">
            {BLUEPRINTS.map((bp) => {
              const selected = bp.id === active.id
              return (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => setActiveId(bp.id)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold border transition ${
                    selected
                      ? 'border-copper-600 bg-copper-600 text-white shadow-sm'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-copper-300 hover:bg-copper-50/60'
                  }`}
                >
                  {bp.id === 'vagabond-3d-ui' ? '01 · Vagabond 3D UI' : '02 · Lusion Pattern'}
                </button>
              )
            })}
          </div>
        </div>

        {/* Active Blueprint Card */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 overflow-hidden shadow-sm">
          {/* Top Overview Bar */}
          <div className="p-6 sm:p-8 bg-slate-950 text-slate-100 border-b border-slate-800">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                <span className="inline-block rounded-md border border-copper-400/40 bg-copper-500/15 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-copper-300 uppercase">
                  {active.badge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {active.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {active.subtitle}
                </p>

                {/* Color Palette Swatches */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Palette:
                  </span>
                  {active.palette.map((swatch) => (
                    <div
                      key={swatch.hex}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs text-slate-200"
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-white/20"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span>{swatch.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap lg:flex-col gap-2.5 shrink-0">
                <a
                  href={active.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-copper-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-copper-500 transition"
                >
                  <span>{active.referenceLabel}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => copyText(`spec-${active.id}`, active.promptSpec)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-copper-400 transition"
                >
                  {copiedKey === `spec-${active.id}` ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span>Copied Spec</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Blueprint Spec</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Body: 4 Architecture Layers + Highlights & CLI Install */}
          <div className="p-6 sm:p-8 space-y-8">
            {/* 4-Layer Architecture Grid */}
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">
                <Layers className="h-4 w-4 text-copper-600" />
                <span>4-Layer 3D UI Architecture</span>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {active.layers.map((layer) => (
                  <div
                    key={layer.step}
                    className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="text-base font-bold text-slate-900">
                        <span className="text-copper-600 mr-2 font-mono">{layer.step}</span>
                        {layer.title}
                      </h4>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{layer.summary}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {layer.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Highlights & Quick Install */}
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Signature Techniques Included
                </h4>
                <ul className="space-y-2">
                  {active.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-copper-600 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-900 p-5 text-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-copper-300">
                    <Terminal className="h-3.5 w-3.5" />
                    Quick Stack Install
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(`cmd-${active.id}`, active.installCmd)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-copper-400 transition"
                  >
                    {copiedKey === `cmd-${active.id}` ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="overflow-x-auto rounded-lg bg-slate-950 p-3.5 text-xs font-mono text-slate-200 border border-slate-800">
                  <code>{active.installCmd}</code>
                </pre>
                <p className="text-xs text-slate-400">
                  Inspiration: <span className="text-slate-200">{active.inspiration}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
