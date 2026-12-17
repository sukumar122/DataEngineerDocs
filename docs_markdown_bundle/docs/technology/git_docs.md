---
id: git-getting-started
title:  Git Learing Docs
description: Comprehensive guide for Git usage, branching strategy, commit standards, and code review process. Includes detailed command explanations, workflows, and best practices.
slug: /git-getting-started
tags: [Git, Version Control, Onboarding, Code Review, Best Practices, Tutorial]
keywords: [git commands, git workflow, code review, pull request, branching strategy, git tutorial, version control]
sidebar_position: 1
---



🏷️ **Tags:** `Git` `Version Control` `Onboarding` `Code Review` `Best Practices`

---

## 📌 Why This Document Exists

🧭 **Purpose**
This document provides clear, consistent guidance on how we use **Git** in this project.

🎯 **Goals**
- Help new team members get started quickly
- Explain the **branching strategy**
- Define **commit standards**
- Describe the **code review process**

👥 **Who Should Read This**
- New joiners
- Interns & freshers
- Contributors to the repository

📘 **What You’ll Learn**
- How to clone and set up the repository
- How to create and manage branches
- How to raise and review Pull Requests (PRs)
- Best practices to avoid common Git mistakes


## Prerequisites

Before you start, make sure you have:

* Git installed:
  * For Windows: https://git-scm.com/install/windows
  * For Linux: https://git-scm.com/install/linux
  * For Mac: https://git-scm.com/install/mac

* Access to the project repository - Sign up for GitHub: https://github.com/

* A code editor (VS Code recommended)

* Basic command-line knowledge

----

## Check Git Installation
```bash
git --version
```
![Git version output](images/git_version.png)
---

## Initial Setup (One-Time)

### 1. Configure Git
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### 2. Important Git Commands
```bash
git init              # Start a new Git repository
git status            # Check current status
git add <file>        # Stage file(s) for commit one by one
git add .             # Stage all changes
git diff              # Show unstaged changes
git diff --staged     # Show staged changes
git commit -m "msg"	 # Save changes with a message
git branch            # List branches
git checkout -b       # Create new branch
git pull              # Get latest changes
git push              # Push changes
git clone <URL>       # Copy an existing repository
git log               # View commit history
```
 ### Quick Reference 

This section covers essential Git commands you'll use daily. Each command includes when to use it, expected output, and practical examples.

---

#### 2.1 Repository Initialization

##### `git init` - Start a New Git Repository

**When to use:**
- Starting a brand new project from scratch
- Converting an existing local project to use Git version control
- You're in a directory that doesn't have Git tracking yet

**Command:**
```bash
git init
```

![Git init command output](images/git_init.png)


---

#### 2.2 Checking Repository Status

##### `git status` - Check Current Status

**When to use:**
- **Before committing** - to see what changes are staged
- **After making changes** - to see which files were modified
- **When confused** - to understand your current repository state
- **Multiple times per day** - it's your most-used diagnostic command

**Command:**
```bash
git status
```


![Git status showing staged and unstaged files](images/git_status.png)

**Color-coded meaning:**
- 🔴 **Red files** = Modified but not staged
- 🟢 **Green files** = Staged and ready to commit
- ⚪ **Untracked files** = New files Git doesn't know about yet


#### 2.3 Staging Changes

##### `git add <file>` - Stage Specific Files

**When to use:**
- You want to commit only certain files, not everything
- You're making multiple unrelated changes and want separate commits
- You need fine-grained control over what goes into each commit

**Command:**
```bash
git add src/components/Login.js
```
![Git add command output](images/git_add.png)

**Multiple files:**
```bash
# Add multiple specific files
git add file1.js file2.css file3.html

# Add all files in a directory
git add src/components/

# Add all JavaScript files
git add *.js
```


##### `git add .` or `git add -A` - Stage All Changes

**When to use:**
- You want to commit all your changes at once
- All your changes are related to the same feature or fix
- You're confident about all modifications

**Command:**
```bash
# Stage all changes in current directory and subdirectories
git add .

# Stage ALL changes in entire repository (recommended)
git add -A
```

**Difference between `.` and `-A`:**
- `git add .` - Stages changes in current directory and below
- `git add -A` - Stages ALL changes everywhere in the repository (safer option)

**Expected Output:**
```
(No output means success)
```

**Before staging:**
```
C:\project> git status
On branch main
Changes not staged for commit:
        modified:   src/Login.js
        modified:   src/Home.js
        modified:   README.md

Untracked files:
        src/Register.js
        docs/guide.md
```

**After `git add -A`:**
```
C:\project> git status
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        modified:   src/Login.js
        modified:   src/Home.js
        modified:   README.md
        new file:   src/Register.js
        new file:   docs/guide.md
```
### git diff — Review Changes
 
 - git diff — show unstaged changes (changes not yet added with git add)

 - git diff --staged — show staged changes (what will be included in the next commit)

 - git diff main — compare current branch to main

 - A workflow tip: always run git diff --staged before committing to review what you are about to save

 - Explain the difference between unstaged and staged clearly

---
.
## git commit -m "msg"	Save changes with a message
# git commit - Save Changes to Repository
What is a Commit?
A commit is like a snapshot of your project at a specific point in time. It permanently saves your staged changes to the repository's history.

🎯 When to Use git commit:

After staging changes with git add
When you've completed a logical unit of work
Before switching branches
At the end of your work session
When you want to save a checkpoint


📋 Basic Usage
1. Simple Commit with Message
bashgit commit -m "Your commit message here"
Example:
bash git commit -m "feat: add user login functionality"

![Git commit command output](<images/commit .png>)


**Expected Output:**
```
[feature/user-login a1b2c3d] feat: add user login functionality
 3 files changed, 45 insertions(+), 2 deletions(-)
 create mode 100644 src/auth/login.js

2. Commit All Tracked Changes (Skip git add)
bashgit commit -a -m "Your commit message"
# or shorter
git commit -am "Your commit message"
What it does:

Stages all modified tracked files automatically
Does NOT stage new (untracked) files
Commits immediately

Example:
bashgit commit -am "fix: resolve navigation bug"
⚠️ Warning: This only works for modified files, not new files!

3. Commit with Detailed Message (Opens Editor)
bashgit commit
```

**What happens:**
- Opens your default text editor (usually Vim or VS Code)
- Allows you to write a detailed, multi-line commit message
- Useful for complex changes that need explanation

**Example in editor:**
```
feat: implement user authentication system

- Add JWT token generation
- Implement password hashing with bcrypt
- Create login and signup endpoints
- Add authentication middleware
- Update user model with password field

Resolves: #123
```

---

## 📖 **Commit Message Best Practices**

### **Good Commit Message Structure:**
```
<type>: <subject>

<body (optional)>

<footer (optional)>
Types:

feat: - New feature
fix: - Bug fix
docs: - Documentation changes
style: - Code formatting (no logic change)
refactor: - Code restructuring
test: - Adding tests
chore: - Maintenance tasks
perf: - Performance improvements

Examples:
✅ GOOD:
bashgit commit -m "feat: add email validation to signup form"
git commit -m "fix: resolve null pointer exception in user service"
git commit -m "docs: update API documentation for authentication"
git commit -m "refactor: simplify database query logic"
git commit -m "test: add unit tests for payment module"
❌ BAD:
bashgit commit -m "update"
git commit -m "fixes"
git commit -m "changes"
git commit -m "asdf"
git commit -m "done"

#### 2.4 Branch Management

##### `git branch` - List Branches

**When to use:**
- You want to see all available branches
- You need to confirm which branch you're currently on
- You're checking if a branch exists before creating it

**Command:**
```bash
# List local branches
git branch

# List all branches (including remote)
git branch -a

# List branches with last commit info
git branch -v
```
![Git branch command output](<images/git_branch.png>)

##### `git checkout -b` - Create and Switch to New Branch

**When to use:**
- Starting work on a new feature
- Creating a branch for a bug fix
- Experimenting with code without affecting main branch

**Command:**
```bash
git checkout -b feature/new-feature-name
```

C:\Users\ADMIN\mydata\Repo\git doc\docs.epireum.com\src\docs\docs\git_docs\images\chande branch.png

# Create and switch to new branch
C:\project> git checkout -b feature/user-profile
Switched to a new branch 'feature/user-profile'

# Verify you're on the new branch
C:\project> git branch
  main
  develop
* feature/user-profile
```

**Best practices for branch naming:**
```bash
# Feature branches
git checkout -b feature/PROJ-123-user-authentication
git checkout -b feature/add-payment-gateway

# Bug fix branches
git checkout -b bugfix/PROJ-456-login-crash
git checkout -b bugfix/fix-navbar-alignment

# Hotfix branches
git checkout -b hotfix/critical-security-patch
```

**Visual example:**
```
C:\project> git checkout -b feature/38-git-docs
Switched to a new branch 'feature/38-git-docs'

C:\project> git branch
  main
  develop
* feature/38-git-docs

C:\project> git status
On branch feature/38-git-docs
nothing to commit, working tree clean
```
![Git change branch ](<images/change_branch.png>)
---

#### 2.5 Syncing with Remote Repository

##### `git pull` - Get Latest Changes

**When to use:**
- **Before starting work** - to get the latest code
- **Before creating a new branch** - to branch from latest code
- **When teammate pushes changes** - to sync your local copy
- **To resolve "behind remote" message**

**Command:**
```bash
git pull
```

**Expected Output (No changes):**
```
Already up to date.
```

**Expected Output (With updates):**
```
remote: Enumerating objects: 12, done.
remote: Counting objects: 100% (12/12), done.
remote: Compressing objects: 100% (8/8), done.
remote: Total 8 (delta 4), reused 0 (delta 0), pack-reused 0
Unpacking objects: 100% (8/8), done.
From https://github.com/username/project
   a1b2c3d..f4e5d6c  main     -> origin/main
Updating a1b2c3d..f4e5d6c
Fast-forward
 src/components/Header.js | 15 ++++++++++-----
 src/styles/main.css      |  8 ++++++--
 2 files changed, 16 insertions(+), 7 deletions(-)
```

**With specific branch:**
```bash
git pull origin main
```

**Visual example:**
```
C:\project> git pull
remote: Enumerating objects: 5, done.
remote: Counting objects: 100% (5/5), done.
remote: Compressing objects: 100% (3/3), done.
remote: Total 3 (delta 2), reused 0 (delta 0)
Unpacking objects: 100% (3/3), done.
From https://github.com/mycompany/project
   3c4d5e6..7f8e9d0  feature/38-git-docs -> origin/feature/38-git-docs
Updating 3c4d5e6..7f8e9d0
Fast-forward
 docs/git-guide.md | 45 +++++++++++++++++++++++++++++++++++++++++++--
 1 file changed, 43 insertions(+), 2 deletions(-)
```

**Merge conflict scenario:**
```
C:\project> git pull
Auto-merging src/config.js
CONFLICT (content): Merge conflict in src/config.js
Automatic merge failed; fix conflicts and then commit the result.
```

---

##### `git push` - Upload Local Commits

**When to use:**
- **After committing changes** - to backup and share your work
- **End of work session** - to save progress remotely
- **Before creating a Pull Request** - to make code reviewable
- **Multiple times a day** - to keep remote in sync

**Command:**
```bash
# Push to remote branch
git push origin feature/branch-name

# First time pushing a new branch
git push -u origin feature/branch-name
```

![Git push command output](images/push.png)

**Expected Output (Success):**
```
Enumerating objects: 8, done.
Counting objects: 100% (8/8), done.
Delta compression using up to 8 threads
Compressing objects: 100% (5/5), done.
Writing objects: 100% (5/5), 1.24 KiB | 1.24 MiB/s, done.
Total 5 (delta 3), reused 0 (delta 0)
remote: Resolving deltas: 100% (3/3), completed with 2 local objects.
To https://github.com/username/project.git
   a1b2c3d..f4e5d6c  feature/user-login -> feature/user-login
```

**First push of new branch:**
```
C:\project> git push origin feature/38-git-docs
Enumerating objects: 4, done.
Counting objects: 100% (4/4), done.
Delta compression using up to 8 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (3/3), 856 bytes | 856.00 KiB/s, done.
Total 3 (delta 1), reused 0 (delta 0)
remote: 
remote: Create a pull request for 'feature/38-git-docs' on GitHub by visiting:
remote:   https://github.com/username/project/pull/new/feature/38-git-docs
remote: 
To https://github.com/username/project.git
 * [new branch]      feature/38-git-docs -> feature/38-git-docs
```

**Setting upstream (tracking):**
```bash
C:\project> git push -u origin feature/38-git-docs
Branch 'feature/38-git-docs' set up to track remote branch 'feature/38-git-docs' from 'origin'.
```

**After setting upstream, you can just use:**
```bash
git push  # Automatically pushes to tracked branch
```

**Error scenario (need to pull first):**
```
C:\project> git push
To https://github.com/username/project.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to 'https://github.com/username/project.git'
hint: Updates were rejected because the remote contains work that you do
hint: not have locally. This is usually caused by another repository pushing
hint: to the same ref. You may want to first integrate the remote changes
hint: (e.g., 'git pull ...') before pushing again.
```

**Solution:**
```bash
git pull  # Get latest changes
git push  # Try pushing again
```

---

#### 2.6 Repository Cloning

##### `git clone <URL>` - Copy an Existing Repository

**When to use:**
- **Joining an existing project** - downloading the codebase
- **Contributing to open source** - getting a local copy
- **Setting up on new machine** - fresh installation
- **First time accessing a repository**

**Command:**
```bash
git clone https://github.com/username/repository-name.git
```

![Git clone command output](images/git_clone.png)

**Expected Output:**
```
Cloning into 'repository-name'...
remote: Enumerating objects: 245, done.
remote: Counting objects: 100% (245/245), done.
remote: Compressing objects: 100% (167/167), done.
remote: Total 245 (delta 98), reused 198 (delta 65), pack-reused 0
Receiving objects: 100% (245/245), 1.24 MiB | 2.35 MiB/s, done.
Resolving deltas: 100% (98/98), done.
```

**Step-by-step example:**
```bash
# Navigate to where you want the project
C:\Users\ADMIN> cd projects

# Clone the repository
C:\Users\ADMIN\projects> git clone https://github.com/epireum/docs.git
Cloning into 'docs'...
remote: Enumerating objects: 156, done.
remote: Counting objects: 100% (156/156), done.
remote: Compressing objects: 100% (98/98), done.
remote: Total 156 (delta 47), reused 134 (delta 35), pack-reused 0
Receiving objects: 100% (156/156), 876.45 KiB | 1.85 MiB/s, done.
Resolving deltas: 100% (47/47), done.

# Navigate into cloned repository
C:\Users\ADMIN\projects> cd docs

# Verify it's a Git repository
C:\Users\ADMIN\projects\docs> git status
On branch main
Your branch is up to date with 'origin/main'.

nothing to commit, working tree clean
```

**Clone with custom directory name:**
```bash
git clone https://github.com/username/repo.git my-custom-name
```

**Output:**
```
Cloning into 'my-custom-name'...
```

**Visual example with full workflow:**
```
C:\projects> git clone https://github.com/company/project.git
Cloning into 'project'...
remote: Enumerating objects: 1234, done.
remote: Counting objects: 100% (1234/1234), done.
remote: Compressing objects: 100% (789/789), done.
Receiving objects:  45% (556/1234), 2.34 MiB | 3.12 MiB/s

[Progress bar fills up...]

Receiving objects: 100% (1234/1234), 8.92 MiB | 3.45 MiB/s, done.
Resolving deltas: 100% (567/567), done.

C:\projects> cd project

C:\projects\project> dir
 Directory of C:\projects\project

01/07/2026  11:45 AM    <DIR>          .
01/07/2026  11:45 AM    <DIR>          ..
01/07/2026  11:45 AM    <DIR>          .git
01/07/2026  11:45 AM             2,456 README.md
01/07/2026  11:45 AM    <DIR>          src
01/07/2026  11:45 AM    <DIR>          docs
01/07/2026  11:45 AM             1,234 package.json
```

---

#### 2.7 Viewing History

##### `git log` - View Commit History

**When to use:**
- **Reviewing what changed** - seeing recent commits
- **Finding who made changes** - tracking responsibility
- **Before reverting** - identifying commit hashes
- **Understanding project timeline** - seeing development flow

**Command:**
```bash
git log
```

**Expected Output:**
```
commit f4e5d6c7a8b9c0d1e2f3a4b5c6d7e8f9 (HEAD -> feature/38-git-docs, origin/feature/38-git-docs)
Author: John Doe <john.doe@example.com>
Date:   Tue Jan 7 14:30:22 2026 +0530

    feat: add comprehensive git documentation with examples

commit a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6
Author: Jane Smith <jane.smith@example.com>
Date:   Tue Jan 7 10:15:48 2026 +0530

    fix: resolve merge conflict in config file

commit 7f8e9d0a1b2c3d4e5f6a7b8c9d0e1f2
Author: John Doe <john.doe@example.com>
Date:   Mon Jan 6 16:45:33 2026 +0530

    docs: update README with installation instructions
```

**Compact one-line format:**
```bash
git log --oneline
```

**Output:**
```
f4e5d6c (HEAD -> feature/38-git-docs) feat: add comprehensive git documentation
a1b2c3d fix: resolve merge conflict in config file
7f8e9d0 docs: update README with installation instructions
3c4d5e6 feat: implement user authentication
9e8f7d6 refactor: improve error handling
5d6e7f8 Initial commit
```

**With file changes:**
```bash
git log --stat
```

**Output:**
```
commit f4e5d6c7a8b9c0d1e2f3a4b5c6d7e8f9
Author: John Doe <john.doe@example.com>
Date:   Tue Jan 7 14:30:22 2026 +0530

    feat: add comprehensive git documentation with examples

 docs/git-guide.md | 245 ++++++++++++++++++++++++++++++++++++++++++++++++++
 README.md         |   5 +-
 2 files changed, 248 insertions(+), 2 deletions(-)
```

**Graphical representation:**
```bash
git log --graph --oneline --all
```

**Output:**
```
* f4e5d6c (HEAD -> feature/38-git-docs) feat: add git docs
| * a1b2c3d (feature/user-auth) feat: add JWT authentication
|/  
* 7f8e9d0 (main, develop) docs: update README
* 3c4d5e6 feat: implement user login
* 9e8f7d6 refactor: improve error handling
* 5d6e7f8 Initial commit
```

**Limit number of commits:**
```bash
# Show last 5 commits
git log --oneline -5
```

**Filter by author:**
```bash
git log --author="John Doe"
```

**Filter by date:**
```bash
git log --since="2 weeks ago"
git log --after="2026-01-01" --before="2026-01-07"
```

**Visual example:**
```
C:\project> git log --oneline --graph --all --decorate
* f4e5d6c (HEAD -> feature/38-git-docs, origin/feature/38-git-docs) feat: comprehensive git docs
* a1b2c3d fix: resolve config conflict
| * 3c4d5e6 (feature/user-auth) feat: add JWT tokens
| * 9e8f7d6 feat: implement login endpoint
|/
* 7f8e9d0 (origin/main, origin/develop, main, develop) docs: update README
* 5d6e7f8 chore: project setup
```

---


### Pro Tips

**🔍 Use `git status` liberally**
```bash
# Good workflow
git status          # Check before changes
# ... make changes ...
git status          # Check what changed
git add -A
git status          # Verify staging
git commit -m "..."
git status          # Confirm commit
```

**📝 Commit messages matter**
```bash
# Bad
git commit -m "update"

# Good
git commit -m "feat: add user profile validation logic"
```

**🔄 Pull before push**
```bash
git pull   # Always pull first
git push   # Then push
```

** Branch naming conventions**
```bash
feature/TICKET-123-description
bugfix/login-error
hotfix/critical-security-patch
```

---

## Branching Strategy

We follow a feature-based branching model:

* **main / master** → Stable, production-ready code
* **develop** → Integration branch for ongoing work (if used)
* **feature/*** → New features or tasks
* **bugfix/*** → Bug fixes
* **hotfix/*** → Urgent production fixes

---

## Workflow

### 1. Create a Feature Branch
```bash
git checkout -b feature/<task-id>-short-description
```

### 2. Stage Changes
```bash
git add .
# or
git add -A
```

### 3. Commit Changes
```bash
git commit -m "feat: add login validation"
```

**Commit Message Guidelines:**

* Use present tense
* Be clear and concise
* Prefix examples:
  * `feat:` new feature
  * `fix:` bug fix
  * `docs:` documentation
  * `refactor:` code improvement

### 4. Push Changes
```bash
git push origin feature/<branch-name>
```

---

## Pull Request (PR) / Merge Request (MR) Process

### 1. Create a Pull Request

* **Base branch:** `develop` (or `main` as per project)
* **Compare branch:** your `feature/*` branch
* Add a clear title and description

### 2. PR Description Should Include

* What was changed
* Why it was changed
* Screenshots/logs (if UI or behavior change)
* Related task/ticket ID

---

## Review Process

### Why Review Is Important

* Improves code quality
* Catches bugs early
* Ensures coding standards
* Shares knowledge across the team



## Review Process – Step by Step

1. **Create a Feature Branch**
   - Developer creates a new branch from the main or develop branch.
   - Example:
     ```bash
     git checkout -b feature/short-description
     ```

2. **Implement the Changes**
   - Write clean, readable, and well-structured code.
   - Follow project coding standards and naming conventions.

3. **Commit the Changes**
   - Commit small, logical changes with clear messages.
   - Example:
     ```bash
     git commit -m "Add basic Docusaurus setup"
     ```

4. **Push the Branch to Remote**
   - Push your feature branch to the remote repository.
   - Example:
     ```bash
     git push origin feature/short-description
     ```

5. **Create a Pull Request (PR)**
   - Open a PR from your feature branch to the target branch (main/develop).
   - Add a clear title and description explaining:
     - What changes were made
     - Why the changes were needed

6. **Assign Reviewer(s)**
   - Assign at least one reviewer as per team guidelines.
   - Reviewer is notified automatically.

7. **Code Review by Reviewer**
   - Reviewer checks:
     - Code logic and correctness
     - Code structure and readability
     - Naming conventions and formatting
     - Possible bugs or edge cases
   - Reviewer adds comments or suggestions on the PR if needed.

8. **Update Based on Feedback**
   - Author reviews comments and makes required changes.
   - Push updated commits to the same branch (PR updates automatically).

9. **Re-Review**
   - Reviewer rechecks the updated code.
   - Additional comments may be added if required.

10. **Approval**
    - Once all comments are resolved, reviewer approves the PR.

11. **Merge the PR**
    - Approved PR is merged into the target branch.
    - Follow the team’s merge strategy (Squash / Merge / Rebase).

12. **Delete the Feature Branch (Optional but Recommended)**
    - After successful merge, delete the feature branch to keep the repo clean.


---

## Merging Rules

* Squash or rebase commits if required
* Ensure CI/tests pass
* Delete the feature branch after merge

---

## Best Practices

* Pull before starting work
* Keep commits small and meaningful
* Push frequently
* Never commit secrets or credentials
* Resolve conflicts carefully

---

## Summary

This Git workflow ensures:

* Clean and stable codebase
* Easy collaboration
* Smooth onboarding for new members