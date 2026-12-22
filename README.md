# Partidas de campeones mundiales de ajedrez

Visor instalable (PWA) de partidas célebres de los campeones mundiales de ajedrez, de Morphy a Gukesh. Se elige el jugador y la partida, se avanza jugada a jugada y Stockfish muestra en el propio dispositivo sus tres mejores opciones para cada posición.

## Instalar en el celular

Abre la dirección publicada del sitio y luego:

- **Android (Chrome):** menú ⋮ → *Instalar app* o *Agregar a la pantalla principal*.
- **iPhone (Safari):** botón Compartir → *Agregar a inicio*.

La primera apertura necesita conexión; después funciona sin ella.

## Actualizar

`sw.js` contiene la línea `const CACHE = 'campeones-…'`. Ese código identifica la versión guardada en los teléfonos: si cambia cualquier archivo, hay que cambiar también ese código, o los teléfonos seguirán mostrando la versión anterior.

## Componentes de terceros

| Componente | Licencia | Fuente |
| --- | --- | --- |
| Stockfish 10 (`stockfish.js` 10.0.2) | GPL-3.0 | https://github.com/nmrugg/stockfish.js |
| chess.js 0.10.3 | BSD-2-Clause | https://github.com/jhlywa/chess.js |
| Piezas «cburnett» (Colin M.L. Burnett) | GPL-2.0 o posterior | incrustadas en `index.html` |

Los textos completos están en `licencias/` y el aviso visible en `licencias.html`.
