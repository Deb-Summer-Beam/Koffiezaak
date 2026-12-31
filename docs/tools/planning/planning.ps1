param(
    # Maandag van projectweek 1 (jjjj-mm-dd)
    [string]$Start = "2026-08-31",
    # Branch waarvan de git-geschiedenis wordt gelezen
    [string]$Branch = "origin/main",
    # Uitvoerbestand, relatief aan de map waar je het script draait
    [string]$Output = "docs/tools/planning/planning-overzicht.md"
)

$ErrorActionPreference = "Stop"

# Git-auteur -> naam uit de planning (sectie 8 van het ondernemingsplan)
$namen = @{
    "KoenvdWouw"    = "Koen"
    "MitchellvdL"   = "Mitchell"
    "Yannick"       = "Yannick"
    "Debora01-star" = "Debora"
    "M477ie"        = "Matthieu"
    "trncheyenne"   = "Cheyenne"
}

$startDatum = [datetime]::ParseExact($Start, "yyyy-MM-dd", [Globalization.CultureInfo]::InvariantCulture)

function Get-Naam([string]$auteur) {
    if ($namen.ContainsKey($auteur)) { return $namen[$auteur] }
    return "$auteur (onbekend)"
}

function Get-ProjectWeek([datetime]$datum) {
    $dagen = [math]::Floor(($datum.Date - $startDatum).TotalDays)
    if ($dagen -lt 0) { return 0 }
    return [int]([math]::Floor($dagen / 7) + 1)
}

# Commits per projectweek en per persoon (merges niet meegeteld)
$commits = @{}
foreach ($regel in (git log $Branch --no-merges --date=iso-strict --format="%an|%ad|%s")) {
    $delen = $regel -split '\|', 3
    $week = Get-ProjectWeek ([datetime]::Parse($delen[1]))
    $sleutel = "$week|$(Get-Naam $delen[0])"
    $commits[$sleutel] = 1 + [int]$commits[$sleutel]
}

# Gemergde pull requests (de merge-commit bevat het PR-nummer en de branch)
$prs = @()
foreach ($regel in (git log $Branch --merges --date=iso-strict --format="%an|%ad|%s")) {
    $delen = $regel -split '\|', 3
    if ($delen[2] -match 'Merge pull request #(\d+) from [^/]+/(.+)$') {
        $prs += [pscustomobject]@{
            Week   = Get-ProjectWeek ([datetime]::Parse($delen[1]))
            PR     = $matches[1]
            Branch = $matches[2]
            Door   = Get-Naam $delen[0]
        }
    }
}

# Opbouwen van het Markdown-overzicht
$uit = New-Object System.Collections.Generic.List[string]
$uit.Add("# Planningsoverzicht (automatisch gegenereerd)")
$uit.Add("")
$uit.Add("Gegenereerd op $(Get-Date -Format 'yyyy-MM-dd') uit ``$Branch``. Projectweek 1 begint op $Start.")
$uit.Add("")
$uit.Add("Dit overzicht geeft alleen de feiten uit git: wie heeft hoeveel commits gemaakt en welke pull requests zijn gemerged. Wat iemand inhoudelijk deed, schrijf je zelf in de planning.")
$uit.Add("")

$alleWeken = @()
$alleWeken += $commits.Keys | ForEach-Object { [int](($_ -split '\|')[0]) }
$alleWeken += $prs | ForEach-Object { $_.Week }

foreach ($week in ($alleWeken | Sort-Object -Unique)) {
    $uit.Add("## Projectweek $week")
    $uit.Add("")
    $uit.Add("| Naam | Commits | Gemergde pull requests |")
    $uit.Add("|---|---|---|")

    $personen = @()
    $personen += $commits.Keys | Where-Object { ($_ -split '\|')[0] -eq "$week" } | ForEach-Object { ($_ -split '\|')[1] }
    $personen += $prs | Where-Object { $_.Week -eq $week } | ForEach-Object { $_.Door }

    foreach ($persoon in ($personen | Sort-Object -Unique)) {
        $aantal = [int]$commits["$week|$persoon"]
        $prLijst = ($prs | Where-Object { $_.Week -eq $week -and $_.Door -eq $persoon } |
            ForEach-Object { "#$($_.PR) ($($_.Branch))" }) -join ", "
        $uit.Add("| $persoon | $aantal | $prLijst |")
    }
    $uit.Add("")
}

if ([IO.Path]::IsPathRooted($Output)) { $pad = $Output } else { $pad = Join-Path (Get-Location) $Output }
New-Item -ItemType Directory -Force -Path (Split-Path $pad) | Out-Null
$uit | Set-Content -Path $pad -Encoding utf8
Write-Host "Geschreven: $pad"
