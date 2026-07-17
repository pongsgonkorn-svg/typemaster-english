@echo off
chcp 65001 > nul
cd /d "%~dp0"

title TypeMaster English

echo.
echo  ====================================
echo    TypeMaster English
echo  ====================================
echo.
echo  กำลังเปิดเกม...
echo  http://localhost:8000
echo.
echo  ปิด window นี้เพื่อหยุด Server
echo  ====================================
echo.

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$root = '%~dp0'.TrimEnd('\'); $port = 8000; $url = 'http://localhost:' + $port; $listener = New-Object System.Net.HttpListener; $listener.Prefixes.Add($url + '/'); try { $listener.Start() } catch { Write-Host 'Port busy, trying 8001...'; $port = 8001; $url = 'http://localhost:' + $port; $listener = New-Object System.Net.HttpListener; $listener.Prefixes.Add($url + '/'); $listener.Start() }; Start-Process $url; Write-Host (' Server OK: ' + $url) -ForegroundColor Green; while ($true) { $ctx = $listener.GetContext(); $req = $ctx.Request; $res = $ctx.Response; $p = $req.Url.LocalPath.TrimStart('/'); if ($p -eq '') { $p = 'index.html' }; $f = Join-Path $root $p; if (Test-Path $f -PathType Leaf) { $b = [IO.File]::ReadAllBytes($f); $ext = [IO.Path]::GetExtension($f).ToLower(); $m = if ($ext -eq '.html') { 'text/html; charset=utf-8' } elseif ($ext -eq '.css') { 'text/css' } elseif ($ext -eq '.js') { 'application/javascript' } elseif ($ext -match '\.(jpg|jpeg)') { 'image/jpeg' } elseif ($ext -eq '.png') { 'image/png' } else { 'text/plain' }; $res.ContentType = $m; $res.ContentLength64 = $b.Length; $res.OutputStream.Write($b, 0, $b.Length) } else { $res.StatusCode = 404; $b = [Text.Encoding]::UTF8.GetBytes('404'); $res.OutputStream.Write($b,0,$b.Length) }; $res.OutputStream.Close() }"
