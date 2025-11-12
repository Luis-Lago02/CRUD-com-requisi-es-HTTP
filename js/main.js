import ui from "./ui.js";
import api from "./api.js";

// adicionamos um "ouvidor" de evento, quando a página for carregada chamamos o método renderizarPensamentos do objeto ui.
document.addEventListener("DOMContentLoaded", () => {
     ui.renderizarPensamentos();

     // pegamos o formulario pelo id
     const formularioPensamento = document.getElementById('pensamento-form');
     // pegamos o botão cancelar pelo id
     const btnCancelar = document.getElementById('botao-cancelar');

     // quando o formulário for enviado será chamado a FUNÇÃO submissaoFormulario
     formularioPensamento.addEventListener("submit", submissaoFormulario);
     // quando o botão cancelar for clicado será chamado a FUNÇÃO manipularCancelamento
     btnCancelar.addEventListener('click', manipularCancelamento);

});

//criamos uma FUNÇÃO assíncrona que recebe um event como parâmetro
async function submissaoFormulario(event) {
     // usamos o método preventDefault no event para não atualizar a tela no momento que o formulário for enviado
     event.preventDefault();
     // pegamos o valor do id
     const id = document.getElementById('pensamento-id').value;
     // pegamos o valor do conteúdo
     const conteudo = document.getElementById('pensamento-conteudo').value;
     // pegamos o valor da autoria
     const autoria = document.getElementById('pensamento-autoria').value;

     try {
          // passamos como parametro o conteudo e a autoria no método salvarPensamento do objeto api
          await api.salvarPensamento({ conteudo, autoria });
          // renderizamos o pensamento na tela
          ui.renderizarPensamentos();
     } catch (error) {
          // alert caso dê erro
          alert('Erro ao salvar pensamento');
     }

};

// FUNÇÃO para limpar campos
function manipularCancelamento() {
     //Chamamos o método limparFormulario do objeto ui para dar reset no valor dos campos
     ui.limparFormulario()
}
