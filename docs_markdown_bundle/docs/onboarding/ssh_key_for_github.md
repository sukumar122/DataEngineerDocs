---
sidebar_position: 7
---

# Configure GitHub Access Using SSH

This guide explains how to configure GitHub so you can **pull repositories using Git over SSH**. It covers **SSH key generation**, **registering the key with GitHub**, **local SSH setup**, and **testing the connection**.

---

## 1. Prerequisites

- Git installed
- A GitHub account
- Terminal access (Linux / macOS / Git Bash / PowerShell)

Verify Git:

```bash
git --version
```

 ![alt text](img/git_version.png)

## 2. Generate an SSH Key

Generate a new SSH key pair (recommended: Ed25519):

```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

### When prompted, just press **Enter** for all questions:

```text
Enter file in which to save the key: [Press Enter]
Enter passphrase (empty for no passphrase): [Press Enter]
Enter same passphrase again: [Press Enter]
```

This uses the default location and creates:

- **Private key** → `~/.ssh/id_ed25519`
- **Public key** → `~/.ssh/id_ed25519.pub`

If your system doesn’t support Ed25519, use RSA:

```bash
ssh-keygen -t rsa -b 4096 -C "your_email@example.com"
```

---

## 3. Register the SSH Key in GitHub

1. Copy the public key:

```bash
cat ~/.ssh/id_ed25519.pub
```

2. Go to **GitHub → Settings → SSH and GPG keys**
3. Click **New SSH key**
4. Paste the key
5. Give it a title (e.g., _Laptop SSH Key_)
6. Click **Add SSH key**

---

## 4. Test the SSH Connection

Test connectivity with GitHub:

```bash
ssh -T git@github.com
```

### Expected output:

```text
Hi <username>! You've successfully authenticated, but GitHub does not provide shell access.
```

If you see this message, **SSH is working correctly**.

---

## 5. Clone or Pull a Repository Using SSH

### Clone using SSH:

```bash
git clone git@github.com:dev-epireum-com/docs.epireum.com.git
```

### Pull changes:

```bash
git pull
```

---

## 6. Common Issues & Fixes

**Permission denied (publickey)**

- Ensure the correct key is added to GitHub
- Check `ssh-add -l`

**Wrong remote URL**

```bash
git remote -v
```

Change HTTPS to SSH:

```bash
git remote set-url origin git@github.com:username/repository.git
```

---

## 7. Summary

- Generate SSH key
- Add key to SSH agent
- Register public key in GitHub
- Test connection
- Use SSH URL for Git operations

Your GitHub SSH setup is now complete 🚀
