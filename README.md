# Ruta Lima

App web con vista de celular que te dice **qué bus o qué línea tomar en Lima** y **dónde tomarlo**.

**Úsala aquí:** https://denis75694404.github.io/ruta-lima/

## Cómo se usa

1. **Mapa:** toca dónde estás (o usa tu ubicación) y luego a dónde vas. También puedes escribir una estación, un lugar, un distrito o una dirección.
2. **Ruta:** elige **Bus** o **Tren y Metropolitano**. Cada opción muestra:
   - **Bus:** código y nombre, foto real o dibujo de su letrero, la calle o paradero donde tomarlo, cuánto caminas, dónde bajarte, el tiempo y el pasaje aproximado. El recorrido se dibuja en el mapa con «Sube aquí» y «Baja aquí», y hay un botón para ir a pie al paradero con Google Maps.
   - **Tren y Metropolitano:** en qué estación subir, en qué dirección, dónde bajar, transbordos, horario y pasaje.
3. Ordena por **más rápido**, **caminar menos** o **más barato**; comparte la ruta o pide la de regreso.

En el mapa, el botón **Ver un bus** dibuja el recorrido completo de cualquier bus por su código o empresa.

## Datos

- **Recorridos de buses:** 588 recorridos de [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL), en `data/buses.js` (trazo cada ~150 m, calles y paraderos). Muchos usan el código antiguo de la ATU (IO-, OM-, SM-…) y algunos pueden haber cambiado: confirma en el paradero. Se excluyen los corredores complementarios y los servicios troncales del Metropolitano (estos van en «Tren y Metropolitano»); se incluyen los alimentadores.
- **Líneas:** Línea 1 (26 estaciones) y Metropolitano (troncal Naranjal – Matellini y ramal Centro), con ubicación de estaciones de OpenStreetMap. No incluye la Línea 2 ni la ampliación norte, que aún no operan completas.
- **Directorio de rutas con código nuevo:** [Transporte urbano en Lima y Callao](https://infotransportenlima.blogspot.com/2025/02/lista-rutas-regulares-2025.html) (no oficial, marzo de 2026), basado en las rutas autorizadas por la ATU.
- **Fotos de buses** (`fotos/`): [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Buses_in_Lima). Cada foto conserva su licencia (CC0, CC BY 4.0, CC BY-SA 2.0/3.0); autor y enlace en `fotos/creditos.json` y en la app. Miniaturas de 640 px sin otros cambios.
- **Mapa:** [Leaflet](https://leafletjs.com) 1.9.4 (BSD-2) con teselas de OpenStreetMap. Direcciones: Nominatim (OpenStreetMap).
- Tiempos y pasajes estimados (diciembre de 2026). Verifica cambios en la [ATU](https://www.gob.pe/atu) y en [Línea 1](https://www.lineauno.pe). Recomendaciones basadas en lo que reportan [Lima Cómo Vamos](https://www.limacomovamos.org) y la ATU.

## Uso local

Abre `index.html` en el navegador. Para el GPS en el celular, usa la dirección https de GitHub Pages.
