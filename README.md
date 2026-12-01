# Eco Wood Soul — Next.js

Protótipo institucional responsivo da Eco Wood Soul, com direção visual **Natural Sofisticado**.

## Requisitos
- Node.js 20.9 ou superior
- npm

## Instalação
```bash
npm install
cp .env.example .env.local
npm run dev
```
Abra http://localhost:3000.

## Configuração antes de publicar
Edite `.env.local`:
```env
NEXT_PUBLIC_WHATSAPP_NUMBER=55DDDNUMERO
NEXT_PUBLIC_CONTACT_EMAIL=contato@ecowoodsoul.com.br
```
Use o número oficial de atendimento no formato internacional, somente dígitos. Exemplo de formato: 5548999999999.

## Conteúdo e imagens
As fotografias atuais são imagens conceituais remotas do Unsplash. Elas não representam obras executadas pela Eco Wood Soul. Substitua-as por fotografias autorizadas dos produtos, materiais e projetos reais antes de usar o site comercialmente.

As URLs das imagens estão no array `solutions` e nas regras de background de `app/globals.css`.

## Formulário
O formulário abre uma conversa no WhatsApp quando `NEXT_PUBLIC_WHATSAPP_NUMBER` está configurado. Ainda não há backend, armazenamento de leads, CRM ou envio de e-mail. Para produção, recomenda-se conectar o formulário a um endpoint seguro e adicionar política de privacidade e consentimento adequados.

## Publicação
Pode ser hospedado na Vercel ou em infraestrutura Node compatível. Configure o domínio `ecowoodsoul.com.br` no provedor de hospedagem e atualize os registros DNS conforme as instruções do provedor. Não altere o DNS do domínio atual antes de validar o novo site em ambiente de homologação.

### Cloudflare Workers
O projeto usa OpenNext para gerar o Worker do Next.js. No Workers Builds, configure:

- **Build command:** `npx opennextjs-cloudflare build`
- **Deploy command:** `npx wrangler deploy`

Para executar localmente, use `npm run preview` ou `npm run deploy`.

## Próximas etapas
1. Validar textos, catálogo, garantias e especificações técnicas com a empresa.
2. Inserir logotipo vetorial final (SVG) e fotografias reais.
3. Configurar WhatsApp oficial e formulário com backend.
4. Criar páginas individuais de Fachadas, Decks, Ripados, HPL/WPC e Projetos.
5. Configurar analytics, Search Console, SEO técnico, LGPD e acessibilidade.
6. Testar em dispositivos reais e publicar.
