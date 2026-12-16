// agarra las tarjetas que se cargaron en window.TARJETAS y las dibuja en el grid
const grid = document.getElementById('teamGrid');
const contador = document.getElementById('contadorIntegrantes');
const lista = Array.isArray(window.TARJETAS) ? window.TARJETAS : [];

if (grid) {
  lista.forEach((persona) => {
    const card = document.createElement('article');
    card.className = persona.esPM ? 'integrante integrante--pm' : 'integrante';
    if (persona.clase) card.classList.add(persona.clase);
    
    const avatar = document.createElement('div');
    avatar.className = 'avatar';
    avatar.textContent = persona.avatar || '👤';

    const nombre = document.createElement('h3');
    nombre.textContent = persona.nombre || 'Sin nombre';

    const rol = document.createElement('span');
    rol.className = 'rol';
    rol.textContent = persona.rol || 'Integrante';

    const desc = document.createElement('p');
    desc.textContent = persona.descripcion || '';

    card.append(avatar, nombre, rol, desc);
    grid.appendChild(card);
  });
}

// actualiza el contador de integrantes arriba del grid
if (contador) {
  const total = lista.length;
  contador.textContent = `${total} ${total === 1 ? 'integrante' : 'integrantes'}`;
}

// boton de saludo, pueden cambiar el texto o hacer otra cosa
const saludoBtn = document.getElementById('saludoBtn');
if (saludoBtn) {
  saludoBtn.addEventListener('click', () => {
    alert('¡Bienvenidos a la página de nuestro equipo! 🚀');
  });
}
