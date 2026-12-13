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

// Referencia neutral calibrada y suavizado de lectura
let muestraActual = null; // { beta, gamma }
let baseNeutra = null;    // { beta, gamma }
let inclinacionSuave = 0;
let esperandoNeutro = false;
let gestoCandidato = null; // "arriba" | "abajo" | null
let inicioCandidato = 0;

let elCats, elTiempos, btnAleatorio, elPalabra, elCategoria, elTimer, elPuntos, elPistaSensor, pantallas;

function irAPantalla(nombre) {
  if (!pantallas) return;
  Object.values(pantallas).forEach(p => p.classList.remove("activa"));
  pantallas[nombre].classList.add("activa");
}

function renderizarMenu() {
  if (!elCats || !elTiempos) return;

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

function calibrarCentroActual() {
  if (muestraActual) {
    baseNeutra = { beta: muestraActual.beta, gamma: muestraActual.gamma };
  } else {
    baseNeutra = null;
  }
  inclinacionSuave = 0;
  esperandoNeutro = false;
  gestoCandidato = null;
}

function iniciarRonda() {
  mazo = armarMazo();
  puntos = 0;
  tiempoRestante = duracionElegida;
  jugando = true;
  bloqueado = false;
  calibrarCentroActual();

  elPuntos.textContent = `Puntos: ${puntos}`;
  elTimer.textContent = `${tiempoRestante}s`;
  elPistaSensor.textContent = "Acomodá el celu en la frente y tocá para recalibrar si hace falta";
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
  gestoCandidato = null;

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

  setTimeout(() => {
    bloqueado = false;
    if (jugando) {
      siguientePalabra();
    }
  }, 750);
}

/*
  Calcula cuánto se inclinó el teléfono respecto a la posición neutral calibrada.
  En modo horizontal, inclinar hacia arriba/abajo modifica principalmente gamma o beta
  según el giro de pantalla; tomamos el desplazamiento angular más pronunciado y lo suavizamos.
*/
window.addEventListener("deviceorientation", (event) => {
  if (event.beta === null || event.gamma === null) return;
  muestraActual = { beta: event.beta, gamma: event.gamma };

  if (!jugando || bloqueado) return;

  if (!baseNeutra) {
    baseNeutra = { beta: event.beta, gamma: event.gamma };
    return;
  }

  const diffGamma = event.gamma - baseNeutra.gamma;
  const diffBeta = event.beta - baseNeutra.beta;

  // Elegimos el eje con mayor variación respecto al centro neutral
  const rawDelta = Math.abs(diffGamma) >= Math.abs(diffBeta) ? diffGamma : diffBeta;

  // Filtro exponencial suave para evitar lecturas erráticas
  inclinacionSuave = inclinacionSuave * 0.72 + rawDelta * 0.28;

  // Volvió cerca de la posición neutral: liberamos para el próximo gesto
  if (Math.abs(inclinacionSuave) < 14) {
    esperandoNeutro = false;
    gestoCandidato = null;
    return;
  }

  if (esperandoNeutro) return;

  // Umbral moderado (>= 26°) para que no dispare por un roce mínimo
  let candidato = null;
  if (inclinacionSuave <= -26) {
    candidato = "arriba";
  } else if (inclinacionSuave >= 26) {
    candidato = "abajo";
  }

  if (!candidato) {
    gestoCandidato = null;
    return;
  }

  const ahora = performance.now();
  if (gestoCandidato !== candidato) {
    gestoCandidato = candidato;
    inicioCandidato = ahora;
    return;
  }

  // Confirmar solo si mantuvo el movimiento al menos 220ms
  if (ahora - inicioCandidato >= 220) {
    resolverTurno(candidato === "arriba");
  }
});

function finalizarRonda() {
  jugando = false;
  clearInterval(timerId);
  document.body.className = "";
  document.getElementById("puntaje-final").textContent = `Hiciste ${puntos} puntos`;
  irAPantalla("fin");
}

function inicializarApp() {
  elCats = document.getElementById("contenedor-categorias");
  elTiempos = document.getElementById("contenedor-tiempos");
  btnAleatorio = document.getElementById("btn-aleatorio");
  elPalabra = document.getElementById("palabra-actual");
  elCategoria = document.getElementById("categoria-activa");
  elTimer = document.getElementById("timer");
  elPuntos = document.getElementById("puntos");
  elPistaSensor = document.getElementById("pista-sensor");

  pantallas = {
    inicio: document.getElementById("pantalla-inicio"),
    juego: document.getElementById("pantalla-juego"),
    fin: document.getElementById("pantalla-fin")
  };

  // Tocar el cartel de pista durante la ronda recalibra el centro por si acomodaste el celu
  elPistaSensor.addEventListener("click", () => {
    if (jugando) {
      calibrarCentroActual();
      elPistaSensor.textContent = "¡Posición recalibrada!";
      setTimeout(() => {
        if (jugando) {
          elPistaSensor.textContent = "Inclinar arriba/abajo o usar botones";
        }
      }, 900);
    }
  });

  btnAleatorio.addEventListener("click", () => {
    modoAleatorio = !modoAleatorio;
    btnAleatorio.classList.toggle("activo", modoAleatorio);
    renderizarMenu();
  });

  document.getElementById("btn-iniciar").addEventListener("click", async () => {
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

  renderizarMenu();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", inicializarApp);
} else {
  inicializarApp();
}
