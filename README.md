# Ruta Lima

App web con vista de celular que te dice **qué bus o qué línea tomar en Lima** y **dónde tomarlo**.

**Úsala aquí:** https://denis75694404.github.io/ruta-lima/

## Cómo se usa

1. **Mapa:** toca dónde estás (o usa tu ubicación) y luego a dónde vas. También puedes escribir una estación, un lugar, un distrito o una dirección.
2. **Ruta:** elige **Bus** o **Tren y Metropolitano**. Cada opción muestra:
   - **Bus:** código y nombre, foto real o dibujo de su letrero, la calle o paradero donde tomarlo, cuánto caminas, dónde bajarte, el tiempo y el pasaje aproximado. El recorrido se dibuja en el mapa con «Sube aquí» y «Baja aquí», y hay un botón para ir a pie al paradero con Google Maps.
   - **Tren y Metropolitano:** en qué estación subir, en qué dirección, dónde bajar, transbordos, horario y pasaje.
3. Ordena por **más rápido**, **caminar menos** o **más barato**; comparte la ruta o pide la de regreso.

Además, en el mapa:

- **Sugerencias mientras escribes:** lugares, estaciones, direcciones o coordenadas, con su punto en el mapa («¿Es aquí?») y su distrito.
- Puedes **arrastrar** los puntos de origen y destino.
- **Riesgo:** colorea los distritos según denuncias de robo y hurto. Cada ruta trae una tarjeta «Seguridad en tu ruta» con el nivel del distrito de destino y de los que atraviesa.
- **Buses cerca:** buses que pasan a menos de 350 m.
- **Ver un bus:** dibuja el recorrido completo de cualquier bus por su código o empresa.
- **Yo:** sigue tu ubicación en vivo.
- **Avísame cuando deba bajar:** vibra y avisa al acercarte al paradero (con la app abierta), como la alerta de bajada de Moovit.
- **Casa, Trabajo y recientes:** al tocar el buscador vacío aparecen tus lugares guardados y los últimos que usaste (se guardan solo en tu celular).
- **Instálala:** se puede agregar a la pantalla de inicio y abre sin internet con los recorridos guardados (el mapa de calles sí necesita datos).

## Datos

- **Recorridos de buses:** 588 recorridos de [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL), en `data/buses.js` (trazo cada ~150 m, calles y paraderos). Muchos usan el código antiguo de la ATU (IO-, OM-, SM-…) y algunos pueden haber cambiado: confirma en el paradero. Se excluyen los corredores complementarios y los servicios troncales del Metropolitano (estos van en «Tren y Metropolitano»); se incluyen los alimentadores.
- **Líneas:** Línea 1 (26 estaciones) y Metropolitano (troncal Naranjal – Matellini y ramal Centro), con ubicación de estaciones de OpenStreetMap. No incluye la Línea 2 ni la ampliación norte, que aún no operan completas.
- **Directorio de rutas con código nuevo:** [Transporte urbano en Lima y Callao](https://infotransportenlima.blogspot.com/2025/02/lista-rutas-regulares-2025.html) (no oficial, marzo de 2026), basado en las rutas autorizadas por la ATU.
- **Fotos de buses** (`fotos/`, 77 fotos): [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Buses_in_Lima) y fotos de Flickr con licencia Creative Commons halladas con [Openverse](https://openverse.org). Cada una conserva su licencia (CC0, CC BY, CC BY-SA, CC BY-NC, CC BY-NC-SA); autor, licencia, año y enlace al original van en `fotos/creditos.json`, bajo cada foto y en la galería de Consejos. Solo se redujo su tamaño. Las fotos CC BY-NC se usan porque esta app no tiene fines comerciales. Si una ruta no tiene foto propia, se muestra la de su empresa o una foto real de otro bus de Lima marcada como «referencial», y un enlace para ver fotos de esa ruta en internet. No se copian fotos con todos los derechos reservados, aunque se citen: para eso hace falta el permiso del autor.
- **Riesgo de robo por distrito** (`data/zonas.js`): denuncias de robo y hurto registradas por la PNP de noviembre de 2025 a octubre de 2026 ([datos abiertos, Denuncias Policiales](https://www.datosabiertos.gob.pe/dataset/denuncias-policiales)), por habitante (población del censo 2025 según [City Population](https://www.citypopulation.de/en/peru/callao/admin/)) y por km². El nivel (bajo, medio, alto, muy alto) es el cuartil entre los 50 distritos de Lima y Callao. Mide el distrito entero, no cada calle, y depende de cuánto se denuncia. Límites distritales de OpenStreetMap.
- **Estudios citados en la app:** [Lima Cómo Vamos 2024](https://www.limacomovamos.org/wp-content/uploads/2025/01/EncuestaLCV2024.pdf) (inseguridad, 80,2%, y transporte, 34,2%, como principales problemas) y la velocidad promedio del transporte público (8,3 km/h, datos de Moovit citados por el [BCRP](https://www.bcrp.gob.pe/docs/Publicaciones/Reporte-Inflacion/2024/diciembre/reporte-de-inflacion-diciembre-2024-recuadro-3.pdf)).
- **Mapa:** [Leaflet](https://leafletjs.com) 1.9.4 (BSD-2) con teselas de OpenStreetMap. Direcciones: Nominatim (OpenStreetMap).
- Tiempos y pasajes estimados (diciembre de 2026). Verifica cambios en la [ATU](https://www.gob.pe/atu) y en [Línea 1](https://www.lineauno.pe). Recomendaciones basadas en lo que reportan [Lima Cómo Vamos](https://www.limacomovamos.org) y la ATU.

## Uso local

Abre `index.html` en el navegador. Para el GPS en el celular, usa la dirección https de GitHub Pages.
