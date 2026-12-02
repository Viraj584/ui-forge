import { useMemo, useState } from 'react'
import { Search, Filter } from 'lucide-react'
import type { ResourceCategory } from '../data/resources'
import { RESOURCES } from '../data/resources'
import { ResourceCard } from './ResourceCard'

const CATEGORIES: ResourceCategory[] = [
  'component-libraries',
  'icons',
  'fonts',
  'css-styling',
  'animation',
  'ai-tools',
  'design-tools',
  'color-palettes',
]

const categoryLabel: Record<ResourceCategory, string> = {
  'component-libraries': 'Component Libraries',
  icons: 'Icons',
  fonts: 'Fonts',
  'css-styling': 'CSS & Styling',
  animation: 'Animation',
  'ai-tools': 'AI Tools',
  'design-tools': 'Design Tools',
  'color-palettes': 'Color & Palettes',
}

export function Catalog() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<ResourceCategory | 'all'>('all')
  const [cost, setCost] = useState<'free' | 'freemium' | 'all'>('all')

  const filtered = useMemo(() => {
    return RESOURCES.filter((r) => {
      const q = query.toLowerCase()
      const matchQuery =
        r.name.toLowerCase().includes(q) ||
        r.tagline.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.tags.some((t) => t.toLowerCase().includes(q))
      const matchCat = category === 'all' || r.category === category
      const matchCost = cost === 'all' || r.cost === cost
      return matchQuery && matchCat && matchCost
    })
  }, [query, category, cost])

  return (
    <section id="catalog" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Catalog</h2>
        <p className="mt-2 text-slate-600 max-w-2xl mx-auto">
          Free and open-source resources to build modern user interfaces. Filter by category, cost, or search by name.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-12">
        <div className="lg:col-span-1 space-y-4">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <Filter className="h-4 w-4 text-slate-500" aria-hidden />
            <span className="text-sm font-medium text-slate-700">Filters</span>
          </label>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm cursor-pointer group">
              <input type="checkbox" checked={cost === 'all'} onChange={() => setCost('all')} className="rounded border-slate-300 text-copper-600 focus:ring-copper-500" />
              <span className={cost === 'all' ? 'font-medium text-copper-700' : 'text-slate-600'}>All costs</span>
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer group">
              <input type="checkbox" checked={cost === 'free'} onChange={() => setCost('free')} className="rounded border-slate-300 text-copper-600 focus:ring-copper-500" />
              <span className={cost === 'free' ? 'font-medium text-emerald-700' : 'text-slate-600'}>Free</span>
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer group">
              <input type="checkbox" checked={cost === 'freemium'} onChange={() => setCost('freemium')} className="rounded border-slate-300 text-copper-600 focus:ring-copper-500" />
              <span className={cost === 'freemium' ? 'font-medium text-amber-700' : 'text-slate-600'}>Freemium</span>
            </label>
          </div>
          <div className="mt-4 border-t pt-2 space-y-2">
            {CATEGORIES.map((cat) => (
              <label key={cat} className="flex items-center gap-2 text-sm cursor-pointer group block">
                <input type="checkbox" checked={category === cat} onChange={() => setCategory(cat === category ? 'all' : cat)} className="rounded border-slate-300 text-copper-600 focus:ring-copper-500" />
                <span className={category === cat ? 'font-medium text-copper-700' : 'text-slate-600'}>{categoryLabel[cat]}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="lg:col-span-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden />
            <input
              type="text"
              placeholder="Search resources…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-copper-200 focus:border-copper-400 outline-none"
            />
          </div>
          <p className="mt-2 text-xs text-slate-500">
            {filtered.length} of {RESOURCES.length} resources
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-20 rounded-2xl border border-dashed border-slate-200 bg-slate-50">
            <p className="text-slate-500">No resources match your filters.</p>
          </div>
        )}
      </div>
    </section>
  )
}
