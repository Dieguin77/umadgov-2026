# UMADGOV 2026

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20Auth%20%2B%20Storage-3ECF8E?logo=supabase&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)
![Deploy](https://img.shields.io/badge/deploy-Vercel-000000?logo=vercel&logoColor=white)

Site da UMADGOV, em Governador Valadares/MG. Em 2026 foi o sistema de encomenda da camisa oficial (PIX, cartão e painel administrativo). Desde dezembro de 2026 mostra as fotos e os vídeos do ano e anuncia a UMADGOV 2027; o painel administrativo segue ativo para o histórico de pedidos.

## 🌐 Projeto Online

https://umadgov.com.br

## Funcionalidades

- **Abertura "2027"**: o nome UMADGOV e um 2027 em contorno, com a chama do logo subindo por dentro dos números (CSS puro, respeita quem prefere menos movimento)
- **Galeria 2026**: postagens e reels do Instagram e vídeos do YouTube, cadastrados por link em `src/data/galeria2026.js`; o player do YouTube só carrega ao clicar
- **Painel administrativo** autenticado (Supabase Auth), com controle de acesso por perfil (`admin` / `moderador`), para consultar e editar o histórico de pedidos de 2026
- **Row Level Security (RLS)** protegendo todas as tabelas e o storage de comprovantes no banco

O fluxo de venda da camisa (pedido em 5 etapas, QR Code PIX gerado no navegador, comprovante, cartão via InfinitePay e consulta pública) foi retirado em dezembro de 2026 e está preservado no histórico do Git (commit `f4547aa`).

## Tecnologias

- **Frontend**: React 19 + Vite 7 + Tailwind CSS + React Router + React Hook Form + Framer Motion
- **Backend as a Service**: Supabase (Postgres, Auth, Storage) — não há back-end próprio; o front-end fala diretamente com o Supabase via SDK, protegido por Row Level Security
- **Hospedagem**: Vercel, com deploy automático a cada push na branch `main`

## Arquitetura

```
Navegador (React SPA)
  pages/        → uma página por rota (Home, Admin, Login)
    ↓
  components/   → ui/ (design system genérico) + home/, admin/, layout/, auth/ (por domínio)
    ↓
  hooks/ + context/ → useOrders · AuthContext
    ↓
  services/     → única camada que fala com o Supabase (orderService, uploadService)
    ↓
  Supabase (nuvem) → Postgres (tabela pedidos/profiles) · Auth (login admin) · Storage (comprovantes)
```

- **Galeria por links**: `src/utils/mediaLinks.js` reconhece os links copiados do Instagram e do YouTube (com testes em `mediaLinks.test.js`) e ignora o resto.
- **Modo mock**: se as credenciais do Supabase não estiverem configuradas, os serviços caem automaticamente para dados em memória — o site funciona localmente sem exigir acesso ao banco de produção (os dados não persistem entre recargas).
- **Estado global**: só o `AuthContext` (sessão do admin), sem Redux/Zustand.

## Instalação Local

1. Clone o repositório:
```bash
git clone https://github.com/Dieguin77/umadgov-2026.git
cd umadgov-2026
```

2. Instale as dependências:
```bash
npm install
```

3. Copie o arquivo de variáveis de ambiente e preencha com suas próprias credenciais do Supabase:
```bash
cp .env.example .env.local
```

4. Rode em modo desenvolvimento:
```bash
npm run dev
```

> Sem `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` configuradas, o site roda normalmente com dados de exemplo em memória.

## Variáveis de Ambiente

| Variável | Obrigatória | Descrição | Padrão |
|----------|-------------|-----------|--------|
| `VITE_SUPABASE_URL` | Sim, para dados reais | URL do projeto Supabase | — |
| `VITE_SUPABASE_ANON_KEY` | Sim, para dados reais | Chave anônima/publicável (protegida por RLS) | — |
| `VITE_SUPABASE_STORAGE_BUCKET` | Não | Bucket de comprovantes | `comprovantes` |
| `VITE_INSTAGRAM_USER` | Não | Usuário do Instagram exibido no rodapé | `umadgov` |
| `VITE_SHIRT_PRICE` | Não | Preço unitário da camisa (R$) | `50` |
> O número de contato do site (botão de WhatsApp e rodapé) não é variável de ambiente: fica em `src/data/contact.js`. O site não tem mais funções no servidor (`/api`): o webhook da InfinitePay saiu em 08/12/2026, quando nenhum pedido de cartão estava aguardando pagamento, e com ele as variáveis `INFINITEPAY_HANDLE` e `SUPABASE_SERVICE_ROLE_KEY`.

## Estrutura do Banco de Dados

### Tabela: `pedidos`

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador (chave primária) |
| numeroPedido | TEXT | Gerado automaticamente pelo banco (`UMD-2026-XXXX`) |
| nome, telefone, congregacao | TEXT | Dados do cliente |
| shirtModel | TEXT | `masculino` \| `baby_look` \| `infantil` |
| tamanho | TEXT | `P` \| `M` \| `G` \| `GG` \| `XG` |
| quantidade | INTEGER | > 0 |
| valor | NUMERIC | `quantidade × preço unitário` |
| status | TEXT | `aguardando_pagamento` → `comprovante_enviado` → `pagamento_aprovado` → `separado_retirada` → `entregue` |
| comprovante | TEXT (nullable) | Caminho do arquivo no bucket de storage |

### Tabela: `profiles`

Perfil de cada usuário autenticado (`admin` / `moderador` / `user`), criado automaticamente via trigger ao cadastro no Supabase Auth.

RLS ativado em `profiles`, `pedidos` e `storage.objects` — políticas completas em `supabase-setup.sql`.

## Regras de Negócio

- Vendas da camisa 2026 encerradas: o site não cria nem consulta pedidos, e a migração `supabase/migrations/20261207120000_encerra_pedidos_publicos.sql` tira o acesso público das funções de pedido no banco
- O painel administrativo é restrito a `admin`/`moderador`
- Leitura, edição e exclusão de pedidos e comprovantes só para usuários autenticados com perfil `admin`/`moderador`, garantido por RLS no banco

## Licença

Este projeto está sob a licença MIT — veja o arquivo [LICENSE](LICENSE) para detalhes.

## Desenvolvedor

**Diego Batista Gomes Moraes**

GitHub: https://github.com/Dieguin77

Portfólio: https://diegodev.dev.br
