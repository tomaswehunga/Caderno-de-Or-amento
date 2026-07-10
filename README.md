# Livro de Orçamento — publicar no GitHub para instalar no telemóvel

Este guia mostra como colocar o app online gratuitamente usando o **GitHub Pages**,
para depois conseguir "Instalar app" a partir do link, em qualquer telemóvel.

⚠️ **Aviso importante sobre o código de instalação**
Um repositório GitHub gratuito é **público** — qualquer pessoa que veja o link do
repositório (não do app) consegue abrir os ficheiros e ler o código-fonte, incluindo
o código `wehungatj1219` escrito no `index.html`. Isto não afeta quem só usa o *link do app*
no telemóvel (essas pessoas veem o ecrã pedindo o código normalmente), mas se quiser
que o código fique mesmo escondido de olhares curiosos no GitHub, use um **repositório privado**
com GitHub Pro, ou hospede noutro serviço com o repositório privado (ex.: Netlify, ligado
a um repositório privado do GitHub). Para a maioria dos casos — impedir que estranhos
instalem o app no telemóvel deles — o repositório público é suficiente.

---

## Passo 1 — Criar conta no GitHub
Se ainda não tem, crie gratuitamente em https://github.com/join

## Passo 2 — Criar um novo repositório
1. Clique no botão **+** (canto superior direito) → **New repository**.
2. Dê um nome, por exemplo: `livro-de-orcamento`.
3. Marque como **Public**.
4. Não marque "Add a README" (já vamos enviar o nosso).
5. Clique em **Create repository**.

## Passo 3 — Enviar os ficheiros
Na página do repositório recém-criado:
1. Clique em **"uploading an existing file"** (ou "Add file" → "Upload files").
2. Arraste **todo o conteúdo** da pasta `orcamento-app` — `index.html`, `manifest.json`,
   `sw.js`, `icon-192.png` e `icon-512.png` — **direto para a raiz do repositório**
   (sem pastas, todos os ficheiros soltos ao mesmo nível).
3. Escreva uma mensagem como "primeira versão" e clique em **Commit changes**.

> Se já tinha enviado uma versão anterior com uma pasta `icons/`, apague-a primeiro
> (clique na pasta → menu "..." → Delete directory) para não ficar com ficheiros
> antigos a mais.

## Passo 4 — Ativar o GitHub Pages
1. No repositório, vá a **Settings** (aba no topo).
2. No menu lateral esquerdo, clique em **Pages**.
3. Em "Build and deployment" → **Source**, escolha **Deploy from a branch**.
4. Em **Branch**, escolha `main` e a pasta `/ (root)`. Clique em **Save**.
5. Aguarde 1–2 minutos. O GitHub mostra o link do site, algo como:
   `https://SEU-UTILIZADOR.github.io/livro-de-orcamento/`

## Passo 5 — Instalar no telemóvel
1. Abra esse link no navegador do telemóvel (Chrome no Android, Safari no iPhone).
2. Introduza o código de instalação (`wehungatj1219`) quando pedido.
3. **Android/Chrome**: toque no menu (⋮) → **"Adicionar ao ecrã principal" / "Instalar app"**.
   Ou aguarde a barra "Instalar no telemóvel" aparecer dentro do próprio app.
4. **iPhone/Safari**: toque no ícone de partilha (□↑) → **"Adicionar ao ecrã de início"**.
5. O ícone do "Livro de Orçamento" aparece no ecrã inicial, abrindo como uma aplicação normal.

## Atualizações futuras
Sempre que quiser alterar o app, edite os ficheiros e faça upload novamente
(Add file → Upload files → substituir). O GitHub Pages atualiza automaticamente
o site em 1–2 minutos.
