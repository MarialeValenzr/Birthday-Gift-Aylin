// Lógica de la página. Para agregar contenido NO hace falta tocar este archivo (ver README.md).
const $ = id => document.getElementById(id);
const crear = (etiqueta, props = {}, ...hijos) => {
  const el = Object.assign(document.createElement(etiqueta), props);
  el.append(...hijos);
  return el;
};

// Cada archivo de la carpeta amigos/ llama a esta función
function agregarAmigo(a) {
  (a.fotos || []).forEach(foto => {
    const img = crear('img', { src: 'assets/fotos/' + foto, alt: '' });
    if (!$('carrusel').children.length) img.className = 'activa';
    $('carrusel').append(img);
  });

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

  (a.canciones || []).forEach(c => $('lista-canciones').append(crear('li', {},
    crear('div', { textContent: c.titulo + ', de parte de ' + a.nombre }),
    crear('audio', { controls: true, preload: 'none', src: 'assets/musica/' + c.archivo }))));

  (a.videos || []).forEach(v => $('videos').append(crear('figure', {},
    crear('video', { controls: true, preload: 'metadata', playsInline: true, src: 'assets/videos/' + v }),
    crear('figcaption', { textContent: a.nombre }))));

  (a.razones || []).forEach(razon => {
    const t = crear('button', { className: 'razon', textContent: '🎀' });
    t.onclick = () => {
      const abierta = t.classList.toggle('volteada');
      t.textContent = abierta ? razon + ' (' + a.nombre + ')' : '🎀';
    };
    $('tarjetas').append(t);
  });

  $('firmas').append(crear('span', { textContent: a.nombre }));
}

// Carga un archivo por cada nombre de amigos/lista.js, en orden
function cargarAmigos(nombres) {
  nombres.forEach(n => document.body.append(
    crear('script', { src: 'amigos/' + n + '.js', async: false })));
}

$('cerrar').onclick = () => $('carta').close();

// Solo suena una canción o video a la vez
document.addEventListener('play', e => {
  document.querySelectorAll('audio, video').forEach(m => m !== e.target && m.pause());
}, true);

// Carrusel: cambia de foto cada 4 segundos
let actual = 0;
setInterval(() => {
  const fotos = $('carrusel').children;
  if (fotos.length < 2) return;
  fotos[actual].classList.remove('activa');
  actual = (actual + 1) % fotos.length;
  fotos[actual].classList.add('activa');
}, 4000);
