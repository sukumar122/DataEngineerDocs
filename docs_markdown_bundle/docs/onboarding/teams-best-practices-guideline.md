---
sidebar_position: 2
---

# Team Best Practices Guidelines

This document outlines the best practices that every team member should follow in daily work.  
Use this page as a quick reference whenever needed.

---

## 1. Folder Structure Best Practices

Each user should maintain a clean and organized folder structure in their **home directory**.

### Standard Path

```

/home/<username>/mydata

```

### Inside `my-data`, create the following subfolders:

```

docs/    → Documents and notes
repo/    → Git repositories and project code
temp/    → Temporary files (can be deleted anytime)
tools/   → Scripts, binaries, or utility tools

```

### Why this matters

- Keeps files organized
- Avoids confusion between personal and project data
- Makes backups and troubleshooting easier

---

## 2. Git Commit Message Best Practices

Every commit **must have a clear and meaningful message**.

### Rules

- Always include the **ticket number**
- Clearly explain **what was done**
- Keep it short but descriptive
- Attach PR to the tasks


### Correct Example

```bash
git commit -m "docs: update Docusaurus sidebar files #55"
```

### Avoid

- Vague messages like:
  `update`, `changes done`, `fix bug`

> For the full commit message reference and examples, see git learning docs.
---

## 3. Pull Request (PR) Review Best Practices

When reviewing a Pull Request:

### What to do

- Carefully review **changed files**
- Read the **PR description**
- Add **constructive comments** for improvements

### Comment Guidelines

- Clearly explain **what the mistake is**
- Suggest **how to fix it**
- Be respectful and helpful

### Goal

- Help teammates solve tickets correctly
- Improve code quality
- Reduce back-and-forth delays

---

## 4. End of Day (EOD) Ticket Updates

At the **end of each working day**, update the ticket with your progress.

### What to include

- What work was completed today
- Any blockers or issues (if any)
- What will be done next (if applicable)

### Example Comment

```
Completed Docusaurus sidebar updates and fixed broken links.
Changes pushed and PR raised.
```
