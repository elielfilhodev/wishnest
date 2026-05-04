# WishNest

Aplicativo web de lista de desejos em casal, construído com `Next.js 16`, `TypeScript`, `Tailwind CSS v4`, `shadcn/ui`, `Prisma ORM`, `NeonDB PostgreSQL` e `Vercel Blob`.

## Stack

- `Next.js` com `App Router`
- `TypeScript`
- `Tailwind CSS`
- `shadcn/ui`
- `Prisma ORM`
- `PostgreSQL` via `NeonDB`
- `Vercel Blob` para imagens
- tema dark responsivo

## Funcionalidades

- proteção por senha com cookie de sessão assinado
- dashboard com CRUD completo de pastas
- página interna de cada pasta com CRUD completo de produtos
- upload de imagens para pastas e produtos
- busca, filtros e agrupamento por status
- toasts, skeletons, empty states e confirmações de exclusão

## Configuração

1. Instale as dependências:

```bash
npm install
```

2. Copie o ambiente:

```bash
cp .env.example .env
```

3. Configure as variáveis:

- `DATABASE_URL`: string do banco PostgreSQL do Neon com `sslmode=require`
- `APP_PASSWORD`: senha de acesso ao app
- `SESSION_SECRET`: segredo para assinar o cookie de sessão
- `BLOB_READ_WRITE_TOKEN`: token do Vercel Blob

## NeonDB

1. Crie um projeto em [Neon](https://neon.tech/).
2. Copie a connection string PostgreSQL.
3. Cole em `DATABASE_URL`.
4. Rode as migrations:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

## Vercel Blob

1. Crie um store no painel da Vercel.
2. Gere o token `Read/Write`.
3. Adicione o valor em `BLOB_READ_WRITE_TOKEN`.
4. As imagens serão enviadas pela rota `POST /api/upload`.

## Desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Rotas principais

- `/`
- `/dashboard`
- `/folders/[id]`
- `/api/auth/login`
- `/api/auth/logout`
- `/api/folders`
- `/api/folders/[id]`
- `/api/products`
- `/api/products/[id]`
- `/api/upload`

## Prisma

Comandos úteis:

```bash
npx prisma studio
npx prisma migrate dev --name init
npx prisma generate
```

## Observações

- o projeto usa `proxy.ts` porque no `Next.js 16` a antiga `middleware.ts` foi renomeada para `proxy.ts`
- o upload depende do token do Blob e o CRUD depende do `DATABASE_URL`
