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

const TIEMPOS_DISPONIBLES = [30, 45, 60, 75, 90, 105, 120];

let categoriasSeleccionadas = new Set(["Películas"]);
let modoAleatorio = false;
let duracionElegida = 60;

let mazoRonda = [];
let puntos = 0;
let tiempoRestante = 60;
let intervaloTimer = null;
let juegoActivo = false;
let bloqueadoPorMovimiento = false;

const elCats = document.getElementById("contenedor-categorias");
const elTiempos = document.getElementById("contenedor-tiempos");
const btnAleatorio = document.getElementById("btn-aleatorio");
const elPalabra = document.getElementById("palabra-actual");
const elCategoriaActiva = document.getElementById("categoria-activa");
const elTimer = document.getElementById("timer");
const elPuntos = document.getElementById("puntos");

const pantallas = {
  inicio: document.getElementById("pantalla-inicio"),
  juego: document.getElementById("pantalla-juego"),
  fin: document.getElementById("pantalla-fin")
};

function mostrarPantalla(nombre) {
  Object.values(pantallas).forEach(p => p.classList.remove("activa"));
  pantallas[nombre].classList.add("activa");
}

function renderizarConfiguracion() {
  elCats.innerHTML = "";
  Object.keys(BANCO_CATEGORIAS).forEach(nombreCat => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip-cat";
    btn.textContent = nombreCat;

    if (!modoAleatorio && categoriasSeleccionadas.has(nombreCat)) {
      btn.classList.add("seleccionada");
    }

    btn.addEventListener("click", () => {
      modoAleatorio = false;
      btnAleatorio.classList.remove("activo");

      if (categoriasSeleccionadas.has(nombreCat)) {
        if (categoriasSeleccionadas.size > 1) {
          categoriasSeleccionadas.delete(nombreCat);
        }
      } else {
        categoriasSeleccionadas.add(nombreCat);
      }
      renderizarConfiguracion();
    });

    elCats.appendChild(btn);
  });

  elTiempos.innerHTML = "";
  TIEMPOS_DISPONIBLES.forEach(seg => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-tiempo";
    btn.textContent = `${seg}s`;

    if (duracionElegida === seg) {
      btn.classList.add("seleccionado");
    }

    btn.addEventListener("click", () => {
      duracionElegida = seg;
      renderizarConfiguracion();
    });

    elTiempos.appendChild(btn);
  });
}

btnAleatorio.addEventListener("click", () => {
  modoAleatorio = !modoAleatorio;
  btnAleatorio.classList.toggle("activo", modoAleatorio);
  renderizarConfiguracion();
});

function construirMazo() {
  const todasLasCats = Object.keys(BANCO_CATEGORIAS);
  let catsActivas;

  if (modoAleatorio) {
    // Mezcla todas las categorías y toma entre 3 y 6 al azar para la ronda
    const mezcladas = [...todasLasCats].sort(() => Math.random() - 0.5);
    const cantidad = Math.floor(Math.random() * 4) + 3;
    catsActivas = mezcladas.slice(0, cantidad);
  } else {
    catsActivas = Array.from(categoriasSeleccionadas);
  }

  const tarjetas = [];
  catsActivas.forEach(cat => {
    BANCO_CATEGORIAS[cat].forEach(palabra => {
      tarjetas.push({ categoria: cat, palabra });
    });
  });

  return tarjetas.sort(() => Math.random() - 0.5);
}

async function pedirPermisoSensoresSiHaceFalta() {
  if (
    typeof DeviceOrientationEvent !== "undefined" &&
    typeof DeviceOrientationEvent.requestPermission === "function"
  ) {
    try {
      const permiso = await DeviceOrientationEvent.requestPermission();
      if (permiso !== "granted") {
        alert("Activá el permiso de movimiento para detectar cuando inclinás el teléfono.");
      }
    } catch (err) {
      console.error(err);
    }
  }
}

document.getElementById("btn-iniciar").addEventListener("click", async () => {
  await pedirPermisoSensoresSiHaceFalta();
  iniciarRonda();
});

document.getElementById("btn-reiniciar").addEventListener("click", () => {
  juegoActivo = false;
  clearInterval(intervaloTimer);
  document.body.className = "";
  mostrarPantalla("inicio");
});

function iniciarRonda() {
  mazoRonda = construirMazo();
  puntos = 0;
  tiempoRestante = duracionElegida;
  juegoActivo = true;
  bloqueadoPorMovimiento = false;

  elPuntos.textContent = `Puntos: ${puntos}`;
  elTimer.textContent = `${tiempoRestante}s`;
  document.body.className = "";

  mostrarPantalla("juego");
  mostrarSiguienteTarjeta();

  clearInterval(intervaloTimer);
  intervaloTimer = setInterval(() => {
    tiempoRestante--;
    elTimer.textContent = `${tiempoRestante}s`;
    if (tiempoRestante <= 0) {
      terminarRonda();
    }
  }, 1000);
}

function mostrarSiguienteTarjeta() {
  if (mazoRonda.length === 0) {
    mazoRonda = construirMazo();
  }
  const actual = mazoRonda.pop();
  elCategoriaActiva.textContent = actual.categoria;
  elPalabra.textContent = actual.palabra;
  document.body.className = "";
}

function registrarRespuesta(acerto) {
  if (!juegoActivo || bloqueadoPorMovimiento) return;
  bloqueadoPorMovimiento = true;

  if (acerto) {
    puntos++;
    elPuntos.textContent = `Puntos: ${puntos}`;
    document.body.className = "acierto";
    elCategoriaActiva.textContent = "";
    elPalabra.textContent = "correcto";
  } else {
    document.body.className = "paso";
    elCategoriaActiva.textContent = "";
    elPalabra.textContent = "pasar";
  }

  // Espera 700ms (< 1 segundo) antes de mostrar la siguiente palabra
  setTimeout(() => {
    bloqueadoPorMovimiento = false;
    if (juegoActivo) {
      mostrarSiguienteTarjeta();
    }
  }, 700);
}

// Sensibilidad leve en orientación horizontal (eje gamma)
window.addEventListener("deviceorientation", (event) => {
  if (!juegoActivo || bloqueadoPorMovimiento || event.gamma === null) return;

  // En horizontal en la frente, gamma suele rondar ±90° y baja hacia 0° al inclinar
  if (event.gamma > -55 && event.gamma < -20) {
    registrarRespuesta(true);
  } else if (event.gamma > 20 && event.gamma < 55) {
    registrarRespuesta(false);
  }
});

function terminarRonda() {
  juegoActivo = false;
  clearInterval(intervaloTimer);
  document.body.className = "";
  document.getElementById("puntaje-final").textContent = `Hiciste ${puntos} puntos`;
  mostrarPantalla("fin");
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

renderizarConfiguracion();
