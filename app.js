const BANCO_CATEGORIAS = {
  "Películas": [
    "El Sexto Sentido", "Armageddon", "Titanic", "Matrix",
    "Toy Story", "Jurassic Park", "El Rey León", "Forrest Gump",
    "Harry Potter", "Star Wars", "Volver al Futuro", "Shrek",
    "El Padrino", "Avatar", "Intensamente", "El Señor de los Anillos",
    "Coco", "Relatos Salvajes", "El Secreto de sus Ojos", "Nueve Reinas",
    "Mi Pobre Angelito", "Piratas del Caribe", "Frozen", "Buscando a Nemo"
  ],
  "Series": [
    "Stranger Things", "Breaking Bad", "Los Simpsons", "Friends",
    "Game of Thrones", "The Office", "Dark", "El Juego del Calamar",
    "La Casa de Papel", "Black Mirror", "Rick y Morty", "El Eternauta",
    "Los Simuladores", "Casados con Hijos", "Merlina", "Peaky Blinders",
    "The Last of Us", "Grey's Anatomy", "How I Met Your Mother", "Vikings",
    "Modern Family", "El Chavo del 8", "Okupas", "Bridgerton"
  ],
  "Actores y actrices": [
    "Ricardo Darín", "Haley Joel Osment", "Natalie Portman", "Tom Hanks",
    "Margot Robbie", "Leonardo DiCaprio", "Meryl Streep", "Pedro Pascal",
    "Guillermo Francella", "Brad Pitt", "Johnny Depp", "Zendaya",
    "Will Smith", "Robert Downey Jr.", "Scarlett Johansson", "Jim Carrey",
    "Adam Sandler", "Emma Stone", "Keanu Reeves", "Anne Hathaway",
    "Denzel Washington", "Joaquin Phoenix", "Jennifer Aniston", "Natalia Oreiro"
  ],
  "Música e instrumentos": [
    "Charly García", "Queen", "Gustavo Cerati", "The Beatles",
    "Daft Punk", "Spinetta", "Coldplay", "Fito Páez",
    "Soda Stereo", "Taylor Swift", "Freddie Mercury", "Michael Jackson",
    "Bizarrap", "Shakira", "Bad Bunny", "Guitarra eléctrica",
    "Batería", "Piano", "Violín", "Saxofón",
    "Bajo", "Flauta traversa", "Acordeón", "Trompeta"
  ],
  "Videojuegos": [
    "Minecraft", "FIFA", "GTA", "Mario Kart",
    "Zelda", "Tetris", "Among Us", "Portal",
    "Fortnite", "League of Legends", "Counter-Strike", "Pac-Man",
    "The Sims", "God of War", "Roblox", "Clash Royale",
    "Pokémon", "Mortal Kombat", "Street Fighter", "Sonic",
    "Crash Bandicoot", "Call of Duty", "Red Dead Redemption", "Candy Crush"
  ],
  "Marcas": [
    "Nike", "Coca-Cola", "Apple", "Samsung",
    "LEGO", "Adidas", "Sony", "Guaymallén",
    "McDonald's", "Netflix", "Spotify", "Google",
    "PlayStation", "Nintendo", "Mercado Libre", "Quilmes",
    "Havanna", "Ferrari", "IKEA", "Zara",
    "Starbucks", "Pepsi", "Toyota", "Disney"
  ],
  "Animales": [
    "Pingüino", "Delfín", "Camaleón",
    "Canguro", "Lechuza", "Pulpo", "Carpincho",
    "Jirafa", "Elefante", "Ornitorrinco", "Flamenco",
    "Koala", "Tiburón", "Murciélago", "Cocodrilo",
    "Pavo real", "Oso polar", "Erizo", "Hornero",
    "Yaguareté", "Cóndor", "Panda", "Camello"
  ],
  "Deportes y deportistas": [
    "Fútbol", "Natación", "Básquet", "Tenis",
    "Vóley", "Atletismo", "Ciclismo", "Escalada",
    "Rugby", "Boxeo", "Hockey", "Automovilismo",
    "Lionel Messi", "Manu Ginóbili", "Emiliano Martínez", "Serena Williams",
    "Michael Phelps", "Usain Bolt", "Luciana Aymar", "Ayrton Senna",
    "Diego Maradona", "Roger Federer", "Rafael Nadal", "Franco Colapinto"
  ],
  "Países": [
    "Argentina", "Japón", "Italia", "Canadá",
    "Brasil", "Egipto", "Islandia", "Australia",
    "Francia", "España", "México", "Alemania",
    "India", "China", "Grecia", "Noruega",
    "Perú", "Chile", "Uruguay", "Corea del Sur",
    "Sudáfrica", "Inglaterra", "Suiza", "Tailandia"
  ],
  "Sitios importantes/históricos": [
    "Machu Picchu", "Coliseo Romano", "Muralla China", "Torre Eiffel",
    "Pirámides de Egipto", "Stonehenge", "Acrópolis", "Cabildo",
    "Estatua de la Libertad", "Cataratas del Iguazú", "Glaciar Perito Moreno", "Cristo Redentor",
    "Taj Mahal", "Obelisco", "Casa Rosada", "Chichén Itzá",
    "Big Ben", "Monte Everest", "La Bombonera", "Catedral de Notre Dame",
    "Torre de Pisa", "Teatro Colón", "Petra", "Sagrada Familia"
  ],
  "Cosas del hogar": [
    "Lavarropas", "Cocina", "Heladera", "Microondas",
    "Tostadora", "Aspiradora", "Lámpara", "Licuadora",
    "Pava eléctrica", "Televisor", "Ventilador", "Aire acondicionado",
    "Sillón", "Espejo", "Almohada", "Sartén",
    "Colador", "Escoba", "Plancha", "Secador de pelo",
    "Control remoto", "Cafetera", "Termo", "Mate"
  ],
  "Comidas": [
    "Empanadas", "Milanesa a la napolitana", "Locro", "Pizza",
    "Sushi", "Chocotorta", "Tacos", "Fideos con tuco",
    "Asado", "Choripán", "Dulce de leche", "Alfajor",
    "Hamburguesa", "Papas fritas", "Helado", "Medialunas",
    "Pastel de papa", "Ñoquis", "Ramen", "Paella",
    "Panqueques", "Flan con dulce de leche", "Tiramisú", "Provoleta"
  ],
  "Profesiones": [
    "Bombero", "Astronauta", "Arquitecto", "Médico",
    "Chef", "Piloto", "Fotógrafo", "Ingeniero",
    "Veterinario", "Maestro", "Detective", "Abogado",
    "Carpintero", "Dentista", "Científico", "Periodista",
    "Electricista", "Peluquero", "Actor", "Músico",
    "Psicólogo", "Programador", "Panadero", "Arqueólogo"
  ],
  "Personajes": [
    "Spider-Man", "Batman", "Shrek", "Cenicienta",
    "Homero Simpson", "Goku", "Pikachu", "Elsa",
    "Harry Potter", "Darth Vader", "Mafalda", "Jack Sparrow",
    "Wonder Woman", "Iron Man", "Sherlock Holmes", "Bob Esponja",
    "Toy Story Woody", "Buzz Lightyear", "Scooby-Doo", "Barbie",
    "Superman", "El Zorro", "Mario Bros", "Stitch"
  ]
};

const TIEMPOS = [30, 45, 60, 75, 90, 105, 120];

let categoriasElegidas = new Set(["Películas"]);
let modoAleatorio = false;
let duracionElegida = 60;

let mazo = [];
let tarjetaActual = null;
let historialRonda = []; // { palabra, categoria, acerto }
let puntos = 0;
let tiempoRestante = 60;
let timerId = null;
let jugando = false;
let pausado = false;
let bloqueado = false;

// Control de toque y swipe
let touchStartX = 0;
let touchStartY = 0;
let touchInicioTiempo = 0;

let elCats, elTiempos, btnAleatorio, elPalabra, elCategoria, elTimer, elPuntos;
let btnPausa, btnReanudar, btnSalir, overlayPausa, zonaGestos, listaResumen, pantallas;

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

function iniciarTimer() {
  clearInterval(timerId);
  timerId = setInterval(() => {
    if (!jugando || pausado) return;
    tiempoRestante--;
    elTimer.textContent = `${tiempoRestante}s`;
    if (tiempoRestante <= 0) {
      finalizarRonda();
    }
  }, 1000);
}

function iniciarRonda() {
  mazo = armarMazo();
  historialRonda = [];
  tarjetaActual = null;
  puntos = 0;
  tiempoRestante = duracionElegida;
  jugando = true;
  pausado = false;
  bloqueado = false;

  elPuntos.textContent = `Puntos: ${puntos}`;
  elTimer.textContent = `${tiempoRestante}s`;
  btnPausa.textContent = "Pausar";
  overlayPausa.classList.remove("visible");
  document.body.className = "";

  irAPantalla("juego");
  siguientePalabra();
  iniciarTimer();
}

function alternarPausa() {
  if (!jugando || bloqueado) return;
  pausado = !pausado;
  overlayPausa.classList.toggle("visible", pausado);
  btnPausa.textContent = pausado ? "Reanudar" : "Pausar";
}

function salirRonda() {
  if (!jugando) return;
  jugando = false;
  pausado = false;
  bloqueado = false;
  clearInterval(timerId);
  overlayPausa.classList.remove("visible");
  document.body.className = "";
  irAPantalla("inicio");
}

function siguientePalabra() {
  if (mazo.length === 0) {
    mazo = armarMazo();
  }
  tarjetaActual = mazo.pop();
  elCategoria.textContent = tarjetaActual.categoria;
  elPalabra.textContent = tarjetaActual.palabra;
  elPalabra.style.transform = "";
  elPalabra.style.opacity = "1";
  document.body.className = "";
}

function resolverTurno(acerto) {
  if (!jugando || pausado || bloqueado || !tarjetaActual) return;
  bloqueado = true;

  historialRonda.push({
    palabra: tarjetaActual.palabra,
    categoria: tarjetaActual.categoria,
    acerto
  });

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

  elPalabra.style.transform = "";
  elPalabra.style.opacity = "1";

  setTimeout(() => {
    bloqueado = false;
    if (jugando && !pausado) {
      siguientePalabra();
    }
  }, 650);
}

function renderizarResumen() {
  document.getElementById("puntaje-final").textContent = `Puntuación final: ${puntos}`;
  listaResumen.innerHTML = "";

  if (historialRonda.length === 0) {
    const vacio = document.createElement("li");
    vacio.className = "resumen-vacio";
    vacio.textContent = "No se jugaron palabras en esta ronda.";
    listaResumen.appendChild(vacio);
    return;
  }

  historialRonda.forEach((item, idx) => {
    const li = document.createElement("li");
    li.className = "item-resumen";

    const izq = document.createElement("div");
    izq.className = "item-resumen-izq";

    const num = document.createElement("span");
    num.className = "item-orden";
    num.textContent = `${idx + 1}.`;

    const pal = document.createElement("span");
    pal.className = "item-palabra";
    pal.textContent = item.palabra;

    izq.appendChild(num);
    izq.appendChild(pal);

    const marca = document.createElement("span");
    marca.className = `icono-estado ${item.acerto ? "bien" : "mal"}`;
    marca.textContent = item.acerto ? "✓" : "✗";

    li.appendChild(izq);
    li.appendChild(marca);
    listaResumen.appendChild(li);
  });
}

function finalizarRonda() {
  jugando = false;
  pausado = false;
  bloqueado = false;
  clearInterval(timerId);
  overlayPausa.classList.remove("visible");
  document.body.className = "";
  renderizarResumen();
  irAPantalla("fin");
}

function configurarGestos() {
  zonaGestos.addEventListener("touchstart", (e) => {
    if (!jugando || pausado || bloqueado) return;
    if (e.target.closest("button")) return;
    const t = e.touches[0];
    touchStartX = t.clientX;
    touchStartY = t.clientY;
    touchInicioTiempo = performance.now();
  }, { passive: true });

  zonaGestos.addEventListener("touchmove", (e) => {
    if (!jugando || pausado || bloqueado) return;
    if (e.target.closest("button")) return;
    const t = e.touches[0];
    const dx = t.clientX - touchStartX;
    const dy = t.clientY - touchStartY;

    if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
      elPalabra.style.transform = `translate(${dx * 0.25}px, ${dy * 0.25}px)`;
      elPalabra.style.opacity = "0.85";
    }
  }, { passive: true });

  zonaGestos.addEventListener("touchend", (e) => {
    if (!jugando || pausado || bloqueado) return;
    if (e.target.closest("button")) return;

    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartX;
    const dy = t.clientY - touchStartY;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);
    const umbralSwipe = 45;

    elPalabra.style.transform = "";
    elPalabra.style.opacity = "1";

    if (absY >= umbralSwipe && absY > absX) {
      if (dy < 0) {
        resolverTurno(true);
      } else {
        resolverTurno(false);
      }
      return;
    }

    if (absX >= umbralSwipe && absX >= absY) {
      if (dx < 0) {
        resolverTurno(true);
      } else {
        resolverTurno(false);
      }
      return;
    }

    const duracionToque = performance.now() - touchInicioTiempo;
    if (duracionToque < 400 && absX < 25 && absY < 25) {
      const ancho = zonaGestos.clientWidth || window.innerWidth;
      if (t.clientX < ancho / 2) {
        resolverTurno(true);
      } else {
        resolverTurno(false);
      }
    }
  });
}

function inicializarApp() {
  elCats = document.getElementById("contenedor-categorias");
  elTiempos = document.getElementById("contenedor-tiempos");
  btnAleatorio = document.getElementById("btn-aleatorio");
  elPalabra = document.getElementById("palabra-actual");
  elCategoria = document.getElementById("categoria-activa");
  elTimer = document.getElementById("timer");
  elPuntos = document.getElementById("puntos");
  btnPausa = document.getElementById("btn-pausa");
  btnReanudar = document.getElementById("btn-reanudar");
  btnSalir = document.getElementById("btn-salir");
  overlayPausa = document.getElementById("overlay-pausa");
  zonaGestos = document.getElementById("zona-gestos");
  listaResumen = document.getElementById("lista-resumen");

  pantallas = {
    inicio: document.getElementById("pantalla-inicio"),
    juego: document.getElementById("pantalla-juego"),
    fin: document.getElementById("pantalla-fin")
  };

  btnAleatorio.addEventListener("click", () => {
    modoAleatorio = !modoAleatorio;
    btnAleatorio.classList.toggle("activo", modoAleatorio);
    renderizarMenu();
  });

  document.getElementById("btn-iniciar").addEventListener("click", iniciarRonda);
  document.getElementById("btn-reiniciar").addEventListener("click", () => {
    irAPantalla("inicio");
  });

  btnPausa.addEventListener("click", alternarPausa);
  btnReanudar.addEventListener("click", alternarPausa);
  btnSalir.addEventListener("click", salirRonda);

  configurarGestos();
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
