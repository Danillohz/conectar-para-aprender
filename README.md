# Conectar para Aprender

Plataforma web de **aulas gratuitas de informática** para comunidades carentes,
desenvolvida como Atividade Extensionista (UNINTER) — CST em Análise e
Desenvolvimento de Sistemas.

Aplicação na comunidade da Vila Nova União, Ponta Grossa – PR.

## 🌐 Site no ar

O site é publicado automaticamente pelo GitHub Pages a partir do arquivo
`index.html` na raiz deste repositório.

## 🧩 Tecnologias

- **React** (biblioteca de interface)
- **React Router** (navegação entre páginas)
- **Vite** (empacotamento/build)
- **JavaScript, HTML e CSS**
- Persistência local (login, cadastro e progresso das aulas) simulando a camada
  de back-end em **Node.js** e banco de dados **MySQL**. Em produção, as funções
  de `codigo-fonte/src/data/db.js` seriam trocadas por chamadas a uma API real.

## ✨ Funcionalidades

- Catálogo de cursos com filtro por categoria
- Cadastro e login de alunos, com validação e dados persistentes
- Player de videoaula com lista de conteúdos
- Marcar aulas como concluídas e acompanhar o progresso do curso
- Seções institucionais: Sobre o Projeto e Seja Voluntário

## 📁 Estrutura do repositório

```
index.html        → site pronto (versão publicada — não editar à mão)
.nojekyll         → garante o funcionamento no GitHub Pages
codigo-fonte/     → código-fonte React (editável)
  src/
    components/   Navbar, Footer, Toast, RequireAuth
    context/      AuthContext (estado de autenticação)
    data/         db.js (persistência) e courses.js (catálogo)
    pages/        Home, Auth, Courses, Lesson
    styles/       global.css e pages.css
  package.json
  vite.config.js
```

## 💻 Como rodar o código-fonte localmente

```bash
cd codigo-fonte
npm install
npm run dev
```

## 🔨 Como gerar uma nova versão publicável

Ao alterar o código, gere um novo build e substitua o `index.html` da raiz:

```bash
cd codigo-fonte
npm install
npm run build
```

> O projeto usa o plugin `vite-plugin-singlefile` para gerar um `index.html`
> único (com CSS e JS embutidos), o que simplifica a publicação no GitHub Pages.
