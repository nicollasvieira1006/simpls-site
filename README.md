# simpls-site 🇧🇷 Português | 🇺🇸 English

<p align="center">
  <a href="#-sobre">Sobre</a> •
  <a href="#🚀-funcionalidades">Funcionalidades</a> •
  <a href="#🛠️-tech-stack">Tech Stack</a> •
  <a href="#🎯-objetivo">Objetivo</a> •
  <a href="#📋-regras">Regras</a>
</p>

---

## 👤 Sobre

O **simpls-site** é um aplicativo web interativo para **controle de gastos pessoais**. Ideal para quem quer organizar o financeiro de forma prática e moderna, sem depender de softwares complicados ou cadastros complexos.

**O que ele resolve:** Permite que você registre receitas e despesas, visualize o histórico completo, filtre e destaque novas transações com animações, e tenha uma interface responsiva pronta para qualquer dispositivo.

**Por que este projeto existe:** Durante meu tempo em Suporte Técnico e Infraestrutura, percebi que muitas pessoas têm dificuldade em controlar as finanças pessoais devido a ferramentas caras ou difíceis de usar. Este projeto surgiu para resolver esse problema pessoal meu e de amigos, oferecendo uma alternativa leve, gratuita e de código aberto.

**Objetivo:** Demonstrar habilidades em desenvolvimento front-end moderno, manipulação de DOM e eventos com JavaScript, implementação de animações CSS e JS, criação de aplicações interativas e responsivas, e boas práticas de organização de código e UX.

---

## 🚀 Funcionalidades

1. **Adicionar nova movimentação** – Formulário intuitivo para cadastrar entradas e saídas.
2. **Excluir registro** – Remoção com animação suave de saída.
3. **Visualizar histórico completo** – Tabela dinâmica com transações armazenadas no LocalStorage.
4. **Destaque de novos registros** – Animação de destaque ao adicionar um registro.
5. **Interação e hover effects** – Feedback visual para botões e linhas da tabela.
6. **Gráfico de gastos por categoria** – Visualização circular dos gastos organizados por categoria.
7. **Tema claro/escuro** – Alternância de tema com persistência no LocalStorage.

---

## 🛠️ Tech Stack

| Categoria | Tecnologias |
|-----------|-------------|
| **Linguagem** | HTML5, CSS3, JavaScript Vanilla |
| **Build** | Nenhum (arquivos estáticos) |
| **Responsividade** | CSS Grid & Flexbox |
| **Animações** | CSS Keyframes, JavaScript |
| **Armazenamento** | LocalStorage do navegador |
| **Tema** | CSS Custom Properties (Dark/Light mode) |

---

## 🎯 Objetivo

Este projeto foi criado para:

- **Resolver um problema real:** Controlar gastos pessoais de forma simples e gratuita.
- **Demonstrar habilidades front-end:** Sem dependências de frameworks complexos, usando tecnologias nativas do browser.
- **Ser uma ferramenta utilizável:** Não é apenas um "portfolio piece" – pode ser usado de verdade para controlar finanças pessoais.
- **Mostrar boas práticas:** Animações responsivas, armazenamento local adequado, interface acessível, alternância de tema.

---

## 📦 Como Executar Localmente

### Pré-requisitos

- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- Git (opcional, para clonar o repositório)

### Passo a Passo

1. **Clone o repositório:**

   ```bash
   git clone https://github.com/nicollasvieira1006/simpls-site.git
   cd simpls-site
   ```

2. **Abra o projeto:**

   ```bash
   # Apenas abra o index.html no seu navegador
   open index.html
   # Ou arraste o arquivo para a janela do navegador
   ```

3. **Ou simplesmente acesse diretamente:**

   ```bash
   # Não precisa clonar, basta visitar
   https://nicollasvieira1006.github.io/simpls-site/
   ```

---

## 💡 Exemplos de Uso

### Adicionar uma nova movimentação

1. Preencha o campo **Descrição** (ex: "Salário", "Mercado", "Aluguel")
2. Selecione o **Tipo** (Entrada ou Saída)
3. Escolha a **Categoria** (Alimentação, Moradia, Transporte, Saúde, Lazer, Serviços, Outros)
4. Digite o **Valor** (ex: 350.00)
5. Selecione a **Data** do registro
6. Clique em **Adicionar**

### Alternar entre Tema Claro e Escuro

- Clique no botão **🌙 Tema escuro** no canto superior direito
- Clique novamente em **☀️ Tema claro** para voltar ao tema claro
- A preferência é salva automaticamente no LocalStorage do navegador

### Visualizar gráfico de gastos

- As categorias com mais gastos aparecerão como fatias maiores no gráfico circular
- Passe o mouse sobre cada fatia para ver o nome da categoria e o valor exato

---

## 🛣️ Roadmap (Próximas Melhorias)

| Fase | O que vem a seguir |
|------|---------------------|
| **Fase 1** (Atual) | Funcionalidades básicas de CRUD, tema escuro/responsividade |
| **Fase 2** | Persistência em backend (Firebase ou Supabase) para dados não se perderem ao limpar o navegador |
| **Fase 3** | Import/Export de dados em CSV/JSON |
| **Fase 4** | Gráficos mais detalhados com Chart.js ou D3.js |
| **Fase 5** | Aplicativo mobile responsivo ou Progressive Web App (PWA) |

---

<details closed>
<summary>🇺🇸 English Version</summary>

# simpls-site 🇧🇷 Portuguese | 🇺🇸 English

<p align="center">
  <a href="#-about">About</a> •
  <a href="#🚀-features">Features</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#goal">Goal</a> •
  <a href="#execution-rules">Execution Rules</a>
</p>

---

## 👤 About

**simpls-site** is an interactive web application for **personal expense control**. Ideal for organizing finances in a practical and modern way, without depending on complicated software or complex registrations.

**What it solves:** Allows you to register income and expenses, view complete history, filter and highlight new transactions with animations, and have a responsive interface ready for any device.

**Why this project exists:** During my time in Technical Support and Infrastructure, I noticed that many people have difficulty managing personal finances due to expensive or hard-to-use tools. This project was created to solve this personal problem and for friends, offering a lightweight, free and open-source alternative.

**Goal:** Demonstrate modern front-end development skills, DOM manipulation and events with JavaScript, CSS and JS animation implementation, creation of interactive and responsive applications, and UX best practices.

---

## 🚀 Features

1. **Add new transaction** – Intuitive form to register income and outcomes.
2. **Delete record** – Smooth exit animation.
3. **View complete history** – Dynamic table with transactions stored in LocalStorage.
4. **Highlight new records** – Animation when adding a new record.
5. **Interactions and hover effects** – Visual feedback for buttons and table rows.
6. **Expense chart by category** – Circular visualization of expenses organized by category.
7. **Light/dark theme** – Theme switching with persistence in browser LocalStorage.

---

## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| **Language** | HTML5, CSS3, JavaScript Vanilla |
| **Build** | None (static files) |
| **Responsiveness** | CSS Grid & Flexbox |
| **Animations** | CSS Keyframes, JavaScript |
| **Storage** | Browser LocalStorage |
| **Theme** | CSS Custom Properties (Dark/Light mode) |

---

## 🎯 Goal

This project was created to:

- **Solve a real problem:** Manage personal finances simply and for free.
- **Demonstrate front-end skills:** Without complex framework dependencies, using native browser technologies.
- **Be an usable tool:** Not just a "portfolio piece" – it can actually be used to manage personal finances.
- **Show best practices:** Responsive animations, proper local storage, accessible interface, theme switching.

---

## 📦 How to Run Locally

### Prerequisites

- Modern web browser (Chrome, Firefox, Edge, Safari)
- Git (optional, to clone the repository)

### Step by Step

1. **Clone the repository:**

   ```bash
   git clone https://github.com/nicollasvieira1006/simpls-site.git
   cd simpls-site
   ```

2. **Open the project:**

   ```bash
   # Just open index.html in your browser
   open index.html
   # Or drag the file into the browser window
   ```

3. **Or access directly:**

   ```bash
   # No need to clone, just visit
   https://nicollasvieira1006.github.io/simpls-site/
   ```

---

## 💡 Usage Examples

### Adding a new transaction

1. Fill in the **Description** field (e.g., "Salary", "Market", "Rent")
2. Select the **Type** (Income or Expense)
3. Choose the **Category** (Food, Housing, Transport, Health, Leisure, Services, Others)
4. Enter the **Value** (e.g., 350.00)
5. Select the **Date** of the transaction
6. Click **Add**

### Switching Between Light and Dark Theme

- Click the **🌙 Dark theme** button in the top right corner
- Click again in **☀️ Light theme** to return to the light theme
- Preference is automatically saved in the browser's LocalStorage

### Viewing Expense Chart

- Categories with higher expenses will appear as larger slices in the circular chart
- Hover over each slice to see the category name and exact value

---

## 🛣️ Roadmap (Upcoming Improvements)

| Phase | What's Next |
|-------|-------------|
| **Phase 1** (Current) | Basic CRUD features, dark mode, responsiveness |
| **Phase 2** | Backend persistence (Firebase or Supabase) so data doesn't lose when clearing browser |
| **Phase 3** | CSV/JSON data import/export |
| **Phase 4** | More detailed charts with Chart.js or D3.js |
| **Phase 5** | Mobile responsive app or Progressive Web App (PWA) |

---

</details>

---

## 📋 Regras de Execução

- Nunca altere ou delete repositórios existentes sem mostrar o plano antes e pedir autorização explícita.
- Use **Conventional Commits** (`feat:`, `docs:`, `refactor:`, `test:`, `chore:`) em todas as alterações sugeridas ou executadas.
- Este repositório destina-se a ser uma ferramenta utilizável de controle de gastos, não apenas um "portfolio piece".
- READMEs bilíngues (PT-BR & EN) são recomendados para todos os repositórios públicos.

---