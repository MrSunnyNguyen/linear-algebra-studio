$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$out = Join-Path $PSScriptRoot 'out'
New-Item -ItemType Directory -Force $out | Out-Null
$files = @(Get-ChildItem -Path src,test -Recurse -Filter *.java | Where-Object { $_.Name -ne 'LibraryTest.java' } | ForEach-Object { $_.FullName })
& javac --release 17 -encoding UTF-8 -Xlint:all -d $out $files
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
& java -cp $out verification.AllChecks
exit $LASTEXITCODE
