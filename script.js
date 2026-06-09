const boton = document.getElementById('botonSubrayar');
const texto = document.getElementById('miTexto');

boton.addEventListener('click', () => {
    texto.classList.toggle('subrayado');
});