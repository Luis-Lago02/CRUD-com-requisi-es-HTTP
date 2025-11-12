// importando objeto do arquivo api.js
import api from "./api.js";


// criando objeto ui
const ui = {
     // declaração de função assíncrona para renderizar pensamentos na tela
     async renderizarPensamentos() {
          try {
               // variável pensamentos recebe a função buscarPensamentos do objeto api que contém todos os pensamentos
               const pensamentos = await api.buscarPensamentos();
               // pegamos todos os pensamentos e para cada pensamento vamos chamar a função adicionarPensamentoNaLista que está  no objeto ui
               pensamentos.forEach(ui.adicionarPensamentoNaLista);

          } catch (error){
               // caso dê erro será gerado um alert
               alert('Erro ao renderizar pensamentos');
               throw error;
          }
     },

     // declarando função assíncrona que recebe como parÂmetro um pensamento
     async adicionarPensamentoNaLista(pensamento) {
          // pegamos o elemento pelo id
          const listaPensamentos = document.getElementById('lista-pensamentos');
          // criamos o elemento li
          const li = document.createElement('li');
          // adcionamos ao li um id
          li.setAttribute('data-id', pensamento.id);
          // adicionamos uma classe ao li
          li.classList.add('li-pensamento');

          // criamos o elemento img
          const iconeAspas = document.createElement('img');
          // inserimos o caminho da imagem
          iconeAspas.src = "assets/imagens/aspas-azuis.png";
          // inserimos o alt da imagem
          iconeAspas.alt = "Aspas azuis";
          // adicionamos uma classe ao img
          iconeAspas.classList.add('icone-aspas');

          // criamos a div
          const pensamentoConteudo = document.createElement('div');
          // passamos o conteudo da div que será o valor da propriedade conteúdo do pensamento
          pensamentoConteudo.textContent = pensamento.conteudo;
          // adicionamos a classe a div
          pensamentoConteudo.classList.add('pensamento-conteudo');

          // criamos outra div
          const autoriaPensamento = document.createElement('div');
          // passamos o conteudo da div que será o valor da propriedade autoria do pensamento
          autoriaPensamento.textContent = pensamento.autoria;
          // adicionamos uma classe a div
          autoriaPensamento.classList.add('pensamento-autoria');

          // adicionamos a li a img
          li.appendChild(iconeAspas);
          // adicionamos a div do pensamento na li
          li.appendChild(pensamentoConteudo);
          // adicionamos a div da autoria na li
          li.appendChild(autoriaPensamento);

          // adicionamos a li na ul
          listaPensamentos.append(li);

     },

     // função de limpar formulário
     limparFormulario() {
          // pegamos o formulário pelo id e damos um reset
          document.getElementById('pensamento-form').reset();
     }
}

export default ui;