# Investment Control API

API RESTful para controle e gerenciamento de investimentos, desenvolvida com Node.js, TypeScript, Express, Prisma e PostgreSQL.

## Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [Docker](https://www.docker.com/)
- [Git](https://git-scm.com/)

## 🚀 Como executar o projeto

### Executando com Docker

#### 1. Clone o repositório

#### 2. Instale as dependências

```bash
npm install
```

#### 3. Inicie o banco de dados PostgreSQL com Docker

```bash
docker-compose up -d
```

Este comando irá:
- Baixar a imagem do PostgreSQL
- Criar um container com PostgreSQL rodando na porta 5432
- Configurar o banco com as credenciais:
  - **Usuário**: admin
  - **Senha**: password
  - **Database**: investment_control

#### 4. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
DATABASE_URL="postgresql://admin:password@localhost:5432/investment_control"
PORT=3000
```

#### 5. Execute as migrações do banco

```bash
npx prisma migrate dev
```

#### 6. Gere o cliente Prisma

```bash
npx prisma generate
```

#### 7. (Opcional) Execute o seed para popular o banco

```bash
npx prisma db seed
```

#### 8. Inicie o servidor

```bash
npm run dev
```

O servidor estará rodando em `http://localhost:3000`

## 📚 Documentação da API

Após iniciar o servidor, acesse:

- **Swagger UI**: `http://localhost:3000/api-docs`

## Estrutura do Projeto

```
src/
├── controllers/          # Controladores da aplicação
│   └── investment.controller.ts
├── services/            # Lógica de negócio
│   └── investment.service.ts
├── repositories/        # Camada de acesso aos dados
│   └── investment.repository.ts
├── routes/             # Definição das rotas
│   └── investment.routes.ts
├── schemas/            # Schemas do Swagger/OpenAPI
│   └── investment.schema.ts
└── server.ts           # Configuração do servidor

prisma/
├── schema.prisma       # Schema do banco de dados
├── seed.ts            # Script para popular o banco
└── migrations/        # Migrações do banco de dados

generated/
└── prisma/            # Cliente Prisma gerado automaticamente

volumes/
└── postgres/          # Dados persistentes do PostgreSQL (Docker)
```

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js**
- **TypeScript**
- **Express.js**
- **Prisma**

### Banco de Dados
- **PostgreSQL**
- **Docker**

### Documentação
- **Swagger**