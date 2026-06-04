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

app.get('/login/:id', (req, res) => {

  const id = req.params.id;

  const sql = "SELECT * FROM login WHERE id = ?";

  conexao.query(sql, [id], (erro, resultado) => {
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

  const { nome, cores, materiais, imagem, altura, largura,  } = req.body;

  const sql = `
    INSERT INTO impressao (nome, cores, materiais, imagem, altura, largura, )
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  conexao.query(sql, [nome, cores, materiais, imagem, altura, largura,], (erro, resultado) => {
    if (erro) {
      return res.status(500).json(erro);
    }

    res.json({
      id: resultado.insertId, 
      nome, cores, materiais, imagem, altura, largura,
    });
  });

});



/* =========================
  PUT
========================= */


/* impressões*/

app.put('/impressao/:id', (req, res) => {

  const id = req.params.id;
  const { nome, altura, largura, cores, forma } = req.body;

  const sql = `
    UPDATE impressao 
    SET nome = ?, altura = ?, largura = ?, cores = ?, forma = ?
    WHERE id = ?
  `;

  conexao.query(sql, [nome, altura, largura, cores, forma, id], (erro) => {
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



// Método de cadastro de login do usuário
app.post("/auth/cadastro", async (req, res) => {
  const { email, senha } = req.body;

  try {
    const senhaCriptografada = await bcrypt.hash(senha, 10);

    const sql = "INSERT INTO login (email, senha) VALUES (?, ?)";
    conexao.query(sql, [email, senhaCriptografada], (err) => {
      if (err) {
        return res.status(500).json({ erro: "Erro ao cadastrar usuário." });
      }

      return res.status(201).json({ mensagem: "Usuário cadastrado com sucesso." });
    });
  } catch (error) {
    return res.status(500).json({ erro: "Erro inesperado." });
  }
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

      const usuario = resultados[0];

      const senhaCorreta = await bcrypt.compare(senha, usuario.senha);

      if (!senhaCorreta) {
        return res.status(401).json({ erro: "Senha inválida." });
      }

      return res.status(200).json({
        mensagem: "Login realizado com sucesso.",
        usuario: {
          id: usuario.id,
          email: usuario.email,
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