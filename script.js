// ============================= UTILIDADES ============================
const $ = id => document.getElementById(id);
const crear = (etiqueta, props = {}, ...hijos) => {
  const el = Object.assign(document.createElement(etiqueta), props);
  el.append(...hijos);
  return el;
};
// Acepta 'foto.jpg' o 'assets/fotos/foto.jpg'
const ruta = (carpeta, f) => f.startsWith('assets/') ? f : 'assets/' + carpeta + '/' + f;
const botones = (anterior, siguiente) => crear('p', {},
  crear('button', { textContent: '‹ Anterior', onclick: anterior }), ' ',
  crear('button', { textContent: 'Siguiente ›', onclick: siguiente }));

const album = $('carrusel');
const caja = $('videos');

// ========================= CONTENIDO DE AMIGOS =======================
function agregarAmigo(a) {
  // Fotos
  (a.fotos || []).forEach(foto => {
    const img = crear('img', { src: ruta('fotos', foto), alt: '' });
    img.dataset.nombre = a.nombre;
    album.append(img);
  });

  // Cartas
  if (a.carta) {
    const sobre = crear('button', { className: 'sobre' },
      crear('span', { className: 'sello', textContent: a.nombre[0] }), 'De ' + a.nombre);
    sobre.style.setProperty('--giro', (Math.random() * 14 - 7) + 'deg');
    sobre.onclick = () => {
      $('carta-texto').textContent = 'Querida Aylin:\n\n' + a.carta + '\n\n' + a.nombre;
      $('carta').showModal();
    };
    $('escritorio').append(sobre);
  }

  // Canciones
  (a.canciones || []).forEach(c => $('lista-canciones').append(crear('li', {},
    crear('div', { textContent: (c.titulo || 'Una canción') + ', de parte de ' + a.nombre }),
    crear('audio', { controls: true, preload: 'none', src: ruta('musica', c.archivo || c) }))));

  // Videos (sin sonido)
  (a.videos || []).forEach(v => caja.append(crear('figure', {},
    crear('video', { controls: true, muted: true, preload: 'none', playsInline: true, src: ruta('videos', v) }),
    crear('figcaption', { textContent: a.nombre }))));

  // Razones
  (a.razones || []).forEach(razon => {
    const t = crear('button', { className: 'razon', textContent: '🎀' });
    t.onclick = () => {
      const abierta = t.classList.toggle('volteada');
      t.textContent = abierta ? razon + ' (' + a.nombre + ')' : '🎀';
    };
    $('tarjetas').append(t);
  });

  // Firmas
  $('firmas').append(crear('span', { textContent: a.nombre }));
}

// Solo si cada amigo tiene su propio archivo
function cargarAmigos(nombres) {
  nombres.forEach(n => document.body.append(
    crear('script', { src: 'amigos/' + n + '.js', async: false })));
}

// =============================== CARTAS ==============================
$('cerrar').onclick = () => $('carta').close();

// ========================== CARRUSEL DE FOTOS ========================
let actual = 0, reloj;
const pie = crear('figcaption');

function mostrar(n) {
  const fotos = album.children;
  if (!fotos.length) return;
  fotos[actual].classList.remove('activa');
  actual = (n + fotos.length) % fotos.length;
  fotos[actual].classList.add('activa');
  pie.textContent = fotos[actual].dataset.nombre;
  clearInterval(reloj);
  reloj = setInterval(() => mostrar(actual + 1), 4000);
}

const columna = crear('div', { className: 'columna-fotos' });
album.before(columna);
columna.append(
  crear('figure', { id: 'cuadro-fotos' }, album, pie),
  botones(() => mostrar(actual - 1), () => mostrar(actual + 1)));

// ========================== CARRUSEL DE VIDEOS =======================
// Carga completo solo el video visible y el siguiente
function precargar() {
  caja.querySelectorAll('video').forEach((v, i) => v.preload = i < 2 ? 'auto' : 'none');
}

function pasar(atras) {
  if (caja.children.length < 2) return;
  caja.querySelectorAll('video').forEach(v => v.pause());
  atras ? caja.prepend(caja.lastElementChild) : caja.append(caja.firstElementChild);
  precargar();
}

caja.addEventListener('ended', () => {
  if (caja.children.length < 2) return;
  pasar();
  caja.querySelector('video').play().catch(() => {});
}, true);
caja.after(botones(() => pasar(true), () => pasar()));

// =========================== MÚSICA DE FONDO =========================
const VOLUMEN = 0.4;
const fondo = new Audio('assets/musica/Fondo.mpeg');
fondo.loop = true;
let quiereMusica = true, fundido;

const boton = crear('button', { id: 'boton-musica', textContent: '♫ Música' });
document.body.append(boton);

const hayCancion = () => [...document.querySelectorAll('audio')].some(a => !a.paused);

function sonar() {
  if (!quiereMusica || hayCancion() || !fondo.paused) return;
  fondo.volume = 0;
  fondo.play().then(() => {
    clearInterval(fundido);
    fundido = setInterval(() => {
      fondo.volume = Math.min(VOLUMEN, fondo.volume + 0.02);
      if (fondo.volume >= VOLUMEN) clearInterval(fundido);
    }, 200);
  }).catch(() => {});
}

boton.onclick = () => {
  quiereMusica = fondo.paused;
  quiereMusica ? sonar() : fondo.pause();
};

// Intenta al abrir y, si está bloqueado, con el primer toque o tecla
sonar();
['click', 'keydown', 'touchend'].forEach(evento => document.addEventListener(evento, e => {
  if (e.target !== boton) sonar();
}));

// Una sola canción a la vez, y el fondo calla mientras suena
document.addEventListener('play', e => {
  if (e.target.tagName !== 'AUDIO') return;
  document.querySelectorAll('audio').forEach(a => a !== e.target && a.pause());
  fondo.pause();
}, true);
['pause', 'ended'].forEach(evento => document.addEventListener(evento, e => {
  if (e.target.tagName === 'AUDIO') setTimeout(sonar, 200);
}, true));

// ========================= MEZCLAR Y ARRANCAR ========================
function mezclar(contenedor) {
  const items = [...contenedor.children];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  contenedor.append(...items);
}

// Se ejecuta cuando ya cargó todo lo de tus amigos
window.addEventListener('load', () => {
  [album, caja, $('lista-canciones')].forEach(mezclar);
  mostrar(0);
  precargar();
});