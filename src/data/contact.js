// Número de contato do site: botão do WhatsApp, seção de contato, rodapé e
// envio de comprovante. Só dígitos, com 55 + DDD.
//
// Fica no código, e não numa variável de ambiente, de propósito: uma
// VITE_WHATSAPP_NUMBER antiga no painel da Vercel sobrepunha-se ao valor
// do código e o site continuava a publicar o número anterior.
export const WA_NUMBER = '5533991060488'

// Perfil do Instagram (sem @). A variável VITE_INSTAGRAM_USER, se existir,
// tem prioridade.
export const IG_USER = import.meta.env.VITE_INSTAGRAM_USER || 'umadgov'

// Mensagem que já vem escrita quando a pessoa abre o WhatsApp pelo site.
export const WA_MENSAGEM = 'A paz do Senhor! Tudo bem? Quero saber mais sobre a UMADGOV.'
