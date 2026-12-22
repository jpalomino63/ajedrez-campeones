#!/usr/bin/env bash
# Instala el APK en el emulador, abre la app y guarda capturas para revisarlas.
set -eux
PKG=io.github.jpalomino63.ajedrezcampeones
adb install -r app.apk
adb shell am start -W -n "$PKG/.MainActivity"
sleep 40
adb shell wm size
adb exec-out screencap -p > captura-1-inicio.png
# Desliza hacia arriba para ver la nota con el análisis de Stockfish
adb shell input swipe 540 1700 540 700 400
sleep 12
adb exec-out screencap -p > captura-2-analisis.png
adb logcat -d > logcat.txt || true
grep -i "Capacitor/Console\|chromium" logcat.txt | tail -40 > consola.txt || true
adb shell pidof "$PKG" > pid.txt || echo "LA APP NO ESTA EN EJECUCION" > pid.txt
cat pid.txt
