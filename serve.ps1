# Hardened zero-dependency local server + PDF save & photo discovery API for The Visual Prompt Guide
param(
  [int]$Port = 4173,
  [string]$Root = $PSScriptRoot
)

$ErrorActionPreference = "Stop"
$rootFull = [System.IO.Path]::GetFullPath($Root).TrimEnd('\', '/')
$rootPrefix = $rootFull + [System.IO.Path]::DirectorySeparatorChar
$maxPdfBytes = 50MB
$startedAt = [DateTime]::UtcNow

$mime = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".png"  = "image/png"
  ".webp" = "image/webp"
  ".svg"  = "image/svg+xml"
  ".pdf"  = "application/pdf"
  ".json" = "application/json; charset=utf-8"
  ".woff2" = "font/woff2"
  ".ico"  = "image/x-icon"
}

function Add-SecurityHeaders($res) {
  $res.Headers["X-Content-Type-Options"] = "nosniff"
  $res.Headers["X-Frame-Options"] = "DENY"
  $res.Headers["Referrer-Policy"] = "no-referrer"
  $res.Headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()"
  $res.Headers["Content-Security-Policy"] = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"
}

function Send-Json($res, [int]$status, [string]$json) {
  Add-SecurityHeaders $res
  $buf = [System.Text.Encoding]::UTF8.GetBytes($json)
  $res.StatusCode = $status
  $res.ContentType = "application/json; charset=utf-8"
  $res.Headers["Cache-Control"] = "no-cache"
  $res.ContentLength64 = $buf.Length
  $res.OutputStream.Write($buf, 0, $buf.Length)
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://127.0.0.1:$Port/")
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Output "Serving $rootFull at http://localhost:$Port/"

try {
  while ($listener.IsListening) {
    $ctx = $null
    try {
      $ctx = $listener.GetContext()
      $req = $ctx.Request
      $res = $ctx.Response
      $method = $req.HttpMethod.ToUpperInvariant()
      $absPath = [Uri]::UnescapeDataString($req.Url.AbsolutePath)

      # 1. Health endpoint for backend verification
      if ($method -eq "GET" -and $absPath -eq "/api/health") {
        $uptimeSec = [int]([DateTime]::UtcNow - $startedAt).TotalSeconds
        $imgCount = @(Get-ChildItem (Join-Path $rootFull "images") -File -ErrorAction SilentlyContinue).Count
        Send-Json $res 200 "{`"ok`":true,`"uptimeSeconds`":$uptimeSec,`"images`":$imgCount}"
        continue
      }

      # 2. Custom drop-in photo manifest (eliminates 404 image probing!)
      if ($method -eq "GET" -and $absPath -eq "/api/custom-photos") {
        $imgDir = Join-Path $rootFull "images"
        $files = @()
        if (Test-Path $imgDir) {
          $files = @(Get-ChildItem $imgDir -File | Where-Object { $_.Extension -match '^\.(jpg|jpeg|png|webp)$' } | Select-Object -ExpandProperty Name)
        }
        $payload = (@{ files = $files } | ConvertTo-Json -Compress)
        Send-Json $res 200 $payload
        continue
      }

      # 3. Save dynamically generated PDF to disk (same-origin CSRF guard + validated %PDF- header + 50MB cap)
      if ($method -eq "POST" -and $absPath -eq "/save-pdf") {
        $origin = $req.Headers["Origin"]
        $secFetchSite = $req.Headers["Sec-Fetch-Site"]
        $localToken = $req.Headers["X-VPG-Local"]
        $allowedOrigins = @("http://localhost:$Port", "http://127.0.0.1:$Port")
        $originOk = ($origin -and ($allowedOrigins -contains $origin.TrimEnd('/')))
        $fetchOk = ($secFetchSite -eq "same-origin")
        $tokenOk = ($localToken -eq "1")
        if (-not ($originOk -and $fetchOk -and $tokenOk)) {
          Send-Json $res 403 "{`"ok`":false,`"error`":`"Cross-origin PDF writes are blocked`"}"
          continue
        }

        if ($req.ContentLength64 -gt $maxPdfBytes) {
          Send-Json $res 413 "{`"ok`":false,`"error`":`"PDF exceeds 50MB limit`"}"
          continue
        }

        $rawName = $req.QueryString["name"]
        if ([string]::IsNullOrWhiteSpace($rawName)) { $rawName = "The-Prompt-Guide-Visuals.pdf" }
        $safeName = [System.IO.Path]::GetFileName($rawName).Trim()
        if ($safeName -notmatch '^(The-Prompt-Guide-Visuals|The-Visual-Prompt-Guide)(-[a-zA-Z0-9]{1,20})?\.pdf$') {
          Send-Json $res 400 "{`"ok`":false,`"error`":`"Invalid PDF filename`"}"
          continue
        }

        $ms = New-Object System.IO.MemoryStream
        $tooLarge = $false
        try {
          $buffer = New-Object byte[] 65536
          $total = 0L
          while (($read = $req.InputStream.Read($buffer, 0, $buffer.Length)) -gt 0) {
            $total += $read
            if ($total -gt $maxPdfBytes) {
              Send-Json $res 413 "{`"ok`":false,`"error`":`"PDF exceeds 50MB limit`"}"
              $tooLarge = $true
              break
            }
            $ms.Write($buffer, 0, $read)
          }
          if ($tooLarge) { continue }
          $bytes = $ms.ToArray()
        } finally {
          $ms.Dispose()
        }

        # Validate PDF magic header ("%PDF-")
        if ($bytes.Length -lt 5 -or [System.Text.Encoding]::ASCII.GetString($bytes, 0, 5) -ne "%PDF-") {
          Send-Json $res 400 "{`"ok`":false,`"error`":`"Invalid PDF payload`"}"
          continue
        }

        $outPath = [System.IO.Path]::GetFullPath((Join-Path $rootFull $safeName))
        if (-not $outPath.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
          Send-Json $res 403 "{`"ok`":false,`"error`":`"Forbidden path`"}"
          continue
        }

        [System.IO.File]::WriteAllBytes($outPath, $bytes)
        Send-Json $res 200 "{`"ok`":true,`"filename`":`"$safeName`",`"bytes`":$($bytes.Length),`"url`":`"/$safeName`"}"
        continue
      }

      # 4. Static file serving (GET & HEAD only, strict directory boundary check)
      if ($method -ne "GET" -and $method -ne "HEAD") {
        Send-Json $res 405 "{`"ok`":false,`"error`":`"Method not allowed`"}"
        continue
      }

      $reqPath = $absPath.TrimStart("/")
      if ([string]::IsNullOrWhiteSpace($reqPath)) { $reqPath = "index.html" }
      # Block Windows NTFS Alternate Data Streams (e.g. serve.ps1::$DATA), drive letters, wildcards, and dotfiles
      $hasUnsafeChars = ($reqPath.Contains(":") -or $reqPath.Contains("*") -or $reqPath.Contains("?"))
      $hasDotSegment = ($reqPath -match '(^|[\\/])\.')
      $full = if (-not $hasUnsafeChars) { [System.IO.Path]::GetFullPath((Join-Path $rootFull $reqPath)) } else { "" }
      $ext = if ($full) { [System.IO.Path]::GetExtension($full).ToLowerInvariant() } else { "" }
      $allowedExt = ($ext -and $mime.ContainsKey($ext))

      Add-SecurityHeaders $res
      if (-not $hasUnsafeChars -and -not $hasDotSegment -and $allowedExt -and $full.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase) -and (Test-Path -LiteralPath $full -PathType Leaf)) {
        $res.StatusCode = 200
        $res.ContentType = $mime[$ext]
        $res.Headers["Cache-Control"] = "no-cache"
        $bytes = [System.IO.File]::ReadAllBytes($full)
        $res.ContentLength64 = $bytes.Length
        if ($method -eq "GET") {
          $res.OutputStream.Write($bytes, 0, $bytes.Length)
        }
      } else {
        $res.StatusCode = 404
        $res.ContentType = "text/plain; charset=utf-8"
        if ($method -eq "GET") {
          $nf = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
          $res.ContentLength64 = $nf.Length
          $res.OutputStream.Write($nf, 0, $nf.Length)
        }
      }
    } catch {
      # Isolate per-request socket/client errors so the server stays up cleanly
      try {
        if ($ctx -and $ctx.Response -and $ctx.Response.OutputStream.CanWrite) {
          $ctx.Response.StatusCode = 500
        }
      } catch {}
    } finally {
      try {
        if ($ctx -and $ctx.Response) { $ctx.Response.OutputStream.Close() }
      } catch {}
    }
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
