---
id: vi-editor-basic-commands
title: VI Editor Basic Commands
description: Learn vi editor essentials with this beginner-friendly guide covering navigation, editing, search, replace, commenting, and file operations with practical examples.
slug: /vi-editor-basic-commands
tags: [vi, vim, Linux, Editor, Terminal, Commands, Tutorial, text-editor, command-line]
keywords: [vi editor commands, vim basics, vi navigation, vi copy paste, vi search replace, vi comment lines, linux vi tutorial, vi editor for beginners, vim commands cheatsheet, vi insert mode, vi save and quit]
sidebar_position: 2
---



# VI EDITOR – BASIC COMMANDS

This page covers **basic vi editor commands** used for navigation, editing, searching, and saving files. It is suitable for **Linux / Ubuntu** beginners and interview preparation.

---

## OPENING / CREATING / EDITING FILES

### Open a file

* `vi filename` → Open existing file

### Create a new file

* `vi newfile.txt` → Creates file if it does not exist

### Edit an existing file

* `vi filename` → Open and edit the file

---

## VIEW FILE CONTENT (WITHOUT OPENING VI)

| Command        | Action                                            |
| -------------- | ------------------------------------------------- |
| `cat filename` | Display file content in terminal (read-only mode) |

Example:

```bash
cat hello.py
```

> `cat` is used to quickly view file content but **cannot edit** the file.

---

### List files in directory (from terminal)

```bash
ls
```

Example:

```bash
ls *.py
```

---

## MODES OF VI EDITOR

* **Command Mode** → Press `ESC`
* **Insert Mode** → Press `i`, `I`, `a`, `A`, `o`, or `O`

> By default, vi opens in **command mode**.

---

## CURSOR MOVEMENTS

| Key             | Action                 |
| --------------- | ---------------------- |
| `h`             | Move cursor left       |
| `l`             | Move cursor right      |
| `k`             | Move cursor up         |
| `j`             | Move cursor down       |
| `gg`            | Jump to top of file    |
| `G` (Shift + g) | Jump to bottom of file |

---

## PAGE UP / PAGE DOWN

| Command    | Action         |
| ---------- | -------------- |
| `Ctrl + f` | Page down      |
| `Ctrl + b` | Page up        |
| `Ctrl + d` | Half page down |
| `Ctrl + u` | Half page up   |

---

## INSERTING TEXT

| Command | Action                |
| ------- | --------------------- |
| `i`     | Insert before cursor  |
| `a`     | Insert after cursor   |
| `A`     | Insert at end of line |
| `o`     | New line below cursor |
| `O`     | New line above cursor |

---

## COPY & PASTE

| Command | Action             |
| ------- | ------------------ |
| `yy`    | Copy current line  |
| `5yy`   | Copy 5 lines       |
| `p`     | Paste below cursor |
| `P`     | Paste above cursor |

---

## UNDO / REDO

| Command    | Action                                   |
| ---------- | ---------------------------------------- |
| `u`        | Undo last change                         |
| `Ctrl + r` | Redo last undone change                  |
| `:e!`      | Undo all changes (reload file from disk) |

---

## CHARACTER OPERATIONS

| Command | Action                            |
| ------- | --------------------------------- |
| `x`     | Delete single character at cursor |
| `r`     | Replace a single character        |

---

## COMMENTING / UNCOMMENTING LINES

> vi does not have a single built‑in comment shortcut. Comments depend on language symbols like `#`, `//`, etc.

### Comment a single line

1. Move cursor to the line
2. Press `I` (Shift + i) → insert at beginning of line
3. Type comment symbol
4. Press `ESC`

Example:

```
I#
```

---

### Comment multiple lines (by range)

```
:4,10s/^/#/
```

Adds `#` at the start of lines **4 to 10**.

### Comment entire file

```
:%s/^/#/
```

---

### Uncomment multiple lines

```
:4,10s/^#//
```

Removes `#` from the start of lines **4 to 10**.

---

### Visual block comment method

1. Go to first line
2. Press `Ctrl + v` → Visual block mode
3. Select multiple lines
4. Press `Shift + i`
5. Type comment symbol
6. Press `ESC`

---

## TEXT SELECTION (VISUAL MODE)

| Command         | Action                             |
| --------------- | ---------------------------------- |
| `v`             | Select text character by character |
| `V` (Shift + v) | Select entire line                 |

---

## JUMP TO LINE NUMBER

* `:line_number` → Jump directly to a specific line

Example:

```bash
:25
```

(Jumps to line 25)

---

----|-------|
| `yy` | Copy current line |
| `5yy` | Copy 5 lines |
| `p` | Paste below cursor |
| `P` | Paste above cursor |

---

## DELETE LINE / TEXT

| Command | Action                  |
| ------- | ----------------------- |
| `dd`    | Delete current line     |
| `5dd`   | Delete 5 lines          |
| `dw`    | Delete a word           |
| `D`     | Delete till end of line |

### Delete Using Line Numbers

* `:3,7d` → Delete lines 3 to 7
* `:.,$d` → Delete from current line to end
* `:%d` → Delete all lines

---

## SEARCH STRING

| Command | Action          |
| ------- | --------------- |
| `/word` | Search forward  |
| `?word` | Search backward |
| `n`     | Next match      |
| `N`     | Previous match  |

---

## FIND AND REPLACE (IMPORTANT FOR JOBS)

| Command          | Action                      |
| ---------------- | --------------------------- |
| `:s/old/new/`    | Replace first match in line |
| `:s/old/new/g`   | Replace all in line         |
| `:%s/old/new/g`  | Replace all in file         |
| `:%s/old/new/gc` | Replace with confirmation   |

---

## SET LINE NUMBERS

* `:set number` → Show line numbers
* `:set nonumber` → Hide line numbers

---

## SAVE & QUIT COMMANDS

> Press `ESC` before using these commands

| Command       | Action              |
| ------------- | ------------------- |
| `:w`          | Save file           |
| `:w filename` | Save with new name  |
| `:q`          | Quit                |
| `:q!`         | Quit without saving |
| `:wq`         | Save and quit       |



## RUN A PROGRAM USING VI (UBUNTU)

### Step 1: Open file in vi

```bash
vi hello.py
```

### Step 2: Write code and save

* Press `i` to insert code
* Press `ESC`
* Type `:wq` and press Enter

### Step 3: Run the program

```bash
python3 hello.py
```

### Output Example

```text
hello this is my first vi editor program
```

---

✅ **Tip:** Practice these commands daily — vi becomes powerful once muscle memory develops.
