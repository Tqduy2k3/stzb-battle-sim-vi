$ErrorActionPreference = 'Stop'
$project = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$out = Join-Path $project 'dist'
$staging = Join-Path $out ('windows-build-' + [Guid]::NewGuid().ToString('N'))
$web = Join-Path $staging 'web'
$zip = Join-Path $staging 'web.zip'
$exe = Join-Path $out 'Mo-phong-ban-Viet.exe'
$framework = Join-Path $env:WINDIR 'Microsoft.NET/Framework64/v4.0.30319'
$compiler = Join-Path $framework 'csc.exe'
if (!(Test-Path -LiteralPath $compiler)) { throw 'Windows .NET Framework C# compiler not found.' }

Push-Location $project
try {
    npm run web:build -- --mode portable --outDir $web
    if ($LASTEXITCODE -ne 0) { throw 'Vite build failed.' }

    Copy-Item -LiteralPath (Join-Path $project 'NOTICE.md'), (Join-Path $project 'LICENSE') -Destination $web
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    [IO.Compression.ZipFile]::CreateFromDirectory($web, $zip, [IO.Compression.CompressionLevel]::Optimal, $false)

    & $compiler /nologo /target:winexe /optimize+ /codepage:65001 /reference:System.dll `
        /reference:System.Windows.Forms.dll /reference:System.Drawing.dll `
        "/reference:$(Join-Path $framework 'System.IO.Compression.dll')" `
        "/resource:$zip,web.zip" "/out:$exe" (Join-Path $PSScriptRoot 'windows-launcher.cs')
    if ($LASTEXITCODE -ne 0) { throw 'Could not compile the Windows launcher.' }
    Get-Item -LiteralPath $exe | Select-Object FullName, Length
} finally {
    Pop-Location
}
