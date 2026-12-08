# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Site da UMADGOV (React 19 + Vite 7 + Tailwind 3 + Supabase), publicado na Vercel em `umadgov.com.br` com deploy automático a cada push na `main`. Até 12/2026 era a loja da camisa 2026; desde então a parte pública é uma vitrine: abertura "2027" e galeria de fotos e vídeos de 2026. O painel `/admin` continua, só para consultar e editar o histórico de pedidos.

## Comandos

```bash
npm run dev       # Vite em localhost:5173
npm run build     # build de produção em dist/
npm run lint      # ESLint (ver "Lint" abaixo)
npm test          # vitest run (ambiente node)
npx vitest run src/utils/mediaLinks.test.js   # um arquivo de teste
npx vitest run -t "nome do teste"             # um teste pelo nome
```

Só existem testes de utilitários puros (`src/utils/*.test.js`). Não há verificação de tipos (projeto em JS/JSX).

## Atenção: não há staging

`.env.local` (não versionado) aponta para o **mesmo projeto Supabase da produção**. A página pública não lê nem grava pedidos, mas o `/admin` rodando localmente edita os dados reais. Com `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` vazias, `isSupabaseConfigured` (`src/lib/supabase.js`) fica `false` e os serviços usam os dados de exemplo de `src/data/mockOrders.js`, em memória.

## Site público

- Rotas em `src/App.jsx`: só `/` (dentro de `MainLayout`), `/login` e `/admin`. Qualquer outro endereço, inclusive os antigos `/pedido`, `/consulta` e `/enviar-comprovante`, redireciona para `/`.
- `HomePage` = `HeroSection` + `GaleriaSection`; `Navbar` e `Footer` usam âncoras (`#topo`, `#galeria`, `#contato`).
- **Galeria:** os itens ficam em `src/data/galeria2026.js`, um link por item (postagem ou reels do Instagram, vídeo ou shorts do YouTube), ou `{ url, titulo }`. `src/utils/mediaLinks.js` reconhece os links e descarta o resto. O Instagram usa o `embed.js` oficial; o YouTube mostra só a capa e carrega o player (`youtube-nocookie`) ao clicar. Com a lista vazia, aparece um convite para o Instagram.
- **Identidade:** a parte pública usa as cores do logo (preto, branco e os tokens `chama`, `chama-claro`, `chama-brasa` do `tailwind.config.js`) e a fonte `font-condensed` (Archivo) com `[font-stretch:62%]` nos títulos. Os tokens `lavanda`/`dourado` vieram da camisa 2026 e hoje só o admin usa. O "2027" com a chama subindo é CSS puro (`.numeral-2027` em `src/index.css`), respeitando `prefers-reduced-motion`.
- Logos recortados do material original: `marca-u-chama.png` (símbolo), `nome-umadgov-preto.png` e `nome-umadgov-branco.png` (nome), em `src/assets/images/logo/`.
- Contatos em `src/data/contact.js`: `WA_NUMBER` (de propósito fora das variáveis de ambiente: uma `VITE_WHATSAPP_NUMBER` antiga na Vercel sobrepunha o valor), `IG_USER` e `WA_MENSAGEM`.

## Painel admin e dados

- `src/services/` é a única camada que fala com o Supabase. Cada método segue `if (isSupabaseConfigured) { Supabase } else { localOrders em memória }`, e uma mudança precisa manter os dois ramos. Só `AuthContext`/`AdminLogin` usam `supabase.auth` direto.
- `/admin` exige `role` `admin` ou `moderador` em `profiles` (`ProtectedRoute` + `AuthContext`). As policies da tabela `pedidos` liberam leitura, edição e exclusão só para esses papéis.
- O fluxo antigo de venda (formulário, PIX, comprovante, criação de link de cartão) foi removido em 12/2026 e está no commit `f4547aa`, caso precise voltar em outro ano.
- Não há mais funções no servidor (`/api`): o webhook da InfinitePay saiu em 08/12/2026, quando nenhum pedido de cartão estava aguardando pagamento, junto com as variáveis `INFINITEPAY_HANDLE` e `SUPABASE_SERVICE_ROLE_KEY` da Vercel. A função `mark_pedido_pago_infinitepay` continua no banco, executável só pela `service_role`.
- **Se voltar a vender por cartão:** não restaurar o webhook de `f4547aa` como está. Ele precisa revalidar com `payment_check`, usar só o `paid_amount` dessa resposta (nunca o do payload) e exigir que cubra o `valor` do pedido antes de chamar `mark_pedido_pago_infinitepay`.

## Banco de dados (Supabase)

- `supabase-setup.sql` (raiz) é o schema de referência. Mudanças incrementais ficam em `supabase/migrations/` e são rodadas **à mão no SQL Editor do Supabase**, depois que o deploy correspondente estiver no ar.
- `20261207120000_encerra_pedidos_publicos.sql` tira o acesso público de `create_pedido` e `get_pedido_by_numero`. Para reabrir vendas, ver o comentário no próprio arquivo.
- `supabase/setup.sql` está **obsoleto**, não execute. `supabase-fix.sql` é um script antigo de correção do login admin.
- As colunas compostas usam camelCase entre aspas (`"numeroPedido"`, `"shirtModel"`, `"createdAt"`).
- A tabela `keep_alive` existe só para o workflow `.github/workflows/keep-alive.yml` (`scripts/keep-alive.mjs`, a cada 2 dias), que impede o projeto Supabase gratuito de pausar.

## Convenções

- Imports sempre com o alias `@/` (→ `src/`).
- Nomes de negócio em português; nomes técnicos (componentes de UI, hooks, props) em inglês.
- Só Tailwind. Cores sempre por token do `tailwind.config.js`, nunca hex solto em componente (exceção: o degradê da chama em `index.css`).
- Textos do site sem travessão (— ou –) e sem rótulos em caixa alta acima dos títulos.
- Ícones `lucide-react`; formulários do admin com `react-hook-form` e validações em `src/utils/validators.js`.

## Lint

`npm run lint` ainda falha com erros antigos do admin e de componentes compartilhados. A maioria é `no-unused-vars` acusando `motion` usado só como JSX (`<motion.div>`), um falso positivo da configuração. Os componentes novos do site público passam limpos.

## Documentação desatualizada

`PROJECT_CONTEXT.md` descreve o site da época da venda da camisa (fluxo de pedido, PIX, comprovante). Em caso de conflito, valem este arquivo, o código e o `supabase-setup.sql`.
