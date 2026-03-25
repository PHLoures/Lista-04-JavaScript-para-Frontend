const titulo = document.querySelector('#titulo');
const paragrafo = document.querySelector('#paragrafo');
const botao = document.querySelector('#botao');

botao.addEventListener('click', () => {
    titulo.textContent = 'Título alterado!';
    paragrafo.textContent = 'Parágrafo alterado pelo JavaScript!';
});