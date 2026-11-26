@echo off
setlocal
title Portal Ramon Garay Leon - La Punta
cd /d "%~dp0"
echo ======================================================================
echo   PORTAL WEB RAMON GARAY LEON - LA PUNTA (Topologia A Workspaces)
echo   Cuidamos La Punta, cerca de ti.
echo ======================================================================
echo.
where node >nul 2>nul
if errorlevel 1 goto :NO_NODE
if exist "node_modules" goto :START_DEV
echo [INFO] Instalando dependencias por primera vez...
call npm install
if errorlevel 1 goto :ERR_INSTALL
:START_DEV
echo [OK] Iniciando Backend (http://localhost:4000) y Frontend (http://localhost:5173)...
echo [TIP] Presiona Ctrl + C para detener los servidores.
echo.
call npm run dev
echo.
echo [INFO] Los servidores se han detenido (codigo: %errorlevel%).
pause
goto :EOF
:NO_NODE
echo [ERROR] Node.js no esta instalado o no esta en el PATH.
pause
goto :EOF
:ERR_INSTALL
echo [ERROR] Fallo npm install. Revisa tu conexion a internet.
pause
goto :EOF
