const form = document.getElementById('form');
const input = document.getElementById('input');
const lista = document.getElementById('lista');
const contador = document.getElementById('contador');

let tareas = JSON.parse(localStorage.getItem('tareas') || '[]');

function guardar() { localStorage.setItem('tareas', JSON.stringify(tareas)); }

function pintar() {
  lista.innerHTML = '';
  tareas.forEach((t, i) => {
    const li = document.createElement('li');
    if (t.hecha) li.className = 'hecha';
    const span = document.createElement('span');
    span.textContent = t.texto;
    span.onclick = () => { t.hecha = !t.hecha; guardar(); pintar(); };
    const borrar = document.createElement('button');
    borrar.textContent = '✕';
    borrar.onclick = () => { tareas.splice(i, 1); guardar(); pintar(); };
    li.append(span, borrar);
    lista.append(li);
  });
  const pendientes = tareas.filter(t => !t.hecha).length;
  contador.textContent = tareas.length ? `${pendientes} pendiente(s) de ${tareas.length}` : 'No hay tareas todavía.';
}

form.onsubmit = e => {
  e.preventDefault();
  tareas.push({ texto: input.value.trim(), hecha: false });
  input.value = '';
  guardar(); pintar();
};

pintar();
