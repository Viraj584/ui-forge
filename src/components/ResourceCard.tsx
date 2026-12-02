import { ExternalLink } from 'lucide-react'
import type { Resource } from '../data/resources'

const costColor: Record<string, string> = {
  free: 'text-emerald-700 bg-emerald-50 border-emerald-100',
  freemium: 'text-amber-700 bg-amber-50 border-amber-100',
  paid: 'text-rose-700 bg-rose-50 border-rose-100',
}

export function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <article className="group relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-copper-200 transition-all">
      <a
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0 z-10"
        aria-label={`Open ${resource.name}`}
      />
      <div className="flex flex-wrap gap-2 mb-3">
        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${costColor[resource.cost]}`}>
          {resource.cost}
        </span>
        {resource.source === 'github' && (
          <span className="inline-flex items-center rounded-full border border-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-700 bg-slate-50">
            <svg className="mr-1 h-3 w-3 text-slate-500" viewBox="0 0 16 16" fill="currentColor"><path fillRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.04.47 1.24.72.71 1.21 1.87 2.91 1.19 2.12-.64.41-.36 1.13.82 1.27.7 1.48 1.17 1.84 2.21 1.47.07.09.09.22.08.32C8 15.31 8.49 16 9 16s1-0.69 1-1.5c0-.13-.01-.26-.02-.39-.67-.25-1.36-.56-2.1-.72-.18-.06-.22-.2-.22-.2s.07-.16.28-.47c0-.14.23-.49.64-.69-1.76-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02-.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 2.02-.56c.59-.11 1.23-.17 1.85-.17.62 0 1.26.06 1.85.17a7.4 7.4 0 0 1 2.02.56c1.53-1.04 2.2-.82 2.2-.82 0 .94.01 1.72-.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.55.62.55 1.15 0 .83 0 1.5 0 1.69 0 .21.15.46.55.38C15.71 14.53 18 11.54 18 8c0-4.42-3.58-8-8-8" clipRule="evenodd" /></svg>
            GitHub
          </span>
        )}
      </div>
      <h3 className="text-lg font-bold text-slate-900 group-hover:text-copper-600 transition-colors">{resource.name}</h3>
      <p className="text-slate-600 mb-3 leading-relaxed">{resource.tagline}</p>
      <p className="text-sm text-slate-500 mb-4 line-clamp-2">{resource.description}</p>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {resource.tags.slice(0, 6).map((tag) => (
          <span key={tag} className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
            {tag}
          </span>
        ))}
      </div>
      <footer className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
        <span className="text-xs font-mono text-slate-400">{resource.license}</span>
        <div className="flex items-center gap-2 text-sm font-semibold text-copper-600">
          View resource <ExternalLink className="h-3 w-3" />
        </div>
      </footer>
    </article>
  )
}
