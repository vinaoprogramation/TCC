const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');

const app = express();

const conexao = require('./db');

app.use(cors());
app.use(express.json());

/* =========================
  ROTA TESTE
========================= */
app.get('/', (req, res) => {
  res.send("API de impressões funcionando :)");
});

/* =========================
  GET TABELAS
========================= */

/* impressões*/
app.get('/impressao', (req, res) => {

  const sql = "SELECT * FROM impressao";

  conexao.query(sql, (erro, resultado) => {
    if (erro) {
      return res.status(500).json(erro);
    }

    res.json(resultado);
  });

});






/* login*/
app.get('/login', (req, res) => {

  const sql = "SELECT * FROM login";

  conexao.query(sql, (erro, resultado) => {
    if (erro) {
      return res.status(500).json(erro);
    }

    res.json(resultado);
  });

});


/* =========================
  GET POR ID
========================= */

/* impressões*/
app.get('/impressao/:id', (req, res) => {

  const id = req.params.id;

  const sql = "SELECT * FROM impressao WHERE id = ?";

  conexao.query(sql, [id], (erro, resultado) => {
    if (erro) {
      return res.status(500).json(erro);
    }

    res.json(resultado[0]);
  });

});






/* login*/

app.get('/login/:email', (req, res) => {

  const email = req.params.id;

  const sql = "SELECT * FROM login WHERE email = ?";

  conexao.query(sql, [email], (erro, resultado) => {
    if (erro) {
      return res.status(500).json(erro);
    }

    res.json(resultado[0]);
  });

});

/* =========================
  POST
========================= */



/* impressões*/
app.post('/impressao', (req, res) => {

  const { nome, cores, materiais, imagem, altura, largura  } = req.body;

  const sql = `
    INSERT INTO impressao (nome, cores, materiais, imagem, altura, largura )
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  conexao.query(sql, [nome, cores, materiais, imagem, altura, largura], (erro, resultado) => {
    if (erro) {
      return res.status(500).json(erro);
    }

    res.json({
      id: resultado.insertId, 
      nome, cores, materiais, imagem, altura, largura
    });
  });

});



/* =========================
  PUT
========================= */


/* impressões*/

app.put('/impressao/:id', (req, res) => {

  const id = req.params.id;
  const { nome, cores, materiais, imagem, altura, largura } = req.body;

  const sql = `
    UPDATE impressao 
    SET nome = ?, cores = ?, materiais = ?, imagem = ?, altura = ?, largura = ?
    WHERE id = ?
  `;

  conexao.query(sql, [nome, cores, materiais, imagem, altura, largura, id], (erro) => {
    if (erro) {
      return res.status(500).json(erro);
    }

    res.send("Filme atualizado");
  });

});






/* login*/
app.put('/login/:id', (req, res) => {

  const id = req.params.id;
  const { email, senha } = req.body;

  const sql = `
    UPDATE login 
    SET email = ?, senha = ?
    WHERE id = ?
  `;

  conexao.query(sql, [email, senha, id], (erro) => {
    if (erro) {
      return res.status(500).json(erro);
    }

    res.send("Login atualizado");
  });

});







/* =========================
  DELETE
========================= */




/* impressões*/
app.delete('/impressao/:id', (req, res) => {

  const id = req.params.id;

  const sql = "DELETE FROM impressao WHERE id = ?";

  conexao.query(sql, [id], (erro) => {
    if (erro) {
      return res.status(500).json(erro);
    }

    res.send("Impressão removida");
  });

});







/* Login*/
app.delete('/login/:id', (req, res) => {

  const id = req.params.id;

  const sql = "DELETE FROM login WHERE id = ?";

  conexao.query(sql, [id], (erro) => {
    if (erro) {
      return res.status(500).json(erro);
    }

    res.send("Login removido");
  });

});


app.post("/auth/cadastro", async (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ erro: "Email e senha são obrigatórios." });
  }

  try {
    const senhaCriptografada = await bcrypt.hash(senha, 10);

    const sql = "INSERT INTO login (email, senha) VALUES (?, ?)";
    // Adicionamos 'resultado' no callback para pegar o ID inserido
    conexao.query(sql, [email, senhaCriptografada], (err, resultado) => {
      if (err) {
        // Trata erro de e-mail duplicado se houver restrição UNIQUE no banco
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(400).json({ erro: "Este e-mail já está cadastrado." });
        }
        return res.status(500).json({ erro: "Erro ao cadastrar usuário." });
      }

      return res.status(201).json({ 
        mensagem: "Usuário cadastrado com sucesso.",
        login: {
          id: resultado.insertId, // Pega o ID gerado pelo banco
          email: email
          // Dica: Não há necessidade de devolver a senha (mesmo criptografada) por aqui.
        }
      });
    });
  } catch (error) {
    return res.status(500).json({ erro: "Erro inesperado." });
  }
});





// Alterado para PUT porque estamos atualizando um registro existente
app.put("/auth/cadastroUsuario", (req, res) => {
  const { nome, email } = req.body; // Removemos a necessidade de receber a senha aqui

  if (!nome || !email) {
    return res.status(400).json({ erro: "Nome e email são obrigatórios." });
  }

  // Atualiza o nome onde o e-mail já existir no banco
  const sql = "UPDATE login SET nome = ? WHERE email = ?";
  
  conexao.query(sql, [nome, email], (err, resultado) => {
    if (err) {
      return res.status(500).json({ erro: "Erro ao atualizar o nome do usuário." });
    }

    return res.status(200).json({ 
      mensagem: "Nome cadastrado com sucesso.",
      usuario: { nome, email }
    });
  });
});






// Método de autenticação de login do usuário
app.post("/auth/login", async (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ erro: "Email e senha são obrigatórios." });
  }

  try {
    const sql = "SELECT * FROM login WHERE email = ?";
    conexao.query(sql, [email], async (err, resultados) => {
      if (err) {
        return res.status(500).json({ erro: "Erro no banco de dados." });
      }

      if (resultados.length === 0) {
        return res.status(401).json({ erro: "Usuário não encontrado." });
      }

      const login = resultados[0];

      const senhaCorreta = await bcrypt.compare(senha, login.senha);

      if (!senhaCorreta) {
        return res.status(401).json({ erro: "Senha inválida." });
      }

      return res.status(200).json({
        mensagem: "Login realizado com sucesso.",
        login: {
          id: login.id,
          email: login.email,
          senha
        },
      });
    });
  } catch (error) {
    return res.status(500).json({ erro: "Erro inesperado no servidor." });
  }
});









/* =========================
  SERVER
========================= */
app.listen(3000, "0.0.0.0", () => {
  console.log("Servidor rodando em http://localhost:3000");
});