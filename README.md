# Zela Cidade

## 📌 Sobre o Projeto

**HealthTech (Cuidadores de Idosos)** é uma API RESTful desenvolvida para registrar e gerenciar cadastro de pacientes idosos 

Com ela, é possível visualizar:

- Dados de paciente

A API permite realizar operações completas de CRUD (Create, Read, Update e Delete).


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
   git clone https://github.com/LordNecoReal/CuidadorDeIdosoDesafioVNW.git

   cd cuidador-idoso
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
idosos.db
```

## 📋 Estrutura da Tabela (incidentes)

| Campo            | Descrição                 |
| ---------------- | ------------------------- |
| id               | Idenficador único         |
| nome             | Nome do(a) Paciente       |
| idade            | Idade do(a) Paciente      |
| genero           | Sexo do(a) paciente       |
| numero_emergencia| Contato de alguem de confiança |
| endereco         | Local de moraria          |
| profissao        | Ultimo local que trabalhou     |
| dias             | Dias que presta serviço        |
| descricao        | Informações do(a) Paciente     |
| Medicamentos     | Remedios usados           |
| Alergia          | Informações sobre alergias     |

## 🔗 Endpoints

### 📍 Rota inicial

```
GET /
```

Retorna uma página HTML com informações da API

### 📄 Listar Idosos

```
GET /idosos
```

### 🔍 Buscar idosos (id)

```
GET /idosos/:id
```

Ex: <code>/idosos/1</code>

### ➕ Criar cadastro de paciente

```
POST /Idosos
```

### ✏️ Atualizar cadastro de paciente

```
PUT /idosos/:id
```

### ❌ Deletar cadastro de paciente

```
DELETE /idosos/:id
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
