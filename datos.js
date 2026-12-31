// ===== DATOS DEL NEGOCIO: cambia solo esta parte para cada cliente =====
const NEGOCIO = {
  nombre: "El Pregón",
  whatsapp: "",            // Con código de país y sin "+": 519XXXXXXXX. Vacío = WhatsApp deja elegir el contacto (demo).
  direccion: "Av. Ejemplo 123, Miraflores, Lima",
  referencia: "Frente al Parque Kennedy, a media cuadra de la iglesia",  // lo que le dirías a un amigo para llegar
  mapa: "-12.1219,-77.0297",   // en Google Maps: clic derecho sobre tu local y copia las coordenadas
  fachada: "",                 // opcional: foto de la entrada, por ejemplo "fotos/fachada.jpg"
  delivery: "Repartimos en Miraflores, Surquillo y Barranco. El costo se confirma por WhatsApp según tu zona.",
  pagos: "Yape, Plin, efectivo y tarjeta en el local.",
  // Respuestas extra del asistente: palabras clave separadas por | y la respuesta
  preguntas: [
    ["estacion|cochera|parquear|carro", "Hay una playa de estacionamiento a una cuadra del local."],
    ["mascota|perro", "Puedes venir con tu mascota a las mesas de afuera."],
    ["cumple|grupo|evento", "Recibimos grupos y cumpleaños. Reserva con dos días de anticipación."]
  ],
  // 0 = domingo ... 6 = sábado. [abre, cierra] en hora de Lima, o null si no atiende.
  horario: { 1: null, 2: [11, 17], 3: [11, 17], 4: [11, 17], 5: [11, 18], 6: [10, 18], 0: [10, 18] }
};
// "foto" es opcional: pon la ruta de una imagen, por ejemplo foto: "fotos/ceviche.jpg". Sin foto sale un dibujo de bebida.
// pica: true deja elegir el nivel de picante.
// dest: true muestra el plato en Los favoritos de la casa.
const CARTA = [
  { id: "cl", cat: "Ceviches", pica: true, n: "Ceviche clásico", d: "Pescado del día, limón, cebolla morada y ají limo", p: 32, t: "El más pedido", foto: "fotos/ceviche-clasico.jpg" },
  { id: "mx", cat: "Ceviches", pica: true, n: "Ceviche mixto", d: "Pescado, pulpo y langostinos, con camote y cancha", p: 38, foto: "fotos/ceviche-mixto.jpg", dest: true },
  { id: "aa", cat: "Ceviches", pica: true, n: "Ceviche al ají amarillo", d: "Crema de ají amarillo, choclo y camote", p: 36, foto: "fotos/ceviche-aji.jpg", dest: true },
  { id: "ca", cat: "Entradas", n: "Causa de langostinos", d: "Papa amarilla, palta y langostinos", p: 28, foto: "fotos/causa.jpg", dest: true },
  { id: "am", cat: "Calientes", n: "Arroz con mariscos", d: "Arroz jugoso con conchas y ají panca", p: 38, foto: "fotos/arroz-mariscos.jpg", dest: true },
  { id: "cz", cat: "Calientes", n: "Chaufa de mariscos", d: "Salteado al wok, con calamar y langostinos", p: 36, foto: "fotos/chaufa.jpg" },
  { id: "ja", cat: "Calientes", n: "Jalea mixta", d: "Pescado y mariscos crocantes, con yuca", p: 45, t: "Para compartir", foto: "fotos/jalea.jpg", dest: true },
  { id: "ch", cat: "Calientes", n: "Chicharrón de pescado", d: "Con yuca frita y salsa criolla", p: 34, foto: "fotos/chicharron.jpg" },
  { id: "pa", cat: "Calientes", n: "Parihuela", d: "Sopa concentrada de pescado y mariscos", p: 42, foto: "fotos/parihuela.jpg" },
  { id: "cm", cat: "Bebidas", n: "Jarra de chicha morada", d: "Hecha en casa, 1 litro", p: 15 },
  { id: "mr", cat: "Bebidas", n: "Refresco de maracuyá", d: "Bien helado, vaso grande", p: 12, foto: "fotos/maracuya.jpg" },
  { id: "du", cat: "Combos", n: "Dúo marino", d: "Ceviche con chicharrón y jarra de chicha", p: 69, t: "Para dos", foto: "fotos/duo.jpg" }
];
// Promociones de la portada: el id es el de un plato de la CARTA, de ahí salen la foto y el precio.
// La primera usa la escena de playa; "fondo" es el color de las demás.
const PROMOS = [
  { id: "du", t: "Dúo marino para dos", d: "Ceviche con chicharrón y una jarra de chicha morada." },
  { id: "ja", t: "Jalea para la mesa", d: "Pescado y mariscos crocantes, con yuca y salsa criolla.", fondo: "#ff8a6e" },
  { id: "ca", t: "Causa que enamora", d: "Papa amarilla, palta y langostinos.", fondo: "#ffd53d" }
];
// ===== FIN DE LOS DATOS =====
