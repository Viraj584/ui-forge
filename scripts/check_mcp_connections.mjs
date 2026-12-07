#!/usr/bin/env node
/**
 * Preflight check for UI Forge skill:
 * Inspects Antigravity global & workspace MCP configs for Figma, Google Stitch,
 * and extended ecosystem design MCP servers.
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const home = os.homedir()
const cwd = process.cwd()

const mcpPaths = [
  path.join(home, '.gemini', 'config', 'mcp_config.json'),
  path.join(cwd, '.agents', 'mcp_config.json'),
  path.join(cwd, '.agent', 'mcp_config.json'),
]

const figmaPluginDir = path.join(home, '.gemini', 'config', 'plugins', 'figma')

const ecosystemDefinitions = {
  magic: {
    patterns: ['magic', '21st'],
    role: 'Component & registry generation (21st.dev React/Tailwind blocks)',
    docsUrl: 'https://github.com/21st-dev/magic-mcp',
  },
  uiLayouts: {
    patterns: ['ui-layouts', 'uilayouts'],
    role: 'Component & layout section generation (UI Layouts)',
    docsUrl: 'https://www.ui-layouts.com/mcp',
  },
  lazyweb: {
    patterns: ['lazyweb'],
    role: 'Design research & live curated website pattern indexing',
    docsUrl: 'https://www.lazyweb.com/',
  },
  mobbin: {
    patterns: ['mobbin'],
    role: 'Real-world mobile and web app screen flow research',
    docsUrl: 'https://github.com/mobbin/skills',
  },
  aiCanvas: {
    patterns: ['aicanvas', 'ai-canvas'],
    role: 'Open-source (MIT) animated React component & design-system registry via shadcn CLI',
    docsUrl: 'https://aicanvas.me/mcp',
  },
  uiVerify: {
    patterns: ['uiverify', 'ui-verify'],
    role: 'Automated before/after visual screenshot diffs (Playwright/Storybook/Vitest)',
    docsUrl: 'https://uiverify.ai/',
  },
  daisyui: {
    patterns: ['daisyui', 'daisy-ui'],
    role: 'Semantic Tailwind component classes and theme tokens',
    docsUrl: 'https://daisyui.com/',
  },
  curio: {
    patterns: ['curio'],
    role: 'Portable DESIGN.md design system specification bridge',
    docsUrl: 'https://designbycurio.com/',
  },
}

function readJsonSafe(filePath) {
  try {
    if (!fs.existsSync(filePath)) return null
    const raw = fs.readFileSync(filePath, 'utf8').trim()
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

let figmaConfigured = fs.existsSync(figmaPluginDir)
let stitchConfigured = false
const foundServers = new Set()

const ecosystemMcps = Object.fromEntries(
  Object.entries(ecosystemDefinitions).map(([id, def]) => [
    id,
    {
      detected: false,
      role: def.role,
      docsUrl: def.docsUrl,
    },
  ]),
)

for (const p of mcpPaths) {
  const data = readJsonSafe(p)
  const servers =
    data?.mcpServers && typeof data.mcpServers === 'object' && !Array.isArray(data.mcpServers)
      ? data.mcpServers
      : {}
  for (const [key, cfg] of Object.entries(servers)) {
    if (cfg && typeof cfg === 'object' && cfg.disabled === true) continue
    foundServers.add(key)
    const parts = [key]
    if (cfg && typeof cfg === 'object') {
      if (typeof cfg.command === 'string') parts.push(cfg.command)
      if (Array.isArray(cfg.args)) parts.push(...cfg.args.filter((a) => typeof a === 'string'))
      if (typeof cfg.url === 'string') parts.push(cfg.url)
      if (typeof cfg.serverUrl === 'string') parts.push(cfg.serverUrl)
    }
    const normalized = parts.join(' ').toLowerCase().replace(/_/g, '-')
    if (normalized.includes('figma')) figmaConfigured = true
    if (normalized.includes('stitch')) stitchConfigured = true
    for (const [id, def] of Object.entries(ecosystemDefinitions)) {
      if (def.patterns.some((pattern) => normalized.includes(pattern))) {
        ecosystemMcps[id].detected = true
      }
    }
  }
}

const report = {
  figma: {
    detected: figmaConfigured,
    source: fs.existsSync(figmaPluginDir)
      ? 'Antigravity Figma plugin (~/.gemini/config/plugins/figma)'
      : figmaConfigured
        ? 'mcp_config.json'
        : 'not detected',
    note: 'Run list_plugin_accounts to confirm active Figma sign-in.',
  },
  stitch: {
    detected: stitchConfigured,
    source: stitchConfigured ? 'mcp_config.json' : 'not detected',
    setupHint: stitchConfigured
      ? 'Google Stitch MCP server entry detected.'
      : 'Add "stitch" using npx @_davideast/stitch-mcp proxy with STITCH_API_KEY in ~/.gemini/config/mcp_config.json.',
  },
  detectedMcpServers: Array.from(foundServers),
  ecosystemMcps,
}

console.log(JSON.stringify(report, null, 2))
