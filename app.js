const BANCO_CATEGORIAS = {
  "Películas": [
    "Titanic", "Avatar", "Barbie", "Shrek", "Frozen",
    "Coco", "Ratatouille", "Toy Story", "El Rey León", "Buscando a Nemo",
    "Harry Potter", "Jurassic Park", "El diario de la princesa", "Intensamente", "Up",
    "Cars", "Rápidos y Furiosos", "Spider-Man", "Batman", "Mi pobre angelito",
    "Los juegos del hambre", "Crepúsculo", "El señor de los anillos", "Volver al futuro", "Piratas del Caribe",
    "Charlie y la fábrica de chocolate", "La La Land", "Mamma Mia!", "El conjuro", "Coraline",
    "Enredados", "Moana", "El diablo viste a la moda", "Forrest Gump", "El Sexto Sentido",
    "Armageddon", "Matrix", "Star Wars", "El Padrino", "Relatos Salvajes",
    "El Secreto de sus Ojos", "Nueve Reinas", "Gladiador", "Interstellar", "Pulp Fiction",
    "El Club de la Pelea", "Los Increíbles", "La Era de Hielo", "Madagascar", "Kung Fu Panda",
    "WALL-E", "Parasite", "El Origen", "Cazafantasmas", "Indiana Jones",
    "Rocky", "Terminator", "Alien", "E.T.", "Duro de Matar",
    "Esperando la Carroza", "It", "Scream", "Scary Movie", "La Monja", "Annabelle",
    "El Exorcista", "Un lugar en silencio", "Pretty Woman", "10 cosas que odio de ti",
    "Notting Hill", "Orgullo y prejuicio", "Bajo la misma estrella", "Yo antes de ti",
    "27 bodas", "Legalmente rubia", "Si tuviera 30", "La propuesta", "El descanso",
    "500 días con ella", "Eterno resplandor de una mente sin recuerdos",
    "Buscando a Dory", "Monsters Inc.", "Monsters University", "Bichos", "Valiente",
    "Soul", "Mi vecino Totoro","Cómo entrenar a tu dragón", "Megamente",
    "Mi villano favorito", "Los Croods", "El Gato con Botas",
    "Lluvia de hamburguesas", "Hotel Transylvania", "Sing", "La vida secreta de tus mascotas",
    "Oppenheimer", "Joker", "El lobo de Wall Street", "Black Swan", "Una mente brillante",
    "El pianista", "La lista de Schindler", "La vida es bella", "El Niño del Pijama a Rayas",
    "La soceiedad de los poetas muertos", "Mujer Bonita", "El show de Truman",
    "¿Y dónde están las rubias?", "Una esposa de mentira", "Son como niños", "Zoolander", "Ted",
    "¿Qué pasó ayer?", "Un viernes de locos", "Juego de gemelas", "Matilda", "La máscara",
    "Misión Imposible", "Top Gun", "Avengers", "Iron Man",  "Black Panther", "Doctor Strange",
    "Deadpool", "Guardianes de la Galaxia", "Thor", "Capitán América", "Wonder Woman", "Aquaman",
    "Batman", "Spider-Man", "Venom", "Transformers", "King Kong", "Godzilla",
    "Dune", "El planeta de los simios", "Yo, robot", "Jurassic World", "Kill Bill", 
    "La odisea de los giles", "Metegol", "El robo del siglo", "Tiempo de valientes",
    "Argentina, 1985", "Relatos salvajes", "Mamá se fue de viaje", "Corazón de León",
    "John Wick", "Inseparables", "Gigantes de Acero", "Sr. y Sra. Smith", "Ad Astra"
  ],
  "Series": [
    "Friends", "Stranger Things", "Breaking Bad", "Game of Thrones", "The Walking Dead",
    "Merlina", "Los Simpson", "Grey's Anatomy", "The Big Bang Theory", "La casa de papel",
    "The Office", "Dark", "The Vampire Diaries", "Gossip Girl", "Modern Family",
    "Black Mirror", "The Crown", "Peaky Blinders", "Anne with an E", "Élite",
    "Rebelde", "Floricienta", "Casi Ángeles", "Los hechiceros de Waverly Place", "Hannah Montana",
    "Violetta", "The Last of Us", "The Mandalorian", "Doctor House", "Lupin",
    "One Piece", "El Juego del Calamar", "Rick y Morty", "El Eternauta", "Los Simuladores",
    "Casados con Hijos", "How I Met Your Mother", "Vikings", "El Chavo del 8", "Okupas"
  ],
  "Actores y actrices": [
   "Actores y actrices": [
    "Ricardo Darín", "Natalie Portman", "Tom Hanks", "Margot Robbie", "Leonardo DiCaprio",
    "Meryl Streep", "Pedro Pascal", "Guillermo Francella", "Brad Pitt", "Johnny Depp",
    "Zendaya", "Will Smith", "Robert Downey Jr.", "Scarlett Johansson", "Jim Carrey",
    "Adam Sandler", "Emma Stone", "Keanu Reeves", "Anne Hathaway", "Denzel Washington",
    "Joaquin Phoenix", "Jennifer Aniston", "Natalia Oreiro", "Angelina Jolie", "Tom Cruise",
    "Emma Watson", "Daniel Radcliffe", "Ryan Reynolds", "Ryan Gosling", "Julia Roberts",
    "Timothée Chalamet", "Chris Hemsworth", "Chris Evans", "Dwayne Johnson", "Jennifer Lawrence",
    "Hugh Jackman", "Diego Peretti", "Rodrigo de la Serna", "Robert De Niro", "Sandra Bullock",
    "Jason Momoa", "Adrián Suar", "Griselda Siciliani", "Bruce Willis", "Mel Gibson",
    "Al Pacino", "Morgan Freeman", "Harrison Ford", "Sylvester Stallone", "Arnold Schwarzenegger",
    "Nicolas Cage", "Hugh Grant", "Jake Gyllenhaal", "Matt Damon", "Ben Affleck",
    "Andrew Garfield", "Tobey Maguire", "Tom Holland", "Mark Ruffalo", "Chris Pratt", 
    "Antonio Banderas", "Eugenio Derbez", "Leonardo Sbaraglia",
    "Esteban Lamothe", "Nicolás Vázquez", "Benjamín Vicuña",
    "Cate Blanchett", "Nicole Kidman", "Charlize Theron", "Cameron Diaz",
    "Kate Winslet", "Helena Bonham Carter", "Emily Blunt", "Florence Pugh", "Anya Taylor-Joy",
    "Dakota Johnson", "Amanda Seyfried", "Whoopi Goldberg", "Jamie Lee Curtis", "Gal Gadot",
    "Érica Rivas", "Dolores Fonzi", "Carla Peterson", "Julieta Díaz", "Luisana Lopilato",
    "Lali Espósito", "Soledad Villamil", "Nancy Dupláa", "Moria Casán",
    "Luis Brandoni", "Oscar Martínez", "Luciano Castro", "Peter Lanzani", "Chino Darín",
    "Steve Carell", "Kevin Hart", "Jack Black", "Ben Stiller", "Eddie Murphy", "Danny DeVito",
    "Paul Mescal", "Austin Butler", "Jacob Elordi"
  ],
  "Música": [
    "Taylor Swift", "Shakira", "Michael Jackson", "Freddie Mercury", "Beyoncé",
    "Rihanna", "Lady Gaga", "Madonna", "Bruno Mars", "Ed Sheeran",
    "Dua Lipa", "Ariana Grande", "Justin Bieber", "Miley Cyrus", "Harry Styles",
    "Bad Bunny", "Lali Espósito", "Charly García", "Fito Páez", "Soda Stereo",
    "Los Redondos", "Tan Biónica", "Queen", "The Beatles", "Coldplay",
    "ABBA", "Metallica", "Nirvana", "AC/DC", "Gustavo Cerati", "The Cure", " Duran Duran", "A-ha",
    "Bon Jovi", "Tears for Fears", "Britney Spears", "Elton John", "Eminem", "Gorillaz",
    "Daft Punk", "Spinetta", "Divididos", "Catupecu Machu", "Babasónicos",
    "Miranda!", "Wos", "Trueno", "Nicki Nicole", "David Bowie", "Kiss", "Depeche Mode",
    "Sumo", "Virus", "Los Abuelos de la Nada", "Arctic Monkeys", "Pink Floyd",
    "Billie Eilish", "Alejandro Sanz", "Chayanne", "Andrés Calamaro", "Sandro", "Bersuit Vergarabat",
    "Las Pelotas", "Phill Collins", "Los Auténticos Decadentes", "Los Fabulosos Cadillacs", "Maná",
    "Enanitos Verdes", "Ricky Martin", "Radiohead", "Foo Fighters",
    "Red Hot Chili Peppers", "Green Day", "Linkin Park", "Oasis", "Gilda", "Los Nocheros",
    "U2", "The Rolling Stones", "Led Zeppelin", "Guns N' Roses", "María Becerra",
    "Emilia Mernes", "Tini", "Duki", "Paulo Londra", "Bizarrap", "Luciano Pereyra",
    "Tiago PZK", "Cazzu", "Rusherking", "Ráfaga", "Los Palmeras", "David Bisbal",
    "Karol G", "Rosalía", "J Balvin", "Ozuna", "Maluma", "Rodrigo", "Abel Pintos",
    "Daddy Yankee", "Selena Gomez", "Shawn Mendes", "Sabrina Carpenter", 
    "Chappell Roan", "Olivia Rodrigo", "The Weeknd", "Sia", "Adele"
  ],
  "Videojuegos": [
    "Minecraft", "Fortnite", "Roblox", "The Sims", "GTA",
    "Mario Bros", "Pokémon", "Among Us", "Call of Duty", "FIFA",
    "Just Dance", "Mortal Kombat", "Crash Bandicoot", "League of Legends", "Valorant",
    "Counter-Strike", "Resident Evil", "The Last of Us", "God of War", "Zelda",
    "Animal Crossing", "Stardew Valley", "Candy Crush", "Subway Surfers", "Plants vs. Zombies",
    "Pac-Man", "Tetris", "Overwatch", "Red Dead Redemption", "Rocket League",
    "Cuphead", "Hollow Knight", "Mario Kart", "Portal", "Clash Royale",
    "Street Fighter", "Sonic", "Halo", "Gears of War", "Apex Legends",
    "Angry Birds", "Temple Run", "Guitar Hero", "Assassin's Creed", "The Witcher",
    "Elden Ring", "Celeste", "Terraria", "Donkey Kong", "Kirby",
    "Mega Man", "Crash Team Racing"
  ],
  "Marcas": [
    "Nike", "Adidas", "Puma", "Reebok", "Apple",
    "Samsung", "Motorola", "Sony", "LG", "Coca-Cola",
    "Pepsi", "McDonald's", "Burger King", "Starbucks", "Netflix",
    "Disney", "LEGO", "Barbie", "Mattel", "Prada",
    "Chanel", "Shein", "Converse", "Vans", "New Balance",
    "Toyota", "Ferrari", "Mercedes-Benz", "Colgate", "Spotify",
    "Google", "PlayStation", "Nintendo", "Mercado Libre", "Quilmes",
    "Havanna", "IKEA", "Arcor", "Bagley", "Terrabusi",
    "La Serenísima", "Sancor", "Tramontina", "Brahma", "Fernet Branca",
    "Taragüí", "Rosamonte", "Faber-Castell", "Bic", "Levi's",
    "HP", "Dell", "Canon", "Whirlpool", "Nestlé"
  ],
  "Animales": [
    "Pingüino", "Delfín", "Camaleón", "Perro", "Gato",
    "León", "Tigre", "Elefante", "Jirafa", "Cebra",
    "Mono", "Gorila", "Oso", "Panda", "Koala",
    "Canguro", "Ballena", "Tiburón", "Pulpo", "Medusa",
    "Cocodrilo", "Tortuga", "Serpiente", "Águila", "Búho",
    "Flamenco", "Loro", "Caballo", "Vaca", "Cerdo",
    "Oveja", "Conejo", "Ardilla", "Murciélago", "Erizo",
    "Lechuza", "Carpincho", "Ornitorrinco", "Pavo real", "Oso polar",
    "Hornero", "Yaguareté", "Cóndor", "Camello", "Lobo",
    "Zorro", "Mapache", "Nutria", "Castor", "Leopardo",
    "Guepardo", "Hiena", "Foca", "Morsa", "Orca",
    "Caballito de mar", "Estrella de mar", "Halcón", "Tucán", "Iguana"
  ],
  "Deportes y deportistas": [
    "Fútbol", "Básquet", "Tenis", "Vóley", "Rugby",
    "Natación", "Atletismo", "Gimnasia artística", "Gimnasia rítmica", "Hockey",
    "Boxeo", "Karate", "Judo", "Esgrima", "Ciclismo",
    "Fórmula 1", "Surf", "Skate", "Patinaje artístico", "Golf",
    "Lionel Messi", "Cristiano Ronaldo", "Diego Maradona", "Ángel Di María", "LeBron James",
    "Michael Jordan", "Roger Federer", "Rafael Nadal", "Serena Williams", "Usain Bolt",
    "Simone Biles", "Manu Ginóbili", "Franco Colapinto", "Gabriela Sabatini", "Novak Djokovic",
    "Escalada", "Automovilismo", "Dibu Martínez", "Michael Phelps", "Luciana Aymar",
    "Ayrton Senna"
  ],
  "Países": [
    "Argentina", "Brasil", "Uruguay", "Chile", "Paraguay",
    "Bolivia", "Perú", "Ecuador", "Colombia", "Venezuela",
    "México", "Estados Unidos", "Canadá", "España", "Francia",
    "Italia", "Alemania", "Portugal", "Inglaterra", "Irlanda",
    "Noruega", "Suecia", "Finlandia", "Rusia", "China",
    "Japón", "Corea del Sur", "India", "Australia", "Nueva Zelanda",
    "Egipto", "Sudáfrica", "Grecia", "Turquía", "Islandia",
    "Suiza"
  ],
  "Sitios importantes/históricos": [
    "Torre Eiffel", "Coliseo Romano", "Gran Muralla China", "Machu Picchu", "Estatua de la Libertad",
    "Cristo Redentor", "Pirámides de Egipto", "Stonehenge", "Taj Mahal", "Acrópolis de Atenas",
    "Torre de Pisa", "Big Ben", "Palacio de Buckingham", "Museo del Louvre", "Notre Dame",
    "Monte Everest", "Cataratas del Iguazú", "Glaciar Perito Moreno", "Casa Rosada", "Cabildo de Buenos Aires",
    "Plaza de Mayo", "Teatro Colón", "Cordillera de los Andes", "Isla de Pascua", "Chichén Itzá",
    "Kremlin", "Torre de Tokio", "Ópera de Sídney", "Monte Rushmore", "Puente de Brooklyn",
    "Vaticano", "Petra", "Sagrada Familia"
  ],
  "Cosas del hogar": [
    "Lavarropas", "Heladera", "Microondas", "Horno", "Cocina",
    "Lavavajillas", "Aspiradora", "Plancha", "Televisor", "Ventilador",
    "Aire acondicionado", "Tostadora", "Licuadora", "Cafetera", "Pava eléctrica",
    "Batidora", "Secador de pelo", "Lámpara", "Almohada", "Colchón",
    "Sábana", "Manta", "Cortina", "Alfombra", "Espejo",
    "Perchero", "Placard", "Escritorio", "Silla", "Mesa",
    "Sofá", "Biblioteca", "Escoba", "Trapeador", "Tender",
    "Sillón", "Sartén", "Colador", "Control remoto", "Termo",
    "Mate"
  ],
  "Comidas": [
    "Pizza", "Hamburguesa", "Milanesa", "Empanadas", "Asado",
    "Locro", "Choripán", "Ñoquis", "Ravioles", "Lasagna",
    "Sushi", "Tacos", "Burritos", "Paella", "Ensalada César",
    "Papas fritas", "Puré", "Panqueques", "Waffles",
    "Helado", "Flan", "Brownie", "Chocotorta", "Alfajor",
    "Medialunas", "Facturas", "Donas", "Tarta de manzana", "Cheesecake",
    "Ramen", "Falafel", "Guiso de lentejas", "Fideos con Salsa", "Dulce de leche",
    "Pastel de papa", "Tiramisú", "Provoleta", "Arroz con leche", "Budín de pan",
    "Pastafrola", "Torta frita", "Chipá", "Polenta", "Canelones",
    "Sorrentinos", "Milanesa de pollo", "Bondiola", "Chivito", "Ceviche",
    "Guacamole", "Croissant", "Fondue",  "Yogur", "Smoothie", "Pochoclos",
    "Risotto", "Bruschetta", "Focaccia", "Hot dog/Pancho", "Nuggets", "Aros de cebolla",
    "Wrap", "Nachos", "Fajitas", "Arepa", "Hummus", "Kebab", "Tortilla de papas",
    "Macarons", "Crème brûlée", "Churros", "Mousse de chocolate", "Magdalenas", "Pretzel",
    "Crepe", "Fondue de chocolate", "Gelatina", "Tostado", "Granola"
  ],
  "Profesiones": [
    "Médico", "Enfermero", "Profesor", "Maestro", "Abogado",
    "Arquitecto", "Ingeniero", "Veterinario", "Psicólogo", "Periodista",
    "Actor", "Cantante", "Bailarín", "Músico", "Pintor",
    "Fotógrafo", "Cocinero", "Pastelero", "Panadero", "Bombero",
    "Policía", "Astronauta", "Piloto", "Astrónomo", "Biólogo",
    "Químico", "Programador", "Diseñador gráfico", "Diseñador de moda", "Electricista",
    "Mecánico", "Carpintero", "Albañil", "Periodista deportivo", "Director de cine",
    "Chef", "Detective", "Dentista", "Científico", "Peluquero",
    "Paleontólogo", "Geólogo", "Historiador", "Filósofo", "Matemático",
    "Físico", "Bioquímico", "Genetista", "Neurólogo", "Cirujano",
    "Farmacéutico", "Nutricionista", "Psiquiatra", "Odontólogo",
    "Juez", "Fiscal", "Contador", "Economista", "Banquero",
    "Empresario", "Vendedor", "Cajero", "Recepcionista", "Secretario",
    "Traductor", "Bibliotecario", "Político", "Embajador", "Marinero",
    "Azafata", "Taxista", "Colectivero", "Repartidor",
    "Plomero", "Gasista", "Cerrajero", "Vidriero",
    "Pintor", "Jardinero", "Agricultor", "Ganadero", "Apicultor", "Pescador", "Guardaparque",
    "Entrenador", "Árbitro", "Deportista", "Director técnico", "Instructor de yoga", "Salvavidas",
    "Modelo", "Maquillador", "Barbero", "Joyero", "Diseñador de interiores",
    "Escritor", "Guionista", "Editor", "Coreógrafo", "Locutor",
    "Meteorólogo", "Oceanógrafo", "Ecólogo", "Forense",
    "Catador de vinos", "Guía turístico", "Agente de viajes", "Organizador de eventos",
    "Masajista", "Tatuador"
  ],
"Personajes": [
    "Spider-Man", "Batman", "Superman", "Wonder Woman", "Iron Man",
    "Hulk", "Thor", "Capitán América", "Black Widow", "Elsa",
    "Anna", "Cenicienta", "Blancanieves", "Ariel", "Rapunzel",
    "Bella", "Moana", "Mérida", "Mulán", "Tiana",
    "Mickey Mouse", "Minnie Mouse", "Pato Donald", "Goofy", "Bob Esponja",
    "Patricio Estrella", "Homero Simpson", "Bart Simpson", "Shrek", "Fiona",
    "Burro", "Harry Potter", "Hermione Granger", "Darth Vader", "Pikachu",
    "Goku", "Mafalda", "Jack Sparrow", "Sherlock Holmes", "Woody",
    "Buzz Lightyear", "Barbie", "El Zorro", "Mario Bros", "Stitch",
    "Bugs Bunny", "Pato Lucas", "Tom", "Jerry", "Pluto",
    "Garfield", "Snoopy", "Charlie Brown", "Tortugas Ninja", "Power Rangers",
    "Winnie Pooh", "Deadpool", "Wolverine", "Loki",
    "Thanos", "Venom", "Joker", "Flash", "Aquaman", "Supergirl", "Superboy",
    "Lex Luthor", "Groot", "Aladdin", "Pocahontas", "Aurora",
    "Tinker Bell", "Vanellope", "Alicia", "Sombrerero Loco", "Reina de Corazones",
    "Cruella de Vil", "Maléfica", "Timón", "Pumba", "Dory",
    "Nemo", "Rayo McQueen", "Mate", "Remy", "WALL-E",
    "Mike Wazowski", "Sullivan", "Boo",
    "Russell (UP)", "Carl Fredricksen (UP)", "Flynn Rider", "Olaf", "Kristoff",
    "Bombón", "Burbuja", "Bellota", "Phineas", "Ferb",
    "Perry el Ornitorrinco", "Candace", "Cosmo", "Wanda", "Peppa Pig", "Blue",
    "Dora la Exploradora", "Katniss Everdeen", "Peeta Mellark", "Ron Weasley", "Draco Malfoy",
    "Lord Voldemort", "Dobby", "Hagrid", "Gandalf", "Frodo",
    "Jack Skellington", "Sally", "Willy Wonka", "Gru", "Los Minions", "Marty McFly",
    "Doc Brown", "Indiana Jones", "Rocky Balboa", "Forrest Gump", "Jake Peralta",
    "Luigi", "Princesa Peach", "Sonic", "Pinocho", "Chandler", "Mónica Geller",
    "Peter Pan", "Wendy", "Drácula", "Frankenstein", "El Principito",
    "Matilda", "Mary Poppins", "Tarzán", "Robin Hood", "El Gato con Botas"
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
