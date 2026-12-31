# Página web para restaurantes con pedidos por WhatsApp

Demo de una cevichería ficticia: el cliente ve la carta, arma su pedido, reserva y encuentra el local. El dueño ve un panel con sus resultados.

- [Ver la página](https://cristianquitos.github.io/demo-restaurante/)
- [Ver el panel del dueño](https://cristianquitos.github.io/demo-restaurante/panel.html)

## Para el cliente

- Promociones con precio en la portada, buscador y categorías con foto
- Carta con fotos, filtros y detalle de cada plato
- Carrito con nivel de picante; delivery, recojo o consumo en mesa
- Pedido y reserva que salen como mensaje de WhatsApp
- Ubicación con mapa, referencia, Google Maps y Waze
- Asistente automático que responde sobre horario, ubicación, delivery, pagos y platos
- Aviso de abierto o cerrado según la hora de Lima

## Para el dueño

- Visitas, pedidos, reservas y ventas confirmadas de los últimos 7 o 30 días
- Platos más pedidos y forma de entrega
- Estado de cada pedido y resumen para copiar

El panel es una demostración: usa datos de ejemplo y los pedidos hechos en el mismo navegador.

## Archivos

| Archivo | Contenido |
|---|---|
| `datos.js` | Datos del negocio, carta, promociones y respuestas del asistente. **Se cambia para cada cliente** |
| `index.html` | Página del restaurante |
| `panel.html` | Panel del dueño |
| `fotos/` | Fotos de los platos y `portada.jpg` para la vista previa en WhatsApp |

HTML, CSS y JavaScript, sin librerías ni instalación.

## Cómo adaptarla

1. En `datos.js` cambia nombre, WhatsApp, dirección, referencia, coordenadas, horario, delivery, pagos y carta.
2. Reemplaza las fotos. Las de platos, verticales de unos 720 x 800 px; `portada.jpg`, de 1200 x 630 px.
3. En `index.html` cambia el título, las etiquetas `og:`, la sección "Sabor de playa", los datos legales del pie y quita la franja "Demo".

## Siguiente etapa

- API con Spring Boot y base de datos para registrar visitas, pedidos y reservas de todos los clientes
- Panel con contraseña y edición de carta y precios
- Asistente conectado a la API oficial de WhatsApp

## Fotos

Fotos referenciales de Pexels, bajo la [licencia de Pexels](https://www.pexels.com/license/). En la página de un cliente deben usarse fotos de sus propios platos.

- ceviche-clasico: https://www.pexels.com/photo/26586571/
- ceviche-mixto: https://www.pexels.com/photo/31495674/
- ceviche-aji: https://www.pexels.com/photo/30766448/
- causa: https://www.pexels.com/photo/30766468/
- arroz-mariscos: https://www.pexels.com/photo/28503602/
- chaufa: https://www.pexels.com/photo/31710630/
- jalea: https://www.pexels.com/photo/29721139/
- chicharron: https://www.pexels.com/photo/30766476/
- parihuela: https://www.pexels.com/photo/23627792/
- maracuya: https://www.pexels.com/photo/32793283/
- duo y plato: https://www.pexels.com/photo/28448390/
- mesa: https://www.pexels.com/photo/39035468/
