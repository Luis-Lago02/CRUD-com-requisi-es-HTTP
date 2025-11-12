import api from "./api.js";

const ui = {
     async renderizarPensamentos() {
          try {
               const pensamentos = await api.buscarPensamentos();
               pensamentos.forEach(ui.adicionarPensamentoNaLista);

          } catch {
               alert('Erro ao renderizar pensamentos');
               throw error;
          }
     },

     async adicionarPensamentoNaLista(pensamento) {
          const listaPensamentos = document.getElementById('lista-pensamentos');
          const li = document.createElement('li');
          li.setAttribute('data-id', pensamento.id);
          li.classList.add('li-pensamento');

          const iconeAspas = document.createElement('img');
          iconeAspas.src = "assets/imagens/aspas-azuis.png";
          iconeAspas.alt = "Aspas azuis";
          iconeAspas.classList.add('icone-aspas');


          const pensamentoConteudo = document.createElement('div');
          pensamentoConteudo.textContent = pensamento.conteudo;
          pensamentoConteudo.classList.add('pensamento-conteudo');

          const autoriaPensamento = document.createElement('div');
          autoriaPensamento.textContent = pensamento.autoria;
          autoriaPensamento.classList.add('pensamento-autoria');

          li.appendChild(iconeAspas);
          li.appendChild(pensamentoConteudo);
          li.appendChild(autoriaPensamento);

          listaPensamentos.append(li);

     },

     limparFormulario() {
          document.getElementById('pensamento-form').reset();
     }
}

export default ui;