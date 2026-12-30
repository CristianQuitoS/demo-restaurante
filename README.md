# Página web para restaurantes con pedidos por WhatsApp

Demo de una cevichería ficticia. El cliente ve la carta, arma su pedido y lo envía por WhatsApp.

## Funciones

- Carta con filtro por categoría
- Carrito con cantidades y total
- Delivery, recojo o consumo en mesa
- Mensaje de WhatsApp con el pedido ya escrito
- Aviso de abierto o cerrado según la hora de Lima
- Diseño adaptado a celular

## Tecnología

HTML, CSS y JavaScript en un solo archivo. No necesita instalación ni servidor.

## Cómo adaptarla

Abre `index.html` y busca `DATOS DEL NEGOCIO`:

1. Cambia el nombre, la dirección, los pagos y el horario.
2. Escribe el número en `whatsapp`, con código de país y sin `+`. Si queda vacío, WhatsApp deja elegir el contacto.
3. Reemplaza los platos y precios de `CARTA`. La franja del combo usa el plato con `id: "du"`: consérvalo o quita esa sección.

Cambia también en el HTML el `<title>`, la descripción `claude:search`, los textos de portada, combo y pie de página, y quita la franja "Demo". Los colores están en `:root`.

## Cómo publicarla con GitHub Pages

1. Sube `index.html` y `README.md` a un repositorio público.
2. Entra a **Settings > Pages**.
3. Elige **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`.

## Límites

El pedido no se guarda en una base de datos ni se cobra en línea: el negocio lo confirma por WhatsApp.
