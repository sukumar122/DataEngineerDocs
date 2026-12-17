---
sidebar_position: 5
---

# Windows Internal Commands – Complete Guide

This document explains commonly used **Windows internal commands**, mainly used in **Command Prompt (CMD)** for file handling, system info, networking, and environment management.

---

## 1. Folder Creation & Navigation Commands

### `cd`

Changes the current directory.

```cmd
cd Documents
```

### `cd ..`

Moves one level up (parent directory).

```cmd
cd ..
```

### `cd \`

Moves to the root directory of the current drive.

```cmd
cd \
```

### `cls`

Clears the Command Prompt screen.

```cmd
cls
```

### `tree`

Displays the folder structure of a directory in a tree format.

```cmd
tree
```

### `explorer .`

Opens the current directory in **File Explorer**.

```cmd
explorer .
```

---

## 2. Folder Creation & Deletion

### `mkdir` / `md`

use `mkdir` or `md` to create directory

```cmd
mkdir TestFolder
md TestFolder
```

### `rmdir` / `rd`

Deletes a directory.

- Remove empty folder:

```cmd
rmdir TestFolder
```

- Remove directory with all files:

```cmd
rd /s /q TestFolder
```

---

## 3. File Operations

**Relative Path:**
A relative path shows the location of a file or folder based on the current file’s location.

- It does not start from the root (/ or C:\)
- It depends on where you are right now

**Absolute Path:**
An absolute path shows the full path starting from the root directory.

- It always starts from the beginning of the system
- It does not depend on current location

### `copy`

Copies files from one location to another.

```cmd
copy file1.txt D:\Backup\
```

### `move`

Moves files or folders.

```cmd
move file1.txt D:\Docs\
```

### `del`

Deletes files.

```cmd
del file1.txt
```

### `ren`

Renames a file or folder.

```cmd
ren oldname.txt newname.txt
```

---

## 4. Directory Listing Commands

### `dir`

Lists files and folders in the current directory.

```cmd
dir
```

### `dir /w`

Lists files in **wide format**.

```cmd
dir /w
```

### `dir /a`

Displays all files including **hidden and system files**.

```cmd
dir /a
```

---

## 5. Hidden Files & File Extensions

- Hidden files are not shown by default.
- Use:

```cmd
dir /a:h
```

To show file extensions permanently:

- File Explorer → View → Show → **File name extensions**

---

## 6. Environment Variables

### `set`

Displays all environment variables.

```cmd
set
```

Set a temporary variable:

```cmd
set JAVA_HOME=C:\Java
```

### `path`

Shows or sets executable paths.

```cmd
path
```

Add a path temporarily:

```cmd
set path=%path%;C:\MyApp
```

---

## 7. Echo Command

### `echo`

Displays text or controls command echoing.

```cmd
echo Hello World
```

Turn off command display:

```cmd
echo off
```

---

## 8. System Information Commands

### `ver`

Displays Windows version.

```cmd
ver
```

### `systeminfo`

Shows detailed system configuration.

```cmd
systeminfo
```

### `hostname`

Displays computer name.

```cmd
hostname
```

### `whoami`

Displays current logged-in user.

```cmd
whoami
```

---

## 9. Network Commands

### `ipconfig`

Shows IP address and network details.

```cmd
ipconfig
```

### `ping`

Tests connectivity to another system.

```cmd
ping google.com
```

### `tracert`

Traces the route to a destination.

```cmd
tracert google.com
```

### `netstat -an`

Displays active network connections and ports.

```cmd
netstat -an
```

### `nslookup`

Checks DNS records.

```cmd
nslookup google.com
```

---

## 10. File Viewing & Paging

### `type`

Displays the contents of a text file.

```cmd
type file.txt
```

### `dir | more`

Shows directory listing **page by page**.

```cmd
dir | more
```

---
