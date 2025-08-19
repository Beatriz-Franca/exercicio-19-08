//Exercício 1 -  Selecionar por ID
// const tituloElement = document.getElementById("titulo-principal");
// console.log (tituloElement.textContent);

//Exercício 2 - Selecionar por Classe
// const element = document.querySelector(".paragrafo");
// console.log (element.innerHTML);

//Exercício 3 - Selecionar Múltiplos Elementos
// const itens = document.querySelectorAll('li');
// itens.forEach(function(item) {
//   console.log(item.textContent);
// });


//Exercício 4 - Alterar o Conteúdo de um Elementos
// const titulo = document.querySelector('h1');
// titulo.textContent = 'DOM: A Missão';

//Exercício 5 - Alterar o Estilo de um Elemento
// const paragrafos = document.querySelectorAll('p');
// paragrafos[1].style.color = 'red';  

//Exercício 6 - Adicionar uma Classe CSS
// const primeiroItem = document.querySelector('li');
// primeiroItem.classList.add('highlight');

//Exercício 7 - Remover uma Classe CSS
// function removerHighlight() {
//   const elementos = document.querySelectorAll('.highlight');
//   elementos.forEach(el => el.classList.remove('highlight'));
// }

//Exercício 8 - Modificar um Atributo
// const input = document.querySelector('#campo-texto');
// input.placeholder = 'Novo texto de ajuda';

//Exercício 9 - Adicionar um Novo Atributo
// const botao = document.querySelector('#btn-adicionar');
// botao.setAttribute('disabled', '');

//Exercício 10 - Remover um Atributo
// botao.removeAttribute('disabled');

//Exercício 11- Criar e Adicionar um Elemento no Final 
// const novoItem = document.createElement('li');
// novoItem.textContent = 'Item 4';

// const lista = document.querySelector('ul');
// lista.appendChild(novoItem);

//Exercício 12 - Criar e Adicionar um Elemento com Base no Input 
// document.querySelector('#btn-adicionar').addEventListener('click', () => {
//   const input = document.querySelector('#campo-texto');
//   const texto = input.value;

//   if (texto.trim() !== '') {
//     const novoItem = document.createElement('li');
//     novoItem.textContent = texto;

//     const lista = document.querySelector('ul');
//     lista.appendChild(novoItem);

//     input.value = ''; 
//   }
// });

//Exercício 13 - Remover um Elemento Específico 
// const itens = document.querySelectorAll('li');
// if (itens[1]) {
//   itens[1].remove();
// }

//Exercício 14 - Criar um Botão de "Limpar Lista"
// const btnLimpar = document.createElement('button');
// btnLimpar.textContent = 'Limpar';
// document.body.appendChild(btnLimpar);

// btnLimpar.addEventListener('click', () => {
//   const lista = document.querySelector('ul');
//   lista.innerHTML = '';
// });

//Exercício 15 - Evento de "Toggle" de Classe 
// const lista = document.querySelector('ul');

// lista.addEventListener('click', (event) => {
//   if (event.target.tagName === 'LI') {
//     event.target.classList.toggle('highlight');
//   }
// });
