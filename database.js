const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Cria conexão com o banco de dados
const db = new sqlite3.Database(path.join(__dirname, 'idosos.db'));

// Cria a tabela
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS idosos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      idade INTEGER NOT NULL,
      genero TEXT NOT NULL,
      telefone TEXT NOT NULL,
      numero_emergencia TEXT,
      endereco TEXT NOT NULL,
      profissao TEXT,
      dias TEXT NOT NULL,
      descricao TEXT,
      medicamentos TEXT,
      alergias TEXT
    )
  `);
});

module.exports = db;

