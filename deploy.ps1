<#
Deploy the IRF site to Namecheap shared hosting over SFTP (SSH key, port 21098; shell is disabled so scp won't work).

  .\deploy.ps1 -DonationLink https://donate.stripe.com/xxxx -SshUser <cPanel user>

One-time setup: in IRF's cPanel > SSH Access > Manage SSH Keys > Import Key, paste
~/.ssh/id_rsa_irf.pub, then Manage > Authorize.

- Writes the Stripe Payment Link into index.html (first run only; the link then lives in the repo).
- Refuses to deploy while the donate button still has the placeholder.
- Uploads only the public site files (never the mail setup profiles, README or this script).
- Checks the live page afterwards and confirms the donate button points at Stripe.
#>
param(
    [string]$DonationLink,
    [Parameter(Mandatory)][string]$SshUser,
    [string]$SshHost = 'server123-4.web-hosting.com',
    [int]$Port = 21098,
    [string]$Key = "$env:USERPROFILE\.ssh\id_rsa_irf",
    [string]$RemoteDir = '~/public_html/',
    [string]$SiteUrl = 'https://incarcerationrestoration.org'
)
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

$placeholder = '__IRF_STRIPE_DONATION_LINK__'
$html = [IO.File]::ReadAllText("$PSScriptRoot\index.html")

if ($DonationLink) {
    if ($DonationLink -notmatch '^https://(buy|donate)\.stripe\.com/[A-Za-z0-9_]+$') {
        throw "That doesn't look like a live Stripe Payment Link (expected https://donate.stripe.com/... or https://buy.stripe.com/...)."
    }
    if ($DonationLink -match '/test_') { throw 'That is a TEST-mode link. Use the live Payment Link.' }
    if ($html.Contains($placeholder)) {
        $html = $html.Replace($placeholder, $DonationLink)
        [IO.File]::WriteAllText("$PSScriptRoot\index.html", $html)
        Write-Host "Donate button now points to $DonationLink"
    }
}
if ($html.Contains($placeholder)) {
    throw 'The donate button has no Stripe link yet. Re-run with -DonationLink https://donate.stripe.com/...'
}
$liveLink = [regex]::Match($html, 'id="donate-stripe-link" href="([^"]+)"').Groups[1].Value

$files = @(
    'index.html', 'styles.css', 'script.js',
    'contact-handler.php', 'donation-handler.php', 'referral-handler.php', 'csrf-token.php',
    'favicon.ico', 'logo.png', 'circle.png', 'grmlogo.png', 'grmlogo.webp', 'tpch.png',
    'pima-county-logo-png_seeklogo-541029.png', 'hero.mp4'
)

# Shell access is off on this cPanel account, so scp is refused; SFTP works with the same key.
$batch = [IO.Path]::GetTempFileName()
try {
    $lines = @("cd $($RemoteDir.TrimStart('~/').TrimEnd('/'))") + ($files | ForEach-Object { "put `"$_`"" })
    Set-Content -Path $batch -Value $lines -Encoding ascii
    & sftp -i $Key -P $Port -o IdentitiesOnly=yes -o BatchMode=yes -o StrictHostKeyChecking=accept-new -b $batch "${SshUser}@${SshHost}"
    if ($LASTEXITCODE -ne 0) { throw "sftp failed (exit $LASTEXITCODE). Is id_rsa_irf.pub imported and authorized in cPanel > SSH Access?" }
}
finally { Remove-Item $batch -Force -ErrorAction SilentlyContinue }

$live = (& curl.exe -s "$SiteUrl/?v=$(Get-Random)") -join "`n"
if ($live.Contains($liveLink)) {
    Write-Host "Live: $SiteUrl donate button -> $liveLink" -ForegroundColor Green
} else {
    Write-Warning "Uploaded, but the live page doesn't show the Stripe link yet (cache?). Check $SiteUrl/#donate"
}
