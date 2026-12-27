# Tchan Studio — Portfólio

Site portfólio estático em dark mode da **Tchan Studio** (`@tchan.studio`) — cobertura de eventos (Storymaker & Videomaker), design criativo e mídia social.

> Registrando o que você não vê!

## Deploy no Render

### Opção 1: Blueprint em 1 clique
Acesse o link abaixo para criar o Static Site automaticamente usando o arquivo `render.yaml`:

https://render.com/deploy?repo=https://github.com/paulosouza16/TchanStudio

### Opção 2: Manual pelo painel do Render
1. Clique em **New +** → **Blueprint** (ou **Static Site**).
2. Selecione o repositório `paulosouza16/TchanStudio` (branch `main`).
3. Caso escolha **Static Site** manual:
   - **Build Command:** *(deixe em branco)*
   - **Publish Directory:** `.`
4. Clique em **Create Static Site**.

A partir daí, todo `git push` na branch `main` atualiza o site automaticamente.

## Como editar marcas, locais e projetos

Todo o conteúdo (marcas & locais, serviços, portfólio, processo, criadores e links de contato) está centralizado em `js/data.js`. Basta editar esse arquivo e enviar um novo commit para atualizar o site.
