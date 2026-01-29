# 🔌 Portfolio API - NestJS & MongoDB (Ainda não finalizado)

Esta é a API RESTful que alimenta o meu portfólio profissional. Desenvolvida com **NestJS**, ela gerencia de forma escalável as informações de experiências, projetos e habilidades, utilizando **MongoDB Atlas** como banco de dados.

---

## 🚀 Tecnologias e Ferramentas

* **Framework:** [NestJS](https://nestjs.com/) (Node.js)
* **Banco de Dados:** [MongoDB Atlas](https://www.mongodb.com/atlas/database)
* **ODM:** [Mongoose](https://mongoosejs.com/)
* **Linguagem:** TypeScript
* **Validação:** Class-validator & Class-transformer
* **Documentação/Testes:** Postman / Thunder Client

## 🏗️ Arquitetura do Projeto

O projeto segue a estrutura modular do NestJS, facilitando a manutenção e futuras expansões:

* **Modules:** Organização lógica por domínio (ex: `ExperiencesModule`).
* **Controllers:** Responsáveis pelas rotas e recepção de requisições.
* **Services:** Camada de lógica de negócio e interação com o banco de dados.
* **Schemas:** Definição da estrutura dos dados no MongoDB com Mongoose.
* **DTOs (Data Transfer Objects):** Garantem a integridade dos dados trafegados na rede.

## 🛠️ Endpoints Principais

### Experiências (`/experiences`)
* `GET /experiences`: Retorna a lista de experiências ordenada.
* `POST /experiences`: Cria uma nova experiência (suporta um único objeto ou uma lista em lote - *Bulk Insert*).

## ⚙️ Como Rodar Localmente

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/AriPessoa/portfolio-back-end.git](https://github.com/AriPessoa/portfolio-back-end.git)
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Configure as variáveis de ambiente:**
    Crie um arquivo `.env` na raiz do projeto com a seguinte chave:
    ```env
    MONGO_URI=sua_string_de_conexao_do_mongodb
    ```

4.  **Inicie o servidor:**
    ```bash
    npm run start:dev
    ```

## 🧠 Aprendizados e Desafios

Durante o desenvolvimento deste backend, implementei uma lógica de **Bulk Insert** customizada para facilitar a carga inicial de dados da minha jornada profissional. Além disso, foquei em garantir que o retorno dos dados fosse "limpo", transformando documentos do Mongoose em objetos JavaScript puros através de mapeamento no Service, garantindo uma melhor serialização no Front-end.

---
Desenvolvido por **Ariane Pessoa** 🚀
