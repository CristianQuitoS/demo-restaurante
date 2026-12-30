# Página web para restaurantes con pedidos por WhatsApp

Demo de una cevichería ficticia. El cliente ve la carta, arma su pedido y lo envía por WhatsApp.

## Funciones

- Portada con capas en movimiento y plato superpuesto
- Carrusel de platos favoritos y carta con fotos
- Reserva de mesa por WhatsApp, con horas según el horario del local
- Botón de WhatsApp siempre visible
- Vista previa con foto al compartir el enlace
- Detalle de cada plato en grande
- Nivel de picante por plato
- Carta con filtro por categoría
- Carrito con cantidades y total
- Delivery, recojo o consumo en mesa
- Mensaje de WhatsApp con el pedido ya escrito
- Aviso de abierto o cerrado según la hora de Lima
- Diseño adaptado a celular

## Tecnología

HTML, CSS y JavaScript, sin librerías. No necesita instalación ni servidor.

## Cómo adaptarla

Abre `index.html` y busca `DATOS DEL NEGOCIO`:

1. Cambia el nombre, la dirección, los pagos y el horario.
2. Escribe el número en `whatsapp`, con código de país y sin `+`. Si queda vacío, WhatsApp deja elegir el contacto.
3. Reemplaza los platos y precios de `CARTA`. Los que tienen `dest: true` salen en "Los favoritos de la casa".
4. Cambia las fotos de la carpeta `fotos` por las del negocio. Cada plato indica la suya, por ejemplo `foto: "fotos/ceviche.jpg"`. Usa fotos verticales de unos 720 x 800 px.

Agrega `pica: true` a los platos donde el cliente elige el picante.

Para la vista previa, cambia las etiquetas `og:` del inicio (título, descripción y dirección) y reemplaza `fotos/portada.jpg` por una imagen de 1200 x 630 px.

Cambia también en el HTML el `<title>`, la descripción `claude:search`, los textos de portada, "Sabor de playa" y pie de página, y quita la franja "Demo". Los colores están en `:root`.

## Cómo publicarla con GitHub Pages

1. Sube `index.html`, `README.md` y la carpeta `fotos` a un repositorio público.
2. Entra a **Settings > Pages**.
3. Elige **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`.

## Límites

Los pedidos y reservas no se guardan en una base de datos ni se cobran en línea: el negocio los confirma por WhatsApp.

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
