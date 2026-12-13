const BANCO_CATEGORIAS = {
  "Películas": [
    "El Sexto Sentido", "Armageddon", "Titanic", "Matrix",
    "Toy Story", "Jurassic Park", "El Rey León", "Forrest Gump"
  ],
  "Series": [
    "Stranger Things", "Breaking Bad", "Los Simpsons", "Friends",
    "Game of Thrones", "The Office", "Dark", "El Juego del Calamar"
  ],
  "Actores y actrices": [
    "Ricardo Darín", "Haley Joel Osment", "Natalie Portman", "Tom Hanks",
    "Margot Robbie", "Leonardo DiCaprio", "Meryl Streep", "Pedro Pascal"
  ],
  "Música": [
    "Charly García", "Queen", "Gustavo Cerati", "The Beatles",
    "Daft Punk", "Spinetta", "Coldplay", "Fito Páez"
  ],
  "Instrumentos": [
    "Guitarra eléctrica", "Batería", "Piano", "Violín",
    "Saxofón", "Bajo", "Flauta traversa", "Acordeón"
  ],
  "Videojuegos": [
    "Minecraft", "FIFA", "GTA", "Mario Kart",
    "Zelda", "Tetris", "Among Us", "Portal"
  ],
  "Marcas": [
    "Nike", "Coca-Cola", "Apple", "Samsung",
    "LEGO", "Adidas", "Sony", "Guaymallén"
  ],
  "Animales": [
    "Pingüino", "Tiranosaurio Rex", "Delfín", "Camaleón",
    "Canguro", "Lechuza", "Pulpo", "Carpincho"
  ],
  "Deportes": [
    "Fútbol", "Natación", "Básquet", "Tenis",
    "Vóley", "Atletismo", "Ciclismo", "Escalada"
  ],
  "Deportistas": [
    "Lionel Messi", "Manu Ginóbili", "Emiliano Martínez", "Serena Williams",
    "Michael Phelps", "Usain Bolt", "Luciana Aymar", "Ayrton Senna"
  ],
  "Países": [
    "Argentina", "Japón", "Italia", "Canadá",
    "Brasil", "Egipto", "Islandia", "Australia"
  ],
  "Sitios importantes/históricos": [
    "Machu Picchu", "Coliseo Romano", "Muralla China", "Torre Eiffel",
    "Pirámides de Egipto", "Stonehenge", "Acrópolis", "Cabildo"
  ],
  "Cosas del hogar": [
    "Lavarropas", "Cocina", "Heladera", "Microondas",
    "Tostadora", "Aspiradora", "Lámpara", "Licuadora"
  ],
  "Comidas": [
    "Empanadas", "Milanesa a la napolitana", "Locro", "Pizza",
    "Sushi", "Chocotorta", "Tacos", "Fideos con tuco"
  ],
  "Profesiones": [
    "Bombero", "Astronauta", "Arquitecto", "Médico",
    "Chef", "Piloto", "Fotógrafo", "Ingeniero"
  ],
  "Personajes": [
    "Spider-Man", "Batman", "Shrek", "Cenicienta",
    "Homero Simpson", "Goku", "Pikachu", "Elsa"
  ]
};

const TIEMPOS = [30, 45, 60, 75, 90, 105, 120];

let categoriasElegidas = new Set(["Películas"]);
let modoAleatorio = false;
let duracionElegida = 60;

let mazo = [];
let puntos = 0;
let tiempoRestante = 60;
let timerId = null;
let jugando = false;
let bloqueado = false;
let avisoCerradoManualmente = false;

// Control anti-sensibilidad excesiva
let gestoPendiente = null; // "arriba" | "abajo" | null
let tiempoInicioGesto = 0;
let esperandoNeutro = false;

const elCats = document.getElementById("contenedor-categorias");
const elTiempos = document.getElementById("contenedor-tiempos");
const btnAleatorio = document.getElementById("btn-aleatorio");
const elPalabra = document.getElementById("palabra-actual");
const elCategoria = document.getElementById("categoria-activa");
const elTimer = document.getElementById("timer");
const elPuntos = document.getElementById("puntos");
const elPistaSensor = document.getElementById("pista-sensor");
const avisoRotar = document.getElementById("aviso-rotar");

const pantallas = {
  inicio: document.getElementById("pantalla-inicio"),
  juego: document.getElementById("pantalla-juego"),
  fin: document.getElementById("pantalla-fin")
};

function irAPantalla(nombre) {
  Object.values(pantallas).forEach(p => p.classList.remove("activa"));
  pantallas[nombre].classList.add("activa");
}

function verificarOrientacion() {
  if (avisoCerradoManualmente) return;
  const esHorizontal = window.innerWidth > window.innerHeight;
  avisoRotar.classList.toggle("visible", !esHorizontal);
}

document.getElementById("btn-cerrar-aviso").addEventListener("click", () => {
  avisoCerradoManualmente = true;
  avisoRotar.classList.remove("visible");
});

window.addEventListener("resize", verificarOrientacion);
window.addEventListener("orientationchange", verificarOrientacion);

async function intentarBloquearHorizontal() {
  try {
    if (screen.orientation && typeof screen.orientation.lock === "function") {
      await screen.orientation.lock("landscape");
    }
  } catch (_) {
    // Muchos navegadores bloquean el lock si no está en fullscreen; es normal.
  }
}

function renderizarMenu() {
  elCats.innerHTML = "";
  Object.keys(BANCO_CATEGORIAS).forEach(cat => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.textContent = cat;

    if (!modoAleatorio && categoriasElegidas.has(cat)) {
      btn.classList.add("activa");
    }

    btn.addEventListener("click", () => {
      modoAleatorio = false;
      btnAleatorio.classList.remove("activo");

      if (categoriasElegidas.has(cat)) {
        if (categoriasElegidas.size > 1) {
          categoriasElegidas.delete(cat);
        }
      } else {
        categoriasElegidas.add(cat);
      }
      renderizarMenu();
    });

    elCats.appendChild(btn);
  });

  elTiempos.innerHTML = "";
  TIEMPOS.forEach(seg => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-tiempo";
    btn.textContent = `${seg}s`;

    if (duracionElegida === seg) {
      btn.classList.add("activo");
    }

    btn.addEventListener("click", () => {
      duracionElegida = seg;
      renderizarMenu();
    });

    elTiempos.appendChild(btn);
  });
}

btnAleatorio.addEventListener("click", () => {
  modoAleatorio = !modoAleatorio;
  btnAleatorio.classList.toggle("activo", modoAleatorio);
  renderizarMenu();
});

function armarMazo() {
  const todas = Object.keys(BANCO_CATEGORIAS);
  let seleccion;

  if (modoAleatorio) {
    const barajadas = [...todas].sort(() => Math.random() - 0.5);
    const cant = Math.floor(Math.random() * 4) + 3;
    seleccion = barajadas.slice(0, cant);
  } else {
    seleccion = Array.from(categoriasElegidas);
  }

  const cartas = [];
  seleccion.forEach(cat => {
    BANCO_CATEGORIAS[cat].forEach(palabra => {
      cartas.push({ categoria: cat, palabra });
    });
  });

  return cartas.sort(() => Math.random() - 0.5);
}

async function solicitarPermisoGiroscopio() {
  if (
    typeof DeviceOrientationEvent !== "undefined" &&
    typeof DeviceOrientationEvent.requestPermission === "function"
  ) {
    try {
      await DeviceOrientationEvent.requestPermission();
    } catch (_) {}
  }
}

document.getElementById("btn-iniciar").addEventListener("click", async () => {
  await intentarBloquearHorizontal();
  await solicitarPermisoGiroscopio();
  iniciarRonda();
});

document.getElementById("btn-reiniciar").addEventListener("click", () => {
  jugando = false;
  clearInterval(timerId);
  document.body.className = "";
  irAPantalla("inicio");
});

document.getElementById("btn-acierto-manual").addEventListener("click", () => {
  resolverTurno(true);
});

document.getElementById("btn-pasar-manual").addEventListener("click", () => {
  resolverTurno(false);
});

function iniciarRonda() {
  mazo = armarMazo();
  puntos = 0;
  tiempoRestante = duracionElegida;
  jugando = true;
  bloqueado = false;
  esperandoNeutro = false;
  gestoPendiente = null;

  elPuntos.textContent = `Puntos: ${puntos}`;
  elTimer.textContent = `${tiempoRestante}s`;
  elPistaSensor.textContent = "Inclinar suave arriba/abajo o usar botones";
  document.body.className = "";

  irAPantalla("juego");
  siguientePalabra();

  clearInterval(timerId);
  timerId = setInterval(() => {
    tiempoRestante--;
    elTimer.textContent = `${tiempoRestante}s`;
    if (tiempoRestante <= 0) {
      finalizarRonda();
    }
  }, 1000);
}

function siguientePalabra() {
  if (mazo.length === 0) {
    mazo = armarMazo();
  }
  const carta = mazo.pop();
  elCategoria.textContent = carta.categoria;
  elPalabra.textContent = carta.palabra;
  document.body.className = "";
}

function resolverTurno(acerto) {
  if (!jugando || bloqueado) return;
  bloqueado = true;
  esperandoNeutro = true;
  gestoPendiente = null;

  if (acerto) {
    puntos++;
    elPuntos.textContent = `Puntos: ${puntos}`;
    document.body.className = "estado-correcto";
    elCategoria.textContent = "";
    elPalabra.textContent = "correcto";
  } else {
    document.body.className = "estado-pasar";
    elCategoria.textContent = "";
    elPalabra.textContent = "pasar";
  }

  // Menos de 1 segundo para pasar a la siguiente palabra
  setTimeout(() => {
    bloqueado = false;
    if (jugando) {
      siguientePalabra();
    }
  }, 750);
}

/*
  Detección con filtro anti-falsos disparos:
  En orientación horizontal en la frente, gamma suele estar cerca de ±90° cuando está derecho,
  y al inclinar hacia arriba o abajo baja hacia ~0°.
  Pedimos que el ángulo supere un umbral claro y se mantenga al menos 180ms.
*/
window.addEventListener("deviceorientation", (event) => {
  if (!jugando || bloqueado || event.gamma === null) return;

  const gamma = event.gamma;
  const absGamma = Math.abs(gamma);

  // Zona neutra: teléfono bastante derecho en la frente
  if (absGamma > 62) {
    esperandoNeutro = false;
    gestoPendiente = null;
    return;
  }

  if (esperandoNeutro) return;

  // Umbral moderado: entre 28° y 55° (evita disparos por un mínimo temblor)
  let direccionActual = null;
  if (gamma < -28 && gamma > -60) {
    direccionActual = "arriba";
  } else if (gamma > 28 && gamma < 60) {
    direccionActual = "abajo";
  }

  if (!direccionActual) {
    gestoPendiente = null;
    return;
  }

  const ahora = performance.now();
  if (gestoPendiente !== direccionActual) {
    gestoPendiente = direccionActual;
    tiempoInicioGesto = ahora;
    return;
  }

  // Confirmar solo si sostuvo la inclinación al menos 180ms
  if (ahora - tiempoInicioGesto >= 180) {
    resolverTurno(direccionActual === "arriba");
  }
});

function finalizarRonda() {
  jugando = false;
  clearInterval(timerId);
  document.body.className = "";
  document.getElementById("puntaje-final").textContent = `Hiciste ${puntos} puntos`;
  irAPantalla("fin");
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

renderizarMenu();
verificarOrientacion();
