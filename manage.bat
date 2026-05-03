@echo off
setlocal

set "APP_DIR=%~dp0backend"

if "%1"=="start" (
    echo Starting the VisionAI Server...
    cd "%APP_DIR%"
    
    if not exist "node_modules\" (
        echo Installing dependencies...
        call npm install
    )
    
    echo Running server in a new window...
    start "VisionAI Server" cmd /c "node server.js"
    
    echo Server started! Opening browser...
    timeout /t 2 >nul
    start http://localhost:8080
    exit /b
)

if "%1"=="stop" (
    echo Stopping the VisionAI server...
    taskkill /F /IM node.exe /FI "WINDOWTITLE eq VisionAI Server*" >nul 2>&1
    
    if errorlevel 1 (
        echo Could not find a running VisionAI server window.
        echo If it's running in another terminal, you may need to close it manually.
    ) else (
        echo Server stopped successfully.
    )
    exit /b
)

if "%1"=="install" (
    echo Installing dependencies...
    cd "%APP_DIR%"
    call npm install
    echo Done.
    exit /b
)

if "%1"=="status" (
    tasklist /FI "WINDOWTITLE eq VisionAI Server*" | find /I "node.exe" >nul
    if errorlevel 1 (
        echo Status: STOPPED
    ) else (
        echo Status: RUNNING (In a separate window)
        echo URL: http://localhost:8080
    )
    exit /b
)

echo VisionAI Management Tool (Windows)
echo Usage: manage.bat [command]
echo.
echo Commands:
echo   start    - Starts the server in a new window and opens the browser
echo   stop     - Stops the running server window
echo   status   - Checks if the server window is open
echo   install  - Installs Node.js backend dependencies
