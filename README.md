# Zela Cidade

## 📌 Sobre o Projeto

**Zela Cidade** é uma API RESTful desenvolvida para registrar e gerenciar ocorrências urbanas

Com ela, é possível reportar problemas como:

- 🕳️ Buracos
- 💡 Iluminação Pública
- 🗑️ Lixo
- 💧 Vazamentos

A API permite realizar operações completas de CRUD (Create, Read, Update e Delete).

## 📸 Captura de Tela

<img
    src="./screenshot.png"
    alt="Captura de Tela (Zela Cidade)"
/>

## 🚀 Tecnologias Utilizadas

<p align="left">
    <img
        height="65"
        src="https://raw.githubusercontent.com/marwin1991/profile-technology-icons/refs/heads/main/icons/express.png"
        title="Express"
    />
    <img
        height="65"
        src="https://raw.githubusercontent.com/marwin1991/profile-technology-icons/refs/heads/main/icons/node_js.png"
        title="Nodejs"
    />
    <img
        height="65"
        src="https://raw.githubusercontent.com/marwin1991/profile-technology-icons/refs/heads/main/icons/postman.png"
        title="Postman"
    />
    <img
        height="65"
        src="https://raw.githubusercontent.com/marwin1991/profile-technology-icons/refs/heads/main/icons/sqlite.png"
        title="SQLite/SQLite3"
    />
</p>

## ▶️ Como Rodar o Projeto

Siga os passos abaixo para rodar a aplicação localmente:

1. **Clone esse repositório:**

   ```
   git clone https://github.com/jonatasoliveiradasilva/zela-cidade

   cd zela-cidade
   ```

2. **Instale as dependências:**

   ```
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**

   ```
   npm run dev
   **Acesse a aplicação no navegador:** http://localhost:3000/
   ```

## 🗄️ Banco de Dados

O banco de dados é criado automaticamente ao inicar o projeto

```
database.db
```

## 📋 Estrutura da Tabela (incidentes)

| Campo            | Descrição                 |
| ---------------- | ------------------------- |
| id               | Idenficador único         |
| nome             | Nome do(a) Paciente       |
| idade            | Idade do(a) Paciente      |
| genero        | Detalhes do incidente     |
| numero_emergencia       | Baixa, Média ou Alta      |
| endereco | Quem registrou            |
| profissao    | Data do registro          |
| dias    | Hora do registro          |
| descricao | Status (Padrão: Pendente) |
| Medicamentos|
| Alergia

## 🔗 Endpoints

### 📍 Rota inicial

```
GET /
```

Retorna uma página HTML com informações da API

### 📄 Listar incidentes

```
GET /incidentes
```

### 🔍 Buscar incidente (id)

```
GET /incidentes/:id
```

Ex: <code>/incidentes/1</code>

### ➕ Criar incidente

```
POST /incidentes
```

### ✏️ Atualizar incidente

```
PUT /incidentes/:id
```

### ❌ Deletar incidente

```
DELETE /incidentes/:id
```

## 🔐 Segurança

A API utiliza queries parametrizadas para evitar SQL Injection:

```
WHERE id = ?
```

## 📚 Conceitos Aplicados

- API RESTful
- Banco de Dados Relacional (SQLite)
- CRUD (Create, Read, Update, Delete)
- Métodos HTTP (GET, POST, PUT, DELETE)

## 🎯 Objetivo do Projeto

Este projeto foi desenvolvido com foco em aprendizado de Back End utilizando Node.js e boas práticas no desenvolvimento de APIs.
