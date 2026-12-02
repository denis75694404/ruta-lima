# Ruta Lima

App web (vista de celular) que te dice **qué transporte tomar en Lima**: escribe de dónde sales y a dónde vas, o usa tu ubicación, y te muestra en qué línea subir, en qué dirección, dónde bajar, dónde cambiar de línea, el tiempo estimado y el pasaje aproximado.

**Úsala aquí:** https://denis75694404.github.io/ruta-lima/

## Qué incluye

- **Ruta:** planificador con tres alternativas (más rápida, menos transbordos, más barata o con menos caminata), pasos con dirección del tren o bus, paradas intermedias, avisos de hora punta y de horario, y botones para copiar, enviar por WhatsApp o ver la ruta de regreso.
- **Ubicación:** «Mi ubicación» (GPS), «Buscar dirección» (OpenStreetMap / Nominatim), marcar el punto en el mapa o pegar coordenadas de Google Maps.
- **Mapa:** mapa de calles de OpenStreetMap con la Línea 1, el Metropolitano y tu ruta dibujada. Si no carga, se muestra un mapa esquemático.
- **Líneas:** Línea 1 del Metro (26 estaciones) y Metropolitano (troncal Naranjal – Matellini y ramal Centro), con pasaje, horario y frecuencia aproximados.
- **Buses:** directorio de 411 rutas de buses tradicionales con su código y nombre conocido. Las rutas con foto real la muestran (con autor y licencia); las demás tienen un dibujo con su letrero.
- **Consejos:** hora punta, seguridad, tarjetas, accesibilidad y medio pasaje.

## Límites

- Solo calcula rutas con servicios **en operación**: Línea 1 y Metropolitano. No incluye la Línea 2 ni la ampliación norte del Metropolitano (aún no operan completas), ni los corredores complementarios.
- Los buses tradicionales están como directorio: la fuente no publica sus recorridos, así que no entran en el cálculo.
- Tiempos y pasajes son estimados (diciembre de 2026). Verifica cambios en la [ATU](https://www.gob.pe/atu) y en [Línea 1](https://www.lineauno.pe).

## Fuentes y créditos

- Ubicación de estaciones: © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL).
- Mapa: [Leaflet](https://leafletjs.com) 1.9.4 (BSD-2) con teselas de OpenStreetMap.
- Directorio de rutas: [Transporte urbano en Lima y Callao](https://infotransportenlima.blogspot.com/2025/02/lista-rutas-regulares-2025.html) (no oficial, marzo de 2026), basado en las rutas autorizadas por la ATU.
- Fotos de buses (carpeta `fotos/`): [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Buses_in_Lima). Cada foto conserva su licencia (CC0, CC BY 4.0, CC BY-SA 2.0/3.0); el autor y el enlace a la página original están en `fotos/creditos.json` y en la app. Las fotos son miniaturas de 640 px sin otros cambios.
- Recomendaciones basadas en lo que reportan [Lima Cómo Vamos](https://www.limacomovamos.org) y la ATU.

## Uso local

Abre `index.html` en el navegador. Para usar el GPS en el celular, ábrela desde la dirección https de GitHub Pages.
