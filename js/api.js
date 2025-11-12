// Objeto api criado, nele contém duas funções assíncronas.
const api = {
     // função buscarPensamentos usamos o try catch. No try ele tem uma variável response que recebe a promise da requisição no endpoint e retorna a resposta em JSON. Caso não consiga, entrará no catch
     async buscarPensamentos() {
          try {
               const response = await fetch('http://localhost:3000/pensamentos');
               return await response.json();
          } catch (error) {
               alert('Erro ao buscar pensamentos');
               throw error
          }
     },

     // função salvarPensamentos recebe como parametro o pensamento. No try ele tem a mesma variáveç da função buscarPensamentos e como queremos mandar esse pensamento colocamos o metodo POST, headers com o tipo de conteudo, se trata do application/json e o body convertemos o objeto em lista e retorna a resposta em JSON. Caso não consiga, entrará no cathc
     async salvarPensamento(pensamento) {
          try {
               const response = await fetch('http://localhost:3000/pensamentos', {
                    method: "POST",
                    headers: {
                         "Content-Type": "application/json"
                    },
                    body: JSON.stringify(pensamento)
               });
               return await response.json();
          } catch (error) {
               alert('Erro ao salvar pensamento');
               throw error;


          }
     }
};

export default api;