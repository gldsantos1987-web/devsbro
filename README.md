```markdown
# devsbro

Scaffold inicial do site (Next.js + Tailwind) — protótipo rápido para a homepage e páginas essenciais.

Requisitos
- Node.js 18+ recomendado
- npm (vem com Node) ou yarn

Como rodar localmente:
1. Instale dependências:
   npm install
2. Executar em dev:
   npm run dev
3. Abrir no navegador:
   http://localhost:3000

Como criar o repositório no GitHub (resumido)
1. No GitHub, clique em New repository.
2. Nome: devsbro
3. Público (Public)
4. NÃO inicialize com README (recomendado) — se inicializar, veja instruções abaixo para puxar o remote.

Como subir o scaffold usando Git (linha de comando) — método recomendado
1. No computador, crie a pasta do projeto e cole os arquivos fornecidos aqui.
2. No terminal dentro da pasta do projeto:
   git init
   git checkout -b main
   git add .
   git commit -m "Initial scaffold - DevsBro"
3. No GitHub, crie o repo público: https://github.com/gldsantos1987-web/devsbro
4. Adicione o remote e faça push:
   git remote add origin https://github.com/gldsantos1987-web/devsbro.git
   git push -u origin main

Se o repo já tiver um README no GitHub (ou outro arquivo), antes do push faça:
   git pull origin main --rebase
   git push -u origin main

Deploy rápido (opções)
- Ngrok/localtunnel: túnel temporário para localhost.
- Vercel: deploy contínuo a partir do repo GitHub (Next.js suportado automaticamente).

Observações
- As imagens usadas são placeholders do Unsplash. Substitua por seus assets quando tiver.
- Se quiser, posso gerar um arquivo ZIP via script PowerShell para você executar localmente e criar todos os arquivos automaticamente.
```