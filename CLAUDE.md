# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Site da UMADGOV (React 19 + Vite 7 + Tailwind 3), publicado na Vercel em `umadgov.com.br` com deploy automático a cada push na `main`. Até 12/2026 era a loja da camisa 2026; desde então é uma vitrine estática: abertura "2027" e galeria de fotos e vídeos de 2026. **Não há back-end, banco de dados nem variável de ambiente obrigatória.**

## Comandos

```bash
npm run dev       # Vite em localhost:5173
npm run build     # build de produção em dist/
npm run lint      # ESLint
npm test          # vitest run (ambiente node)
npx vitest run src/utils/mediaLinks.test.js   # um arquivo de teste
npx vitest run -t "nome do teste"             # um teste pelo nome
```

Só existem testes de utilitários puros (`src/utils/*.test.js`). Não há verificação de tipos (projeto em JS/JSX).

## Site público

- Rotas em `src/App.jsx`: só `/` (dentro de `MainLayout`). Qualquer outro endereço, inclusive os antigos `/pedido`, `/consulta`, `/enviar-comprovante`, `/login` e `/admin`, redireciona para `/`.
- `HomePage` = `HeroSection` + `GaleriaSection`; `Navbar` e `Footer` usam âncoras (`#topo`, `#galeria`, `#contato`).
- **Galeria:** os itens ficam em `src/data/galeria2026.js`, um link por item (postagem ou reels do Instagram, vídeo ou shorts do YouTube), ou `{ url, titulo }`. `src/utils/mediaLinks.js` reconhece os links e descarta o resto. O Instagram usa o `embed.js` oficial; o YouTube mostra só a capa e carrega o player (`youtube-nocookie`) ao clicar. Com a lista vazia, aparece um convite para o Instagram.
- **Identidade:** a parte pública usa as cores do logo (preto, branco e os tokens `chama`, `chama-claro`, `chama-brasa` do `tailwind.config.js`) e a fonte `font-condensed` (Archivo) com `[font-stretch:62%]` nos títulos. Os tokens `lavanda`/`dourado` vieram da camisa 2026 e não têm mais uso na parte pública. O "2027" com a chama subindo é CSS puro (`.numeral-2027` em `src/index.css`), respeitando `prefers-reduced-motion`.
- Logos recortados do material original: `marca-u-chama.png` (símbolo), `nome-umadgov-preto.png` e `nome-umadgov-branco.png` (nome), em `src/assets/images/logo/`.
- Contatos em `src/data/contact.js`: `WA_NUMBER` (de propósito fora das variáveis de ambiente: uma `VITE_WHATSAPP_NUMBER` antiga na Vercel sobrepunha o valor), `IG_USER` e `WA_MENSAGEM`.

## Histórico: venda da camisa, painel e Supabase

- O fluxo de venda (formulário, PIX, comprovante, cartão InfinitePay), o painel `/admin` (login por Supabase Auth, perfis `admin`/`moderador`) e o banco ficaram no commit `6a7f810` (último com o código; o fluxo de venda em si está em `f4547aa`), caso precise voltar em outro ano. Isso inclui o esquema SQL (`supabase-setup.sql` e `supabase/migrations/`).
- O projeto Supabase foi **apagado em 14/12/2026** (junto com o histórico de pedidos) e o workflow de keep-alive que o mantinha ativo saiu do repositório. Se um dia voltar a vender, é projeto novo: não restaurar o webhook de `f4547aa` como está; ele precisa revalidar com `payment_check`, usar só o `paid_amount` dessa resposta (nunca o do payload) e exigir que cubra o `valor` do pedido antes de marcar como pago.
- Variáveis `VITE_SUPABASE_*`, `INFINITEPAY_HANDLE` e `SUPABASE_SERVICE_ROLE_KEY` já não são usadas: se ainda existirem no painel da Vercel, podem ser apagadas.

## Convenções

- Imports sempre com o alias `@/` (→ `src/`).
- Nomes de negócio em português; nomes técnicos (componentes de UI, hooks, props) em inglês.
- Só Tailwind. Cores sempre por token do `tailwind.config.js`, nunca hex solto em componente (exceção: o degradê da chama em `index.css`).
- Textos do site sem travessão (— ou –) e sem rótulos em caixa alta acima dos títulos.
- Ícones `lucide-react`.

## Lint

`npm run lint` passa limpo. O `motion` do framer-motion, usado só como JSX (`<motion.div>`), está liberado em `eslint.config.js`.
