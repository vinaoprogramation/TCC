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
  GET TODOS
========================= */
app.get('/impressao', (req, res) => {

  const sql = "SELECT * FROM impressao";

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

/* =========================
  POST
========================= */
app.post('/impressao', (req, res) => {

  const { id, nome, altura, largura, cores, forma } = req.body;

  const sql = `
    INSERT INTO impressao (id, nome, altura, largura, cores, forma)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  conexao.query(sql, [id, nome, altura, largura, cores, forma], (erro) => {
    if (erro) {
      return res.status(500).json(erro);
    }

    res.send("Imrpessão adicionada ✅");
  });

});

/* =========================
  PUT
========================= */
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

/* =========================
  DELETE
========================= */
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

/* =========================
  SERVER
========================= */
app.listen(3000,"0.0.0.0", () => {
  console.log("Servidor rodando em http://localhost:3000");
});