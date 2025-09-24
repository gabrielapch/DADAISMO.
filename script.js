const imagenes = document.querySelectorAll('.grid img');
const lightbox = document.getElementById('lightbox');
const imgGrande = document.getElementById('imgGrande');
const cerrar = document.querySelector('.cerrar');
const anterior = document.querySelector('.anterior');
const siguiente = document.querySelector('.siguiente');

let indiceActual = 0;

// Abrir imagen
imagenes.forEach((img, i) => {
  img.addEventListener('click', () => {
    lightbox.style.display = 'block';
    imgGrande.src = img.src;
    indiceActual = i;
  });
});

// Cerrar
cerrar.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

// Navegar con flechas
function mostrarImagen(n) {
  indiceActual += n;
  if (indiceActual < 0) indiceActual = imagenes.length - 1;
  if (indiceActual >= imagenes.length) indiceActual = imagenes.length - indiceActual;
  imgGrande.src = imagenes[indiceActual].src;
}

anterior.addEventListener('click', () => mostrarImagen(-1));
siguiente.addEventListener('click', () => mostrarImagen(1));

// Cerrar clickeando fuera de la imagen
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
  }
});
