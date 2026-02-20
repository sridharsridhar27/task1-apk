# Fix Native Modules Script for React Native
# This script cleans and rebuilds the project to fix native module linking issues

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "React Native - Fix Native Modules" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Clean Android build
Write-Host "Step 1: Cleaning Android build..." -ForegroundColor Yellow
Set-Location android
.\gradlew clean
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Android build cleaned successfully" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to clean Android build" -ForegroundColor Red
    exit 1
}
Set-Location ..
Write-Host ""

# Step 2: Clear Metro cache
Write-Host "Step 2: Clearing Metro bundler cache..." -ForegroundColor Yellow
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue $env:TEMP\metro-*
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue $env:TEMP\haste-map-*
Write-Host "✓ Metro cache cleared" -ForegroundColor Green
Write-Host ""

# Step 3: Clear React Native CLI cache
Write-Host "Step 3: Clearing React Native CLI cache..." -ForegroundColor Yellow
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue android\app\build\generated\rncli
Write-Host "✓ React Native CLI cache cleared" -ForegroundColor Green
Write-Host ""

# Step 4: Verify dependencies
Write-Host "Step 4: Verifying native dependencies..." -ForegroundColor Yellow
$requiredDeps = @(
    "react-native-linear-gradient",
    "@react-native-masked-view/masked-view",
    "react-native-safe-area-context",
    "react-native-screens"
)

$allPresent = $true
foreach ($dep in $requiredDeps) {
    if (Test-Path "node_modules\$dep") {
        Write-Host "  ✓ $dep" -ForegroundColor Green
    } else {
        Write-Host "  ✗ $dep (MISSING)" -ForegroundColor Red
        $allPresent = $false
    }
}
Write-Host ""

if (-not $allPresent) {
    Write-Host "Some dependencies are missing. Run 'npm install' first." -ForegroundColor Red
    exit 1
}

# Step 5: Instructions
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Next Steps:" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Start Metro bundler with reset cache:" -ForegroundColor Yellow
Write-Host "   npx react-native start --reset-cache" -ForegroundColor White
Write-Host ""
Write-Host "2. In a NEW terminal, run Android app:" -ForegroundColor Yellow
Write-Host "   npx react-native run-android" -ForegroundColor White
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Done! 🎉" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan

