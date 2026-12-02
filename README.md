# Leonardo Leal — Portfólio

Site pessoal de Leonardo Leal da Silva: sites e sistemas para negócios do Litoral Norte gaúcho.

Site estático (HTML, CSS e JavaScript puros), sem etapa de build.

## Estrutura

```
index.html        página única
styles.css        estilos (identidade "Maré · Assinatura")
script.js         ano do rodapé, menu no celular e botão de WhatsApp
assets/
  leonardo.jpg            foto da seção "Sobre"
  intellipath.png         print do projeto IntelliPath
  soberana.jpg            print do sistema Soberana (valores e dados do cliente ocultos)
  playesports.jpg         prints do PlayEsports
  favicon.png / favicon-64.png / apple-touch-icon.png   ícones do site
  og-image.png            imagem que aparece ao compartilhar o link (LinkedIn, WhatsApp)
  perfil-monograma.png    monograma "LL" para foto de perfil (Instagram, LinkedIn)
```

## Ativar o WhatsApp

Em `script.js`, a constante `WHATSAPP` tem o número (código do país + DDD + número, só números):

```js
const WHATSAPP = "5551998783897";
```

Com o número preenchido, aparece o botão de WhatsApp no contato e o "Pedir um orçamento" passa a abrir o WhatsApp.

## Rodar no computador

```bash
npx serve .
```

## Publicar na Vercel

1. Vercel → **Add New → Project** → **Import** o repositório `portifoliosite`.
2. **Application Preset:** "Other". Não precisa de build command nem de variáveis de ambiente.
3. **Deploy.** Cada `git push` na `main` atualiza o site.

## Identidade visual

- Fontes: Poppins (títulos), Pacifico ("Leal"), Inter (texto) e JetBrains Mono (detalhes de código).
- Cores: `#0E7490` (mar), `#0B2530` (azul-noite), `#22D3EE` (onda), `#F6FAFA` (fundo).
