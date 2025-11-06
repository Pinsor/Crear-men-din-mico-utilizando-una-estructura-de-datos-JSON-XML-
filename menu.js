// Estructura inicial del menú (puedes cargarla desde menu.json también)
let menuData = {
  "menu": [
    { "id": 1, "nombre": "Inicio", "enlace": "#inicio" },
    { "id": 2, "nombre": "Sobre Nosotros", "enlace": "#sobre-nosotros" },
    { 
      "id": 3, "nombre": "Servicios", "enlace": "#servicios",
      "submenus": [
        { "id": 31, "nombre": "Desarrollo Web", "enlace": "#web" },
        { "id": 32, "nombre": "Diseño Gráfico", "enlace": "#diseno" }
      ]
    },
    { "id": 4, "nombre": "Contacto", "enlace": "#contacto" }
  ]
};

const menuContainer = document.getElementById('menu-container');
const selectPadre = document.getElementById('padre');
const form = document.getElementById('menuForm');

// --- Función recursiva para construir el menú ---
function crearMenu(items) {
  const ul = document.createElement('ul');
  items.forEach(item => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.textContent = item.nombre;
    a.href = item.enlace;
    li.appendChild(a);

    // Submenús
    if (item.submenus && item.submenus.length > 0) {
      li.appendChild(crearMenu(item.submenus));
    }
    ul.appendChild(li);
  });
  return ul;
}

// --- Renderizar el menú ---
function renderizarMenu() {
  menuContainer.innerHTML = '';
  menuContainer.appendChild(crearMenu(menuData.menu));
  actualizarSelectPadre();
}

// --- Llenar el <select> con las opciones disponibles ---
function actualizarSelectPadre() {
  selectPadre.innerHTML = '<option value="">(Ninguno, nivel principal)</option>';
  
  function agregarOpciones(items, prefijo = '') {
    items.forEach(item => {
      const opcion = document.createElement('option');
      opcion.value = item.id;
      opcion.textContent = prefijo + item.nombre;
      selectPadre.appendChild(opcion);
      if (item.submenus) agregarOpciones(item.submenus, prefijo + '— ');
    });
  }
  agregarOpciones(menuData.menu);
}

// --- Agregar un nuevo elemento ---
form.addEventListener('submit', e => {
  e.preventDefault();
  const nombre = document.getElementById('nombre').value.trim();
  const enlace = document.getElementById('enlace').value.trim();
  const padre = document.getElementById('padre').value;

  if (!nombre || !enlace) {
    alert('Por favor, completa todos los campos.');
    return;
  }

  const nuevoItem = {
    id: Date.now(),
    nombre,
    enlace
  };

  if (padre) {
    const insertarEn = buscarItem(menuData.menu, parseInt(padre));
    if (!insertarEn.submenus) insertarEn.submenus = [];
    insertarEn.submenus.push(nuevoItem);
  } else {
    menuData.menu.push(nuevoItem);
  }

  form.reset();
  renderizarMenu();
});

// --- Buscar ítem por ID ---
function buscarItem(items, id) {
  for (const item of items) {
    if (item.id === id) return item;
    if (item.submenus) {
      const encontrado = buscarItem(item.submenus, id);
      if (encontrado) return encontrado;
    }
  }
  return null;
}

// --- Iniciar ---
renderizarMenu();
