import { API } from "../servidor/api";

const funcoes = {
  // Recebe a função atualizadora do componente como parâmetro
  carregarImpressoes: async function carregarImpressoes(setImpressoes) {
    const resposta = await fetch(`${API}/impressao`);
    const dados = await resposta.json();
    setImpressoes(dados); // Agora ele sabe quem atualizar!
  },

  carregarLogins: async function carregarLogins(setLogins) {
    const resposta = await fetch(`${API}/login`);
    const dados = await resposta.json();
    setLogins(dados); // Agora ele sabe quem atualizar!
  },

  adicionarImpressoes: async function adicionarImpressoes(novaImpressao, setImpressoes) {
    console.log(novaImpressao);
    await fetch(`${API}/impressao`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(novaImpressao)
    });

    // Passa o atualizador para buscar a lista atualizada
    funcoes.carregarImpressoes(setImpressoes);
  },

  adicionarLogins: async function adicionarLogins(novoLogin, setLogins) {
    console.log(novoLogin);
    await fetch(`${API}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(novoLogin)
    });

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
