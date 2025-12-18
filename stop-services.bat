@echo off
echo ============================================
echo ARRET DES MICROSERVICES
echo ============================================

echo Arrêt des processus Java...
taskkill /F /IM java.exe 2>nul

echo.
echo Tous les services ont été arrêtés.
echo Appuyez sur une touche pour quitter...
pause > nul
