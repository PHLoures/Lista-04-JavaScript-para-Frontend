document.addEventListener('DOMContentLoaded', () => {
    const campoTexto = document.querySelector('#campoTexto');
    const btnAdicionar = document.querySelector('#btnAdicionar');
    const lista = document.querySelector('#lista');

    btnAdicionar.addEventListener('click', () => {
        const texto = campoTexto.value.trim(); 

        if (texto !== '') { 
            const li = document.createElement('li');
            li.textContent = texto; 
            lista.appendChild(li); 
            campoTexto.value = ''; 
            campoTexto.focus(); 
        } else {
            alert('Digite algum texto antes de adicionar!');
        }
    });
});