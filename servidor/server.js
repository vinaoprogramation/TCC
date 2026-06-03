const express = require('express');
const cors = require('cors');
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

  const { nome, altura, largura, cores, forma } = req.body;

  const sql = `
    INSERT INTO impressao (nome, altura, largura, cores, forma)
    VALUES (?, ?, ?, ?, ?)
  `;

  conexao.query(sql, [nome, altura, largura, cores, forma], (erro, resultado) => {
    if (erro) {
      return res.status(500).json(erro);
    }

    res.json({
      id: resultado.insertId, 
      nome, altura, largura, cores, forma
    });
  });

});






/* login*/
app.post('/login', (req, res) => {

  const { email, senha } = req.body;

  const sql = `
    INSERT INTO login (email, senha)
    VALUES (?, ?)
  `;

  conexao.query(sql, [email, senha], (erro, resultado) => {
    if (erro) {
      return res.status(500).json(erro);
    }

    res.json({
      id: resultado.insertId, 
      email, senha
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







/* =========================
  SERVER
========================= */
app.listen(3000, "0.0.0.0", () => {
  console.log("Servidor rodando em http://localhost:3000");
});