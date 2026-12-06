#!/usr/bin/env bash
# ui-forge inspiration scraper — runs weekly via automation
# Appends newly discovered UI inspiration sites to Part B of the dataset.
# Reviews error/bot pages and skips JS-heavy sites that curl can't render.

DATASET="/home/chivda/ui-builder-app/references/ui-inspiration-dataset.md"
LOG="/tmp/opencode/ui-forge-scrape.log"
STAGING="/tmp/opencode/ui-forge-new-sites.md"
DATE=$(date -I)

echo "=== UI Forge Inspiration Scrape: $DATE ===" >> "$LOG"
: > "$STAGING"

UA="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"

# Return 0 (true) if the title looks like an error / bot / placeholder page
is_bad_title() {
  local t="$1"
  case "$t" in
    *"Bad Gateway"*|*"502"*|*"503"*|*"504"*|*"404"*|*"403"*|*"Security Checkpoint"*|*"Access Denied"*|*"Cloudflare"*|*"Just a moment"*|*"Vercel Security"*|*"GitHub"*)
      return 0 ;;
    *)
      return 1 ;;
  esac
}

# Fetch a URL, parse its <title>, and append a dataset row if it looks like a real site.
try_fetch() {
  local url="$1"
  local label="$2"
  local out
  out=$(curl -s -L --max-time 15 -A "$UA" "$url" 2>/dev/null || true)
  if [ -z "$out" ]; then
    echo "[SKIP] $label ($url) - no content (likely JS-rendered / bot-blocked)" >> "$LOG"
    return 1
  fi
  local title
  title=$(echo "$out" | grep -oiE '<title>[^<]*</title>' | head -1 | sed 's/<[^>]*>//g' | tr -d '\n' | sed 's/^[[:space:]]*//;s/[[:space:]]*$//')
  if [ -z "$title" ]; then
    echo "[EMPTY] $label ($url) - no title parsed" >> "$LOG"
    return 1
  fi
  if is_bad_title "$title"; then
    echo "[FILTER] $label -> '$title' (error/bot page, skipped)" >> "$LOG"
    return 1
  fi
  echo "[OK] $label -> $title" >> "$LOG"
  printf '0 | %s | %s | %s | check-repo | cssdesignawards|dribbble|collectui | award-winning / curated UI site | %s-style landing page, curated web inspiration | %s | false\n' \
    "$label" "$title" "$url" "$label" "$DATE" >> "$STAGING"
  return 0
}

# --- Target galleries ---
try_fetch "https://collectui.com" "Collect UI" || true
try_fetch "https://land-book.com" "Landbook" || true
try_fetch "https://www.cssdesignawards.com" "CSS Design Awards" || true
try_fetch "https://www.siteinspire.com" "SiteInspire" || true
try_fetch "https://dribbble.com/tags/ui" "Dribbble UI" || true

# --- Append valid candidates to dataset ---
if [ -s "$STAGING" ]; then
  echo "" >> "$DATASET"
  echo "--- Auto-discovered candidates ($DATE) ---" >> "$DATASET"
  cat "$STAGING" >> "$DATASET"
  echo "" >> "$DATASET"
  echo "[APPEND] Added $(wc -l < "$STAGING") candidate(s) to dataset" >> "$LOG"
else
  echo "[NONE] No valid candidates extracted" >> "$LOG"
fi

echo "=== Scrape complete: $DATE ===" >> "$LOG"
