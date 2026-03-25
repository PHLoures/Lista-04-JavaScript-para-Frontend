document.addEventListener('DOMContentLoaded', () => {
    let contador = 0;

    const spanContador = document.querySelector('#contador');
    const btnIncrementar = document.querySelector('#incrementar');
    const btnDecrementar = document.querySelector('#decrementar');

    btnIncrementar.addEventListener('click', () => {
        contador++;
        spanContador.textContent = contador;
    });

    btnDecrementar.addEventListener('click', () => {
        if (contador > 0) {
            contador--;
            spanContador.textContent = contador;
        }
    });
});