import { create } from "zustand"
import { API } from "../../servidor/api";

const useImpressaoStore = create((set, get) => ({

  //Declarações do STATE
  impressoes: [],
  logins: [],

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
      return;
    }

    const criado = await resposta.json();

    set((state) => ({
      impressoes: [...state.impressoes, criado]
    }))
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
  carregarLogins: async () => {
    const resposta = await fetch(`${API}/login`);

    if (!resposta.ok) {
      console.log("Erro na requisição");
      return;
    }

    const dados = await resposta.json();
    set({ logins: dados });
  },


  adicionarLogins: async (novo) => {
    const resposta = await fetch(`${API}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(novo)
    });

    if (!resposta.ok) {
      console.log("Erro na requisição");
      return;
    }
    
    const criado = await resposta.json();

    set((state) => ({
      logins: [...state.logins, criado]
    }))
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

  }
})
)

export default useImpressaoStore;
