import { create } from "zustand"
import { API } from "../../servidor/api";

import PuxaMenu from "../Telas/Componentes/Globais/PuxaMenu";

const useImpressaoStore = create((set, get) => ({

  //Declarações do STATE
  impressoes: [],
  logins: [],
  login: null,
  usuario: null,
  logado: false,
  registrado: false,
  cadastrado: false,
  carregado: false,

  PuxaMenu: PuxaMenu,

  //Impressoes
  carregarImpressoes: async () => {
    const resposta = await fetch(`${API}/impressao`);

    if (!resposta.ok) {
      console.log("Erro na requisição");
      return;
    }

    const dados = await resposta.json();
    set({ impressoes: dados });

  },

  adicionarImpressoes: async (nova) => {
    const resposta = await fetch(`${API}/impressao`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(nova)
    });

    if (!resposta.ok) {
      console.log("Erro na requisição");
      const erroDetalhes = await resposta.text();
      console.log("Erro na requisição. Status:", resposta.status, "Detalhes:", erroDetalhes);
      return;
    }

    const criado = await resposta.json();

    set((state) => ({
      impressoes: [...state.impressoes, criado]
    }))
  },
  catch(erro) {
    console.log("Erro de conexão com o servidor:", erro);
  },

  deletarImpressoes: async (id) => {
    const resposta = await fetch(`${API}/impressao/${id}`, {
      method: "DELETE"
    });

    if (!resposta.ok) {
      console.log("Erro na requisição");
      return;
    }

    set((state) => ({
      impressoes: state.impressoes.filter(i => i.id !== id)
    }))
  },





  //Logins
  carregarLogin: async (id) => {
    const resposta = await fetch(`${API}/login/${id}`);

    if (!resposta.ok) {
      console.log("Erro na requisição");
      return;
    }

    const dados = await resposta.json();
    set({ 
      login: dados,
      carregado: true,
     });
  },











    carregarLogins: async () => {
    const resposta = await fetch(`${API}/login`);

    if (!resposta.ok) {
      console.log("Erro na requisição");
      return;
    }

    const dados = await resposta.json();
    set({ logins: dados });
  },


  deletarLogins: async (id) => {
    const resposta = await fetch(`${API}/login/${id}`, {
      method: "DELETE"
    });

    if (!resposta.ok) {
      console.log("Erro na requisição");
      return;
    }
    set((state) => ({
      logins: state.logins.filter(i => i.id !== id)
    }))

  },

  // Autenticação de Login
  fazerLogin: async (email, senha) => {
    try {
      const resposta = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          senha,
        }),
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        alert(dados.erro);
        return;
      }

      console.log("Usuário logado:", dados.login);


      set({
        logado: true,
        login: dados.login,
      })

    } catch (error) {
      alert("Erro na conexão com o servidor.");
    }
  },



  //Cadastro de Login
  cadastrarLogin: async (email, senha) => {
    try {
      const resposta = await fetch(`${API}/auth/cadastro`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          senha,
        }),
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        alert(dados.erro);
        return;
      }


      set({
        registrado: true,
        login: dados.login,

      })


    } catch (error) {
      alert("Erro ao conectar com o servidor.");
    }
  },









  cadastrarUsuario: async (nome, email, senha) => {
  try {
    const resposta = await fetch(`${API}/auth/cadastroUsuario`, {
      method: "PUT", // Alterado para PUT
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nome, email, senha }), // Enviamos apenas nome e email
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      alert(dados.erro);
      return;
    }

    set({
      cadastrado: true,
      login: dados.login
    });

  } catch (error) {
    alert("Erro ao conectar com o servidor.");
  }
}

})
)




export default useImpressaoStore;
