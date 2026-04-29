# setup_and_run.ps1 - Creates a virtual environment, installs dependencies, and runs the Flask app
# Usage: .\setup_and_run.ps1  (or run from PowerShell with ExecutionPolicy Bypass)
param([switch]$noRun)

function Find-Python {
    $pythonCmd = Get-Command python -ErrorAction SilentlyContinue
    if ($pythonCmd) { return "python" }
    $pyCmd = Get-Command py -ErrorAction SilentlyContinue
    if ($pyCmd) { return "py" }
    return $null
}

$py = Find-Python
if (-not $py) {
    Write-Host "Python was not found on PATH. Please install Python 3.10+ and ensure 'python' is available in PATH." -ForegroundColor Yellow
    Write-Host "Download: https://www.python.org/downloads/"
    Write-Host "After installing, re-open PowerShell and run this script again." -ForegroundColor Yellow
    exit 1
}

# Warn about execution policy
if ((Get-ExecutionPolicy) -eq 'Restricted') {
    Write-Host "If this script is blocked, run: Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser" -ForegroundColor Yellow
}

# Create venv if missing
if (-not (Test-Path .venv)) {
    Write-Host "Creating virtual environment..." -ForegroundColor Cyan
    & $py -m venv .venv
}

$venvPy = Join-Path $PSScriptRoot ".venv\Scripts\python.exe"

# Ensure pip is up to date
Write-Host "Upgrading pip..." -ForegroundColor Cyan
& $venvPy -m pip install --upgrade pip

# Install requirements if present
if (Test-Path requirements.txt) {
    Write-Host "Installing dependencies from requirements.txt..." -ForegroundColor Cyan
    & $venvPy -m pip install -r requirements.txt
} else {
    Write-Host "requirements.txt not found; installing core dependencies (Flask, Markdown)..." -ForegroundColor Cyan
    & $venvPy -m pip install Flask Markdown
}

if ($noRun) {
    Write-Host "Setup complete. To run the app, execute: .\\.venv\\Scripts\\python.exe app.py" -ForegroundColor Green
    exit 0
}

Write-Host "Starting Flask app (press Ctrl+C to stop)..." -ForegroundColor Green
& $venvPy app.py
