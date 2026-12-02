export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-slate-50/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a
            href="/"
            className="flex items-center gap-2 text-slate-900 hover:text-copper-600 transition-colors"
          >
            <svg className="h-8 w-8 text-copper-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
            <span className="font-bold text-[1.1rem] tracking-tight">UI Forge</span>
          </a>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
            <a href="#catalog" className="hover:text-copper-600 transition-colors">Catalog</a>
            <a href="#builder" className="hover:text-copper-600 transition-colors">Starter Kit</a>
            <a href="#blueprints" className="hover:text-copper-600 transition-colors">3D Blueprints</a>
          </nav>
        </div>
      </div>
    </header>
  )
}
