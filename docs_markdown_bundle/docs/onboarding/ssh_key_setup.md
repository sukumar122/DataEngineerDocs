---
id: ssh-key-based-authentication
title: SSH Key-Based Authentication
description: Comprehensive guide to configuring passwordless SSH access using public–private key authentication. Includes setup steps, verification, security best practices, and real-world DevOps usage.
slug: /ssh-key-based-authentication
tags: [SSH, Linux, Security, DevOps, Authentication, Tutorial]
keywords:
  [
    ssh key authentication,
    passwordless ssh,
    ssh authorized_keys,
    linux ssh security,
    devops ssh,
  ]
sidebar_position: 8
---

## SSH Key-Based Authentication (Passwordless Login)

SSH key-based authentication is:

- More secure (uses public–private key cryptography)
- Faster (no password prompts)
- Standard practice in production and DevOps environments

---

## Prerequisites

- Windows system with OpenSSH installed
- Access to the server using an admin user (e.g., `sysadmin`)
- Linux server (Ubuntu 22.04 LTS in this example)
- DNS or hostname access (e.g., `echo.dev.lan`)

---

## High-Level Process

1. Connect to the server using an admin user
2. Create a new Linux user
3. Login as the new user
4. Generate or copy SSH public key from local system
5. Configure `authorized_keys` on the server
6. Verify passwordless SSH login

---

## Step-by-Step Instructions

## Step 1: Connect to Server Using Admin User

From your local Windows machine:

```bash
ssh sysadmin@echo.dev.lan
```

![alt text](<img/ssh_login _id.png>)

On first connection, confirm the host fingerprint:

```text
Are you sure you want to continue connecting (yes/no)? yes
```

---

## Step 2: Create a New User on the Server

Once logged in as `sysadmin`:

```bash
sudo useradd -m -s /bin/bash username
sudo passwd username
```

> ⚠️ Username should be the same as the Mattermost username.

![alt text](img/user_name_password.png)
This will:

- Create `/home/username`
- Set a temporary password

Exit admin session:

```bash
exit
```

---

## Step 3: Login as the New User

From your local system:

```bash
ssh username@echo.dev.lan
```

![Login with new user](img/with_user_name.png)

You should successfully log in using the password.

Use the pwd command to verify the home directory of the logged-in user:

```bash
pwd
```

Expected output:

/home/username

![Check working directory](img/pwd.png)

---

Start a Bash shell (if required):

```bash
bash
```

## Step 4: Create `.ssh` Directory on Server

On the server (as the new user):

```bash
mkdir -p ~/.ssh
```

![Create .ssh directory](img/mk.jpeg)

---

## Step 5: Add Public Key to `authorized_keys`

### 1. Open the file

```bash
nano ~/.ssh/authorized_keys
```

![Open authorized_keys](img/authorized_keys.jpeg)

### 2. Paste your public key

On Windows, the public key is located at:

```text
<home_folder>/.ssh
```

Example files:

- `id_rsa.pub`
- `id_ed25519.pub`

---

## ✅ **Helper: How to Create SSH Public & Private Keys**

### When do you need this?

If the files below do **not** exist in `<home_folder>/.ssh`:

- `id_rsa.pub`
- `id_ed25519.pub`

You must generate an SSH key pair first.

---

## 🔐 Generate SSH Key Pair (Recommended)

### Step 1: Open a terminal on your local machine

- Linux / macOS → Terminal
- Windows → PowerShell or Command Prompt (OpenSSH)

---

### Step 2: Generate an SSH key (ED25519 – Recommended)

```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

When prompted:

- **File location** → Press **Enter** (default)
- **Passphrase** → Optional (recommended for security)

This creates:

- **Private key**: `<home_folder>/.ssh/id_ed25519`
- **Public key**: `<home_folder>/.ssh/id_ed25519.pub`

---

### Alternative: RSA Key (If ED25519 is not supported)

```bash
ssh-keygen -t rsa -b 4096 -C "your_email@example.com"
```

Creates:

- `id_rsa`
- `id_rsa.pub`

---

## 📁 Verify Key Files

Check the `.ssh` directory:

```bash
ls ~/.ssh
```

You should see:

```text
id_ed25519
id_ed25519.pub
```

(or `id_rsa` / `id_rsa.pub`)

---

## 📌 Important Notes

- 🔒 **Private key** (`id_ed25519`, `id_rsa`)
  - Never share
  - Must stay on your local machine

- 🔓 **Public key** (`*.pub`)
  - Safe to copy
  - Added to `authorized_keys` on the server

---


---

![Paste SSH public key](img/key_paste.jpeg)

Save and exit:

- **Ctrl + O** → Enter
- **Ctrl + X**

---

## Step 6: Set Correct Permissions

```bash
chmod 700 ~/.ssh
chmod 600 ~/.ssh/authorized_keys
```

![Set SSH permissions](img/Permissions.jpeg)

> ⚠️ SSH will **reject key-based login** if permissions are incorrect.

---

## Step 7: Test Passwordless Login

Exit the session:

```bash
exit
```

Reconnect from your local machine:

```bash
ssh username@echo.dev.lan
```

![Passwordless login](img/with_out_pss_login.jpeg)

✅ You should now be logged in **without a password prompt**.

---

## Verification Checklist

- No password prompt during SSH login
- User lands in `/home/username`
- SSH connection succeeds using private key

---

## Security Best Practices (Optional)

After verification, harden SSH:

Edit config file:

```bash
sudo nano /etc/ssh/sshd_config
```

Recommended values:

```text

PasswordAuthentication no

PermitRootLogin no
```

Restart SSH service:

```bash
sudo systemctl restart ssh
```

---

## Conclusion

SSH key-based authentication is the recommended and secure method for accessing servers in real-world environments.

This setup:

- Improves security
- Reduces login time
- Aligns with DevOps and industry best practices

```

