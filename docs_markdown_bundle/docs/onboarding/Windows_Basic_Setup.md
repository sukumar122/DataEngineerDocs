---
title: Windows Basic Setup
sidebar_label: Windows Basic Setup
sidebar_position: 4
---

"This guide walks Windows users through installing and configuring the essential development tools needed for the team environment."

---

# 🖥️ Windows Setup Guide – Basic Developer Tools

This guide helps Windows users install and configure essential development tools:

- Windows Subsystem for Linux (WSL)
- Visual Studio Code
- Docker Desktop
- Git
- kubectl
- Windows Terminal

---

# Steps to Download Ubuntu (WSL) on Windows

1️⃣ Open this link:
https://apps.microsoft.com/detail/9NZ3KLHXDJP5?hl=en-us&gl=IN&ocid=pdpshare

2️⃣ Click Get or Install (opens Microsoft Store)

3️⃣ In Microsoft Store, click Install

4️⃣ Wait for download to complete

5️⃣ Open Start Menu → Ubuntu

6️⃣ First launch will ask you to create:

Username

Password

Done ✅

## Verify
```
wsl --status
```

---

# 2️⃣ Install Visual Studio Code

## Download

Go to:

```
https://code.visualstudio.com/download
```

## Install

- Download Windows installer
- Run setup
- Enable these options during install:
  - ✅ Add to PATH
  - ✅ Register Code as editor
  - ✅ Add “Open with Code” option

## Verify

```powershell
code --version
```

---

# 3️⃣ Install Docker Desktop

## Requirements

- WSL2 must be installed
- Virtualization enabled in BIOS

## Download

```
https://docs.docker.com/desktop/setup/install/windows-install/
```

## Install Steps

- Run installer
- Enable:
  - ✅ Use WSL2 backend

- Restart system if prompted

## Verify

Open terminal:

```bash
docker --version
docker run hello-world
```

[To learn more about docker click here](../technology/Docker.md)

---

# 4️⃣ Install Git

Follow the complete Git download and installation guide here:

[click here go to git page](../technology/git_docs.md)
### Configure Git
```bash
git config --global user.name "Your Name"

git config --global user.email "your.email@example.com"
```

### Get add verify

```bash
git config --list
```

---

# 5️⃣ Install kubectl (Kubernetes CLI)

Follow the official project documentation for kubectl download and installation steps:

[click here go to kubectl page](../technology/kubectl.md)


---

# 6️⃣ Install Windows Terminal

## Install from Microsoft Store

Search:

```
Windows Terminal
```

use this link

```
https://apps.microsoft.com/detail/9N0DX20HK701?hl=en-us&gl=IN&ocid=pdpshare

```

Install → Launch

## Set Default Profile

Inside Terminal Settings:

- Set **Ubuntu (WSL)** as default profile (recommended)

---

# ✅ Final Verification Checklist

Run these commands:

```bash
wsl --status
code --version
docker --version
git --version
kubectl version --client
```
