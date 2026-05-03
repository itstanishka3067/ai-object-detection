@echo off
setlocal

if "%1"=="start" (
    echo Starting the VisionAI Server via Python...
    
    echo Running server in a new window...
    start "VisionAI Server" cmd /c "python -m http.server 8080 -d frontend"
    
    echo Server started! Opening browser...
    timeout /t 2 >nul
    start http://localhost:8080
    exit /b
)

if "%1"=="stop" (
    echo Stopping the VisionAI server...
    taskkill /F /IM python.exe /FI "WINDOWTITLE eq VisionAI Server*" >nul 2>&1
    
    if errorlevel 1 (
        echo Could not find a running VisionAI server window.
        echo If it's running in another terminal, you may need to close it manually.
    ) else (
        echo Server stopped successfully.
    )
    exit /b
)

if "%1"=="status" (
    tasklist /FI "WINDOWTITLE eq VisionAI Server*" | find /I "python.exe" >nul
    if errorlevel 1 (
        echo Status: STOPPED
    ) else (
        echo Status: RUNNING (In a separate window)
        echo URL: http://localhost:8080
    )
    exit /b
)

echo VisionAI Management Tool (Windows - Python Server)
echo Usage: manage.bat [command]
echo.
echo Commands:
echo   start    - Starts the Python server in a new window and opens the browser
echo   stop     - Stops the running server window
echo   status   - Checks if the server window is open
