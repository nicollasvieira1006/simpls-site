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
| **Phase 3** | More detailed charts with Chart.js or D3.js |
| **Phase 5** | Mobile responsive app or Progressive Web App (PWA) |

---

## 📋 Execution Rules

- Never alter or delete repositories without showing the plan first and explicit authorization.
- Use **Conventional Commits** (`feat:`, `docs:`, `refactor:`, `test:`, `chore:`) in all suggested or executed changes.
- This repository is intended to be a usable expense control tool, not just a "portfolio piece".
- Bilingual READMEs (PT-BR & EN) are recommended for all public repositories.