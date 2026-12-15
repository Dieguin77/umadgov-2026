# UMADGOV 2026

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)
![Deploy](https://img.shields.io/badge/deploy-Vercel-000000?logo=vercel&logoColor=white)

Site da UMADGOV, em Governador Valadares/MG. Em 2026 foi o sistema de encomenda da camisa oficial (PIX, cartão e painel administrativo). Desde dezembro de 2026 é uma vitrine estática: mostra as fotos e os vídeos do ano e anuncia a UMADGOV 2027. Não há back-end nem banco de dados.

## 🌐 Projeto Online

https://umadgov.com.br

## Funcionalidades

- **Abertura "2027"**: o nome UMADGOV e um 2027 em contorno, com a chama do logo subindo por dentro dos números (CSS puro, respeita quem prefere menos movimento)
- **Galeria 2026**: postagens e reels do Instagram e vídeos do YouTube, cadastrados por link em `src/data/galeria2026.js`; o player do YouTube só carrega ao clicar
- **Contato** pelo WhatsApp e pelo Instagram

O fluxo de venda da camisa (pedido em 5 etapas, QR Code PIX gerado no navegador, comprovante, cartão via InfinitePay, consulta pública e painel administrativo com Supabase) foi retirado em dezembro de 2026 e está preservado no histórico do Git (commit `6a7f810`, o último que o contém). O projeto do Supabase foi apagado em 14/12/2026 e, com ele, o histórico de pedidos.

## Tecnologias

- **Frontend**: React 19 + Vite 7 + Tailwind CSS + React Router + Framer Motion
- **Hospedagem**: Vercel, com deploy automático a cada push na branch `main`

## Estrutura

```
src/
  pages/        → HomePage (a única página)
  layouts/      → MainLayout (Navbar, Footer, botões flutuantes)
  components/   → home/ (HeroSection, GaleriaSection) e layout/
  data/         → contact.js (WhatsApp e Instagram) e galeria2026.js (links da galeria)
  utils/        → mediaLinks.js (reconhece links do Instagram e do YouTube) e formatters.js
```

`src/utils/mediaLinks.js` reconhece os links copiados do Instagram e do YouTube (com testes em `mediaLinks.test.js`) e ignora o resto.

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

3. Rode em modo desenvolvimento:
```bash
npm run dev
```

## Variáveis de Ambiente

Nenhuma é obrigatória.

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `VITE_INSTAGRAM_USER` | Usuário do Instagram exibido no rodapé | `umadgov` |

O número de contato do site (botão de WhatsApp e rodapé) não é variável de ambiente: fica em `src/data/contact.js`.

## Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para detalhes.

## Desenvolvedor

**Diego Batista Gomes Moraes**

GitHub: https://github.com/Dieguin77

Portfólio: https://diegodev.dev.br
