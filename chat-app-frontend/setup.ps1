Write-Host "Installing dependencies for Claude-like Chat App..." -ForegroundColor Green
Write-Host ""

Write-Host "Installing npm packages..." -ForegroundColor Yellow
npm install

Write-Host ""
Write-Host "Dependencies installed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Copy env.example to .env.local" -ForegroundColor White
Write-Host "2. Add your API keys to .env.local" -ForegroundColor White
Write-Host "3. Run: npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Press any key to continue..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
