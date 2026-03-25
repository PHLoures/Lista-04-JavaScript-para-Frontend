document.addEventListener('DOMContentLoaded', () => {
    const bloco = document.querySelector('#bloco');
    const btnToggle = document.querySelector('#btnToggle');

    btnToggle.addEventListener('click', () => {
        bloco.classList.toggle('destacado');
    });
});