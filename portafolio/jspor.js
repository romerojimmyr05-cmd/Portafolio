// JavaScript Document

document.addEventListener('DOMContentLoaded', () => {

    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('navLinks');
    const navItems = document.querySelectorAll('.nav-links li a');

    // Alternar menú de navegación en móvil
    burger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
    });

    // Cerrar el menú cuando se hace clic en un enlace (para móviles)
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('nav-active')) {
                navLinks.classList.remove('nav-active');
            }
        });
    });

    /* ==========================================
   FUNCIONES JS PARA EL MODAL DE IMÁGENES
   ========================================== */
function abrirModal(src) {
    const modal = document.getElementById("modalImagen");
    const modalImg = document.getElementById("img01");
    modal.style.display = "block";
    modalImg.src = src;
}

function cerrarModal() {
    const modal = document.getElementById("modalImagen");
    modal.style.display = "none";
}

});
