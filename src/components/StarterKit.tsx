import { useState } from 'react'
import { Copy, Download, Code2 } from 'lucide-react'

type Stack = 'react-tailwind' | 'react-tailwind-shadcn' | 'next-tailwind' | 'html-tailwind'

const STACKS: { id: Stack; label: string; desc: string }[] = [
  { id: 'react-tailwind', label: 'React + Tailwind', desc: 'Lightweight client app with Vite.' },
  { id: 'react-tailwind-shadcn', label: 'React + Tailwind + shadcn/ui', desc: 'Copy-paste shadcn components.' },
  { id: 'next-tailwind', label: 'Next.js + Tailwind', desc: 'App Router, SSR-ready.' },
  { id: 'html-tailwind', label: 'HTML + Tailwind', desc: 'Vanilla HTML, no build step.' },
]

function stackFiles(stack: Stack) {
  const base = {
    'index.html': `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><title>App</title></head>
<body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body>
</html>`,
    'package.json': JSON.stringify(
      { name: 'my-app', private: true, version: '0.1.0', type: 'module', scripts: { dev: 'vite', build: 'vite build' }, dependencies: {} },
      null,
      2,
    ),
    'vite.config.ts': `import { defineConfig } from 'vite'\nimport react from '@vitejs/plugin-react'\nimport tailwindcss from '@tailwindcss/vite'\nexport default defineConfig({ plugins: [react(), tailwindcss()] })\n`,
    'src/index.css': `@import "tailwindcss";\n@layer base { body { @apply bg-white text-slate-900 antialiased; } }\n`,
    'src/main.tsx': `import React from 'react'\nimport ReactDOM from 'react-dom/client'\nimport App from './App'\nimport './index.css'\nReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)\n`,
    'src/App.tsx': `export default function App() {\n  return <div className="min-h-screen p-8 max-w-md mx-auto space-y-4">\n    <h1 className="text-2xl font-bold text-slate-900">Hello, UI Forge</h1>\n    <button className="inline-flex items-center gap-2 rounded-xl border border-copper-300 bg-copper-50 px-4 py-2 text-copper-700 font-medium hover:bg-copper-100 transition">\n      Get started\n      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>\n    </button>\n  </div>\n}\n`,
  }
  if (stack === 'html-tailwind') {
    return {
      'index.html': `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>App</title><script src="https://cdn.tailwindcss.com"></script></head>
<body class="bg-white text-slate-900 p-8 max-w-md mx-auto space-y-4">
<h1 class="text-2xl font-bold text-slate-900">Hello, UI Forge</h1>
<button class="inline-flex items-center gap-2 rounded-xl border border-copper-300 bg-copper-50 px-4 py-2 text-copper-700 font-medium hover:bg-copper-100 transition">Get started</button>
</body></html>`,
      'README.md': '# My App\n\nSingle-file HTML + Tailwind via CDN. Open `index.html` in a browser.\n',
    }
  }
  if (stack === 'react-tailwind-shadcn') {
    return {
      ...base,
      'src/components/ui/button.tsx': `import * as React from "react"\nimport { Slot } from "@radix-ui/react-slot"\nimport { cva, type VariantProps } from "class-variance-authority"\nimport { cn } from "@/lib/utils"\n\nconst buttonVariants = cva(\n  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",\n  {\n    variants: {\n      variant: { default: "bg-primary text-primary-foreground", destructive: "bg-destructive text-destructive-foreground" },\n      size: { default: "h-10 px-4 py-2", sm: "h-9 rounded-md px-3", lg: "h-11 rounded-md px-8" },\n    },\n    defaultVariants: { variant: "default", size: "default" },\n  }\n)\n\ninterface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}\n\nexport const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, ...props }, ref) => (\n  <button className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />\n))\nButton.displayName = "Button"\n`,
      'src/components/ui/card.tsx': `import * as React from "react"\nimport { cn } from "@/lib/utils"\n\nexport function Card({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {\n  return <div className={cn("rounded-xl border border-slate-200 bg-white p-6 shadow-sm", className)} {...props}>{children}</div>\n}\n`,
      'src/lib/utils.ts': `import { type ClassValue, clsx } from "clsx"\nimport { twMerge } from "tailwind-merge"\n\nexport function cn(...inputs: ClassValue[]) {\n  return twMerge(clsx(inputs))\n}\n`,
    }
  }
  return base
}

export function StarterKit() {
  const [stack, setStack] = useState<Stack>('react-tailwind')
  const [open, setOpen] = useState(false)
  const files = stackFiles(stack)

  const zip = async () => {
    const JSZip = (await import('jszip')).default
    const zip = new JSZip()
    Object.entries(files).forEach(([name, content]) => zip.file(name, content))
    const blob = await zip.generateAsync({ type: 'blob' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `ui-forge-${stack}.zip`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section id="builder" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <div className="lg:w-1/3 space-y-6 shrink-0">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Starter Kit</h2>
            <p className="mt-2 text-slate-600">
              Generate a ready-to-run project scaffold with your preferred stack. All resources are free or freemium.
            </p>
          </div>
          <div className="space-y-3">
            {STACKS.map((s) => (
              <label key={s.id} className="cursor-pointer block">
                <input
                  type="radio"
                  name="stack"
                  checked={stack === s.id}
                  onChange={() => setStack(s.id)}
                  className="rounded border-slate-300 text-copper-600 focus:ring-copper-500"
                />
                <div className="ml-3">
                  <div className="flex items-center gap-2">
                    <span className={`font-medium ${stack === s.id ? 'text-copper-700' : 'text-slate-900'}`}>{s.label}</span>
                    <span className="text-xs rounded-full border border-slate-200 px-1.5 py-0.5 text-slate-500">{stack === s.id ? 'selected' : ''}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{s.desc}</p>
                </div>
              </label>
            ))}
          </div>
          <button
            onClick={zip}
            className="flex w-full items-center gap-2 rounded-xl border border-copper-300 bg-copper-50 px-4 py-3 text-sm font-semibold text-copper-700 shadow-sm hover:bg-copper-100 transition"
            aria-label="Download starter kit"
          >
            <Download className="h-4 w-4" /> Download ZIP
          </button>
        </div>
        <div className="lg:w-2/3 flex-1 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4 min-h-[320px]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code2 className="h-5 w-5 text-slate-500" aria-hidden />
              <span className="font-semibold text-slate-800">Project files ({Object.keys(files).length})</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(JSON.stringify(files, null, 2))
                  setOpen(true)
                }}
                className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 transition"
                aria-label="Copy file tree as JSON"
              >
                <Copy className="h-4 w-4" /> Copy
              </button>
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm overflow-auto max-h-[420px]">
            {Object.entries(files).map(([name, content]) => (
              <div key={name} className="mb-2 last:mb-0">
                <span className="text-copper-600">{name}</span>
                <div className="ml-2 text-slate-600 whitespace-pre-wrap break-all">{content}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative bg-white rounded-2xl border border-slate-200 p-6 shadow-xl max-w-md w-full">
            <h3 className="font-bold text-slate-900 mb-2">Copied!</h3>
            <p className="text-sm text-slate-600 mb-4">The starter kit file tree is on your clipboard.</p>
            <button onClick={() => setOpen(false)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 transition">Close</button>
          </div>
        </div>
      )}
    </section>
  )
}
