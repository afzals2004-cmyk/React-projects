@echo off
echo ========================================================
echo       KTB Excel Report Generator Setup & Run
echo ========================================================
echo.

:: Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Python is not installed or not in your PATH.
    echo Please install Python from https://www.python.org/downloads/
    echo and make sure to check "Add Python to PATH" during installation.
    pause
    exit /b
)

echo [1/2] Checking and installing dependencies...
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install dependencies.
    pause
    exit /b
)
echo Dependencies are ready.
echo.

echo [2/2] Running the report generator...
python process_ktb_data.py

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] The script encountered an error. See messages above.
) else (
    echo.
    echo [SUCCESS] Script finished successfully!
)

pause
