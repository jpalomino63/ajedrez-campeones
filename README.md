# App de Android · Partidas de campeones mundiales de ajedrez

Esta rama (`android`) contiene el empaquetado nativo de Android del visor publicado en la rama `main`.
Usa [Capacitor](https://capacitorjs.com) 8: los archivos web de `www/` van dentro de la app, que funciona sin conexión.

- **Descargar el APK:** en la sección *Releases* del repositorio.
- **Compilar:** cada `push` a esta rama ejecuta `.github/workflows/android.yml`, que compila el APK y lo adjunta a la versión.
- **Compilar en local:** `npm ci && npx cap sync android && cd android && ./gradlew assembleDebug` (requiere JDK 21 y el SDK de Android).

`www/` es una copia de la app web sin el *service worker* (no hace falta dentro de la app nativa).
Las licencias de los componentes de terceros están en `www/licencias.html` y `www/licencias/`.
