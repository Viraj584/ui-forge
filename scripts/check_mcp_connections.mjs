#!/usr/bin/env node
/**
 * Preflight check for UI Forge skill:
 * Inspects Antigravity global & workspace MCP configs for Figma and Google Stitch connections.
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

for (const p of mcpPaths) {
  const data = readJsonSafe(p)
  const servers = data?.mcpServers && typeof data.mcpServers === 'object' ? data.mcpServers : {}
  for (const key of Object.keys(servers)) {
    foundServers.add(key)
    const lower = key.toLowerCase()
    if (lower.includes('figma')) figmaConfigured = true
    if (lower.includes('stitch')) stitchConfigured = true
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
}

console.log(JSON.stringify(report, null, 2))
