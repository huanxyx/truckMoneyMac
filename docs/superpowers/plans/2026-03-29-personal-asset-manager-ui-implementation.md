# Personal Asset Manager UI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a desktop-first HTML prototype for the personal asset manager UI defined in the approved spec.

**Architecture:** Use a single `index.html` prototype with embedded CSS and minimal JavaScript so the whole UI can be opened directly in a browser without any build step. The page will render a left icon rail, contextual middle pane, and a rich right content pane with overview, accounts, and reports sections represented in one coherent screen.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript

---

### Task 1: Create the prototype entry file

**Files:**
- Create: `index.html`

- [ ] **Step 1: Define the document shell**

Create a semantic HTML document with `<head>`, viewport metadata, title, and a top-level app container for the three-column desktop layout.

- [ ] **Step 2: Add the visual system**

Define CSS variables for the warm neutral palette, typography pairings, spacing scale, shadows, and card treatments described in the spec.

- [ ] **Step 3: Add the structural layout**

Build the left icon rail, middle contextual pane, and right main content area so the prototype reflects the approved information architecture.

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: add asset manager html prototype shell"
```

### Task 2: Implement the overview experience

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Add the overview header**

Render the overview title, status summary, time range chips, and sync badge in the main content header.

- [ ] **Step 2: Add the hero metrics**

Implement the large net asset card plus monthly income, expense, balance, and investment status cards.

- [ ] **Step 3: Add the analysis section**

Implement asset allocation, account ranking, fixed-cost reminders, and monthly trend panels using static HTML/CSS chart treatments.

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: add overview dashboard content"
```

### Task 3: Implement accounts and reports panels

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Add the account navigation pane**

Render grouped account lists, search input, and account summaries in the center column.

- [ ] **Step 2: Add the account detail views**

Render a representative investment-account detail area with tabs, position summary, chart zone, and transaction table.

- [ ] **Step 3: Add the reports preview**

Render a reports section preview with dimension tabs and key chart cards for account, category, payee, and investment analysis.

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: add account and report prototype sections"
```

### Task 4: Add interaction polish and responsive fallback

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Add minimal interactions**

Add small vanilla JavaScript behaviors for tab switching, navigation state styling, and range chip toggling if needed.

- [ ] **Step 2: Add responsive behavior**

Add CSS breakpoints so the layout compresses cleanly on narrower screens without collapsing the design.

- [ ] **Step 3: Verify in browser**

Open `index.html` in a browser and check that the layout, visual hierarchy, and interactions render correctly.

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: polish asset manager prototype"
```
