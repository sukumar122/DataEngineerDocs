---
id: kubectl-setup
title: Kubectl Commands
slug: /kubectl/kubectl-basics
description: Learn kubectl basics with commonly used Kubernetes commands for clusters, pods, deployments, services, logs, and namespaces.
---

# Kubectl Setup

This document explains how to **install, configure, and verify kubectl access to a Kubernetes cluster** on both **Windows** and **Ubuntu (Linux)**.

> **Important:** First, make sure you are connected to the required **VPN** before starting the setup.

---

## WINDOWS SETUP

### Step 1: Download kubectl for Windows

Download kubectl using the following command:

```
curl.exe -LO "https://dl.k8s.io/release/v1.35.0/bin/windows/amd64/kubectl.exe"
```

### Step 2: Copy kubectl to tools folder

After the download is complete:

* Copy `kubectl.exe`
* Paste it into: `<home directory>/mydata/tools`

Refer: Creating Local Computer Folders Document

---

### Step 3: Set Environment Path

1. Go to **Windows Search** → search for **Environment Variables**
2. Click **Edit the system environment variables**
3. Click **Environment Variables**
4. Under **User System variables**, select **Path** → **Edit**

![alt text](images/Environmentpath.png)

5. Click **Browse** and add the `<mydata>/tools` folder

![alt text](images/environmentbrowse.png)

6. Click **OK → OK → OK** to save

---

### Step 4: Verify kubectl installation

1. Open **Windows Terminal**
2. Run:

```
kubectl version --client
```

If kubectl is installed correctly, it will show the client version.

![alt text](images/kubectlversion.png)

---

### Step 5: Create .kube folder

In your **home directory**, create a `.kube` folder.

Example path:

```
C:\Users\HOME\.kube
```

---

### Step 6: Configure kubeconfig

1. Download the `k8s-dev.yaml` file from the shared directory of configs/k8s-dev.yaml
2. Copy it into:

```
<home directory>\.kube
```

3. Rename k8s-dev.yaml to config
make sure file do not have .yaml extention. it should be config

```
config
```

---

### Step 7: Verify cluster access

Run the following command in **Windows Terminal**:

```
kubectl get nodes
```

✅ If no error appears and nodes are listed, kubectl access is successfully configured.

---

```
OUTPUT:
➜  Downloads kubectl get nodes
NAME       STATUS   ROLES    AGE   VERSION
k8s-node   Ready    <none>   10d   v1.31.14

```

## UBUNTU (LINUX) SETUP

### Step 1: Check current directory

```
pwd
```

Example output:

```
➜  pwd
/home/<username>
```

---


---

### Step 2: create .kube directory in your home directory

```
mkdir .kube
```

### Step 3: Explore mounted Windows drive (WSL)

```
ls -la /mnt/c/users/ADMIN/.kube

```

This helps locate the Windows `.kube` directory from Linux.

---

### Step 4: Verify home directory paths

```
pwd
ls -la /home/<username>
ls -la /home/<username>/.kube
```

---

### Step 5: Copy kubeconfig from Windows to Linux

Copy the config file from Windows to Linux `.kube` directory:

```
cp /mnt/c/users/ADMIN/.kube/config /home/<username>/.kube/
```

Verify:

```
ls -la /home/<username>/.kube
```

---

### Step 6: Verify kubectl access

Run:

```
kubectl get nodes
```

✅ If nodes are displayed without errors, kubectl is successfully configured on Ubuntu.

```
➜  Downloads kubectl get nodes
NAME       STATUS   ROLES    AGE   VERSION
k8s-node   Ready    <none>   10d   v1.31.14
```

