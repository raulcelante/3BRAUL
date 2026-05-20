// primeira variavel - selecionei o id titulo da tag titulo
let titulo = document.getElementById("titulo");
//segunda variavel - selecionei o id meu botao
let botao = document.getElementById("meuBotao");
//terceira variavel - selecionei o id conteudo
let conteudo = document.getElementById("conteudo");
//adicionei conteudo na tag h1
titulo.textContent = "titulo modificado";
//clique do botao adiciona o comando
botao.addEventListener("click",function(){
    conteudo.textContent = "O botao foi clicado!";
});
//adicionando a classe no paragrafo do id conteudo
conteudo.classList.add('conteudoClass');
//adicionando a classe no titulo com id titulos
titulo.classList.add('tituloClasse');