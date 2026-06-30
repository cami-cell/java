// 1. Captura dos quatro elementos criados no HTML
const elementoH1 = document.querySelector('#titulo');
const elementoUl = document.querySelector('ul');
const elementoA = document.querySelector('a');
const elementoOl = document.querySelector('#lista-ordenada');

// 2. Adicionando conteúdo textual simples usando .innerText
elementoH1.innerText = "Bem-vindo ao Projeto de Manipulação do DOM!";
elementoA.innerText = "Clique aqui para acessar o site da Proz Educação";

// 3. Adicionando três itens simples na lista não ordenada (ul) usando .innerHTML
elementoUl.innerHTML = `
    <li>Primeiro item simples</li>
    <li>Segundo item simples</li>
    <li>Terceiro item simples</li>
`;

// 4. Adicionando três itens com links para outros sites na lista ordenada (ol) usando .innerHTML
elementoOl.innerHTML = `
    <li><a href="https://www.google.com" target="_blank">Google</a></li>
    <li><a href="https://www.wikipedia.org" target="_blank">Wikipedia</a></li>
    <li><a href="https://github.com" target="_blank">GitHub</a></li>
`;