# The Visual Prompt Guide — SHA-256 Integrity Generator & Verifier
# Usage:
#   Generate manifest: pwsh -NoProfile -File verify-checksums.ps1 -Generate
#   Verify files:      pwsh -NoProfile -File verify-checksums.ps1
param(
  [switch]$Generate
)

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$manifestPath = Join-Path $root "SHA256SUMS.txt"

$includeExts = @(".html", ".css", ".js", ".jpg", ".jpeg", ".png", ".webp", ".svg", ".json", ".woff2")

function Get-TrackedFiles {
  Get-ChildItem -Path $root -Recurse -File |
    Where-Object {
      $rel = $_.FullName.Substring($root.Length + 1).Replace('\', '/')
      ($includeExts -contains $_.Extension.ToLowerInvariant()) -and
      ($rel -notmatch '(^|/)\.')
    } |
    Sort-Object { $_.FullName.Substring($root.Length + 1).Replace('\', '/') }
}

if ($Generate) {
  $lines = foreach ($f in Get-TrackedFiles) {
    $rel = $f.FullName.Substring($root.Length + 1).Replace('\', '/')
    $hash = (Get-FileHash -Path $f.FullName -Algorithm SHA256).Hash.ToLowerInvariant()
    "$hash  $rel"
  }
  $utf8 = New-Object System.Text.UTF8Encoding($false)
  [System.IO.File]::WriteAllText($manifestPath, ($lines -join "`n") + "`n", $utf8)
  Write-Host "Generated SHA256SUMS.txt covering $($lines.Count) files." -ForegroundColor Green
  exit 0
}

if (-not (Test-Path $manifestPath)) {
  Write-Error "SHA256SUMS.txt not found. Run with -Generate first."
  exit 1
}

$entries = Get-Content -Path $manifestPath | Where-Object { $_ -match '^[0-9a-fA-F]{64}\s{2}.+$' }
$failed = 0
$verified = 0

foreach ($line in $entries) {
  $expected = $line.Substring(0, 64).ToLowerInvariant()
  $rel = $line.Substring(66).Trim()
  $full = Join-Path $root ($rel -replace '/', [System.IO.Path]::DirectorySeparatorChar)
  if (-not (Test-Path $full -PathType Leaf)) {
    Write-Host "[MISSING]  $rel" -ForegroundColor Red
    $failed++
    continue
  }
  $actual = (Get-FileHash -Path $full -Algorithm SHA256).Hash.ToLowerInvariant()
  if ($actual -ne $expected) {
    Write-Host "[MISMATCH] $rel" -ForegroundColor Red
    $failed++
  } else {
    $verified++
  }
}

if ($failed -gt 0) {
  Write-Host "INTEGRITY CHECK FAILED: $failed file(s) missing or modified ($verified verified)." -ForegroundColor Red
  exit 1
}

Write-Host "INTEGRITY VERIFIED: All $verified files match SHA256SUMS.txt cleanly." -ForegroundColor Green
exit 0
