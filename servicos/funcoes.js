import { API } from "../servidor/api";

const funcoes = {
  carregarImpressoes: async function carregarImpressoes(setImpressoes) {
    const resposta = await fetch(`${API}/impressao`);
    const dados = await resposta.json();
    setImpressoes(dados);
  },

  carregarLogins: async function carregarLogins(setLogins) {
    const resposta = await fetch(`${API}/login`);
    const dados = await resposta.json();
    setLogins(dados);
  },

  adicionarImpressoes: async function adicionarImpressoes(novaImpressao, setImpressoes) {
    console.log(novaImpressao);
    const resposta = await fetch(`${API}/impressao`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(novaImpressao)
    });

    await resposta.text(); 
    
    // Chamada direta pelo nome do objeto (conserta o erro do meu código anterior)
    funcoes.carregarImpressoes(setImpressoes);
  },

  adicionarLogins: async function adicionarLogins(novoLogin, setLogins) {
    console.log(novoLogin);
    const resposta = await fetch(`${API}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(novoLogin)
    });

    await resposta.text();
    funcoes.carregarLogins(setLogins);
  },

  deletarImpressoes: async function deletarImpressoes(id, setImpressoes) {
    await fetch(`${API}/impressao/${id}`, {
      method: "DELETE"
    });
    funcoes.carregarImpressoes(setImpressoes);
  },

  deletarLogins: async function deletarLogins(id, setLogins) {
    await fetch(`${API}/login/${id}`, {
      method: "DELETE"
    });
    funcoes.carregarLogins(setLogins);
    
  }
}

export default funcoes;
