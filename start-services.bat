@echo off
echo ============================================
echo DEMARRAGE DES 3 MICROSERVICES
echo ============================================

echo.
echo 1. Démarrage du Auth Service (8081)...
start cmd /k "cd auth-service && mvn spring-boot:run"
timeout /t 5 /nobreak > nul

echo.
echo 2. Démarrage du Event Service (8082)...
start cmd /k "cd event-service && mvn spring-boot:run"
timeout /t 5 /nobreak > nul

echo.
echo 3. Démarrage du Registration Service (8083)...
start cmd /k "cd registration-service && mvn spring-boot:run"
timeout /t 5 /nobreak > nul

echo.
echo ============================================
echo Tous les services sont en cours de démarrage
echo ============================================
echo.
echo URLs:
echo Auth Service:      http://localhost:8081
echo Event Service:     http://localhost:8082
echo Registration Service: http://localhost:8083
echo.
echo Appuyez sur une touche pour continuer...
pause > nul
