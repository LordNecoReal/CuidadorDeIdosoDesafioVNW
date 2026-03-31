const express = require('express');
const db = require('./database');

const app = express();


app.use(express.json());


const cors = require('cors'); // importamos o pacote que gerencia as permissões de acesso


// Ativando o CORS no servidor. 
//Avisa ao navegador: Pode liberar o acesso para qualquer origem/site que queira consultar meus dados.
app.use(cors());

app.use(express.json())

//Criando a Rota Principal /Rota Raiz

app.get("/", (req, res) => {
  //res.send: Envia uma resposta simples (texto, html, json)
  res.send(`
        <body>
    <h1> Cuidador de Idosos </h1>
    <h2> Gestão de pacientes  </h2>
    <p> Endpoint que leva aos pacientes cadastrados: /idosos </p> 
        </body>
        
        `);
});


// CREATE - Cadastrar idoso
app.post('/idosos', (req, res) => {
  const { nome, idade, genero, telefone, numero_emergencia, endereco, 
          profissao, dias, descricao, medicamentos, alergias } = req.body;
  
  db.run(
    `INSERT INTO idosos (nome, idade, genero, telefone, numero_emergencia, 
     endereco, profissao, dias, descricao, medicamentos, alergias) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [nome, idade, genero, telefone, numero_emergencia, endereco, 
     profissao, dias, descricao, medicamentos, alergias],
    function(err) {
      if (err) {
        return res.status(400).json({ error: err.message });
      }
      res.json({ id: this.lastID, message: 'Idoso(a) cadastrado(a) com sucesso!' });
    }
  );
});

// READ - Listar todos os idosos
app.get('/idosos', (req, res) => {
  db.all('SELECT * FROM idosos', [], (err, rows) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    res.json(rows);
  });
});

// READ - Buscar idoso por ID
app.get('/idosos/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM idosos WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ message: 'Idoso(a) não encontrado(a)' });
    }
    res.json(row);
  });
});

// UPDATE - Atualizar idoso
app.put('/idosos/:id', (req, res) => {
  const { id } = req.params;
  const { nome, idade, genero, telefone, numero_emergencia, endereco, 
          profissao, dias, descricao, medicamentos, alergias } = req.body;
  
  db.run(
    `UPDATE idosos SET nome = ?, idade = ?, genero = ?, telefone = ?, 
     numero_emergencia = ?, endereco = ?, profissao = ?, dias = ?, 
     descricao = ?, medicamentos = ?, alergias = ? WHERE id = ?`,
    [nome, idade, genero, telefone, numero_emergencia, endereco, 
     profissao, dias, descricao, medicamentos, alergias, id],
    function(err) {
      if (err) {
        return res.status(400).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ message: 'Idoso(a) não encontrado(a)' });
      }
      res.json({ message: 'Idoso(a) atualizado(a) com sucesso!' });
    }
  );
});

// DELETE - Remover idoso
app.delete('/idosos/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM idosos WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ message: 'Idoso(a) não encontrado(a)' });
    }
    res.json({ message: 'Idoso(a) removido(a) com sucesso!' });
  });
});


// Criando uma variável inteligente para a porta
const PORT = process.env.PORT || 3000;

// Avisamos ao servidor para "ouvir" nessa porta
app.listen(PORT, () => {
    console.log(`Servidor rodando em: http://localhost:${PORT}`);
});
