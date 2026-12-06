$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$classes = Join-Path $PSScriptRoot 'build/classes'
if (Test-Path $classes) { Remove-Item $classes -Recurse -Force }
New-Item -ItemType Directory -Force $classes | Out-Null
$paths = @('la-core/src/main/java','la-core/src/test/java','la-api/src/main/java/com/las/api/dto','la-api/src/main/java/com/las/api/services','preview/src')
$files = Get-ChildItem -Path $paths -Recurse -Filter *.java | Where-Object { $_.Name -notlike '*Test.java' } | ForEach-Object { $_.FullName }
& javac --release 17 -encoding UTF-8 -Xlint:all -d $classes $files
if ($LASTEXITCODE -ne 0) { throw 'Compilation failed.' }
& java -cp $classes verification.AllChecks
if ($LASTEXITCODE -ne 0) { throw 'Legacy checks failed.' }
& java -cp $classes verification.ReductionChecks
if ($LASTEXITCODE -ne 0) { throw 'Reduction checks failed.' }
New-Item -ItemType Directory -Force (Join-Path $classes 'web') | Out-Null
Copy-Item preview/assets/* (Join-Path $classes 'web') -Force
Copy-Item preview/THIRD_PARTY_NOTICES.txt $classes -Force
& jar --create --file linear-algebra-studio-preview.jar --main-class com.las.preview.PreviewServer -C $classes .
if ($LASTEXITCODE -ne 0) { throw 'Packaging failed.' }
Write-Host 'Run: java -jar linear-algebra-studio-preview.jar'
