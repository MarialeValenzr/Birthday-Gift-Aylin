# 🎀 Regalo de cumpleaños para Aylincita

¡Deja tu sorpresa en 5 pasos! Es un secreto, no le cuentes. 🤫

## Paso 1: Descarga lo último
```bash
git pull
```

## Paso 2: Guarda tus archivos
Crea una carpeta con tu nombre (sin espacios ni tildes), por ejemplo `AnaPerez`:

| Qué | Dónde | Formato |
|---|---|---|
| Fotos | `assets/fotos/AnaPerez/` | .jpg o .jpeg |
| Videos | `assets/videos/AnaPerez/` | .mp4 |
| Canciones | `assets/musica/AnaPerez/` | .mp3 |

## Paso 3: Escribe tu parte
Abre `amigos/lista.js`, copia esto **al final** y cambia los datos:

```js
// ================================ ANA ==================================
agregarAmigo({
  nombre: 'Ana Pérez',
  carta: `Escribe aquí tu carta.`,
  fotos: [
    'assets/fotos/AnaPerez/foto1.jpg',
  ],
  canciones: [
    { titulo: 'Nombre de la canción', archivo: 'assets/musica/AnaPerez/cancion.mp3' },
  ],
  videos: [
    'assets/videos/AnaPerez/video1.mp4',
  ],
  razones: ['Porque...'],
});
```

Si no tienes videos o canciones, deja la lista vacía: `videos: [],`

No escribas "Querida Aylin" ni tu firma: la página los pone sola.

## Paso 4: Revisa
Abre `index.html` con doble clic y busca tu carta, fotos y videos.

## Paso 5: Súbelo
```bash
git pull
git add .
git commit -m "Parte de Ana"
git push
```

## ⚠️ Si algo no aparece
- El nombre del archivo debe ser **idéntico**, con mayúsculas y extensión (`.JPG` no es `.jpg`).
- Revisa las comas y comillas de tu bloque. Un error ahí puede ocultar **todo**.
- Cada archivo debe pesar menos de 10 MB.
- Los videos se ven **sin sonido** en la página.

## Para quien publica
1. `git pull`
2. Arrastra la carpeta del proyecto al panel de Netlify (Deploys).
3. Abre el enlace en el celular y revisa que todo funcione.