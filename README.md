---

## Exercícios

### Exercício 1 – Manipulação básica do DOM
- Contém um título (`<h1>`), um parágrafo (`<p>`) e um botão.  
- Ao clicar no botão, o **texto do título e do parágrafo é alterado**.  
- Tecnologias usadas:
  - `querySelector`
  - `textContent`
  - JS externo (`script.js`)  

---

### Exercício 2 – Alternar classe CSS
- Contém um bloco (`<div>`) e um botão.  
- Ao clicar no botão, uma **classe CSS é adicionada ou removida** do bloco.  
- Tecnologias usadas:
  - `classList.toggle`
  - Estilo CSS para a classe destacada  

---

### Exercício 3 – Lista dinâmica
- Contém um **campo de texto**, um botão e uma lista (`<ul>`).  
- Ao clicar no botão:
  - O texto digitado é adicionado como **novo item na lista**
  - O campo de texto é **limpo e focado**
  - Não permite inserir texto vazio  
- Tecnologias usadas:
  - `document.createElement`
  - `appendChild`
  - Validação de campo  

---

### Exercício 4 – Contador interativo
- Contém um contador numérico e dois botões: **Incrementar** e **Decrementar**.  
- Ao clicar nos botões:
  - O valor do contador é atualizado dinamicamente
  - Não permite valores negativos  
- Tecnologias usadas:
  - Variável para armazenar estado
  - Atualização do DOM a cada interação  

---

### Exercício 5 – Interação com múltiplos elementos
- Contém **vários cards** (mínimo 4) com a mesma classe CSS.  
- Ao clicar em um card:
  - Apenas o card clicado recebe uma **classe de destaque**
  - Os demais cards perdem o destaque  
- Tecnologias usadas:
  - `querySelectorAll`
  - Percorrer lista de elementos (`forEach`)
  - Manipulação dinâmica de classes  

---

## Como rodar os exercícios

1. Abra a pasta de um exercício (por exemplo, `exercicio1/`).  
2. Clique duas vezes no arquivo `index.html` para abrir no navegador.  
3. Interaja com os botões e elementos para testar o JavaScript.  

> Todos os exercícios usam **JavaScript puro**, sem frameworks, e foram testados no Google Chrome.

---

## Observações

- Cada exercício possui **HTML, CSS e JS separados**.  
- O JavaScript está estruturado para **rodar apenas após o DOM carregar** (`DOMContentLoaded`).  
- Alguns exercícios possuem **efeitos visuais** no CSS, como transições e destaque.  
- É recomendado usar o navegador atualizado para melhor compatibilidade.