# Petverso

Jogo clicker de mascotes feito com HTML, CSS e JavaScript. Não precisa de build, servidor ou dependências: o GitHub Pages publica os arquivos diretamente e é gratuito para repositórios públicos.

## Como funciona o jogo

- Ao abrir o jogo, escolha o **Modo normal**, a **Corrida contra o tempo** ou o **Desafio com amigos**. No desafio, compartilhe um convite com duração de 1, 10, 30 ou 60 minutos; cada pessoa joga sua tentativa e envia o resultado ao grupo para comparar as moedas coletadas.
- Clique no mascote principal para ganhar braincoins e subir de nível. A loja tem melhorias permanentes, boosts e itens especiais; sequências de 5 e 12 cliques também ativam combos.
- O acervo tem mais de 100 mascotes, de Comum a Relíquia, incluindo o secreto Cometa L.F., uma referência discreta à origem familiar do jogo. Novos pets são desbloqueados gradualmente conforme você clica, e cada ovo fica mais caro para manter a progressão.
- Na coleção, toque em um mascote que você já ganhou para ver a ficha, a renda passiva e a chance atual no ovo; use **Escolher para clicar** para colocá-lo na área principal. O mascote escolhido fica salvo no navegador.
- Os mascotes duplicados continuam acumulando renda passiva.

## Monetag

O jogo usa a tag da zona Monetag `12218404` no final de `index.html`. O antigo service worker da Monetag não é mais registrado; o jogo remove registros antigos quando é aberto.

Antes de monetizar um jogo destinado a crianças, revise as configurações de adequação de anúncios, privacidade e consentimento para a sua audiência e jurisdição.

## Publicar gratuitamente com GitHub Pages

### 1. Crie um repositório

1. Entre em [github.com/new](https://github.com/new) e faça login ou crie uma conta.
2. Dê um nome ao repositório, por exemplo `petverso`.
3. Selecione **Public**.
4. Deixe desmarcada a opção para inicializar com README, `.gitignore` ou licença: os arquivos do jogo já estão neste projeto.
5. Clique em **Create repository**.

### 2. Envie os arquivos do projeto

Abra o PowerShell na pasta do jogo (`C:\Users\User\source\repos\Virau`) e execute estes comandos, substituindo `SEU-USUARIO` pelo seu nome de usuário do GitHub:

```powershell
git init
git add .
git commit -m "Publica Petverso"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/petverso.git
git push -u origin main
```

Se o Git solicitar autenticação, autorize a operação pelo navegador ou use o método de autenticação configurado para sua conta do GitHub.

### 3. Ative a publicação

1. Na página do repositório, abra **Settings** → **Pages**.
2. Em **Build and deployment** → **Source**, selecione **GitHub Actions**.
3. Abra a aba **Actions** e aguarde o workflow **Publicar jogo no GitHub Pages** terminar com sucesso.
4. A URL pública aparecerá em **Settings** → **Pages** e também no resumo da execução do workflow. Para este exemplo, o endereço será `https://SEU-USUARIO.github.io/petverso/`.

O primeiro deploy pode levar alguns minutos. Depois disso, cada `git push` na branch `main` publica automaticamente as alterações.

## Atualizar o jogo publicado

Depois de editar os arquivos, envie a atualização:

```powershell
git add .
git commit -m "Atualiza o jogo"
git push
```

Confira o resultado na aba **Actions**. Quando a execução terminar com sucesso, recarregue o endereço publicado.

## Personalizar antes de compartilhar

- Edite os mascotes, seus nomes, raridades e ganhos em `script.js`.
- A tag ativa de monetização fica em `index.html`; `sw.js` foi desativado.
- O espaço de banner e a integração de anúncio recompensado em `index.html` continuam reservados até você fornecer os códigos específicos desses formatos.

O progresso do modo normal fica salvo no `localStorage` do navegador; não há conta nem sincronização entre dispositivos. Corridas e desafios são partidas separadas, e os resultados dos desafios são compartilhados entre amigos sem placar ao vivo. O GitHub Pages hospeda o site estático gratuitamente, mas não oferece um servidor para processar pagamentos, contas ou dados de jogadores.
