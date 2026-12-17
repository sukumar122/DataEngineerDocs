---
id: docker-basics
title: Docker Basics for New Members
sidebar_label: Docker Basics
description: A beginner-friendly guide to Docker image creation, tagging, pushing, and pulling images
---

# Introduction To Docker 

Docker is a tool that helps you **build**, **package**, and **run applications** in a lightweight, portable way using containers.  
Docker is widely used in **development**, **testing**, **CI/CD**, and **production** deployments.

---

## WHY Docker?

Docker helps us package an application along with everything it needs (code, libraries, runtime, configurations) into a single unit called an **image**.  
This ensures:

- The application runs the same on every system
- No “it works on my machine” problems
- Easy deployment and scaling
- Faster onboarding for new developers

This document will help you understand the **basic Docker workflow** used in real projects.


---

## Installing Docker

- Go to the official Docker website: https://www.docker.com

- Download Docker Desktop for your operating system (Windows / macOS / Linux).

- Run the installer and complete the setup.

- Start Docker Desktop and wait until it shows “Docker is running”.


**Verification for Installation**
```docker
docker --version
```
if the above codes run without showing error then the docker is installed successfully.

---

## Creating a Docker Image

### What is a Docker Image?

A Docker image is a **blueprint** of your application.  
It contains:

- Your application code
- Required dependencies
- Instructions on how to run the app

Images are created using a file called **Dockerfile**.

---

### Example Dockerfile (Simple Explanation)

```dockerfile
FROM node:18
WORKDIR /app
COPY . .
RUN npm install
CMD ["npm", "start"]
```

**Explanation:**

- `FROM` → Base image (Node.js environment)
- `WORKDIR` → Folder inside the container
- `COPY` → Copies project files
- `RUN` → Runs commands while building image
- `CMD` → Runs when container starts

---

### Build the Docker Image
Building a Docker creates a Image which is used to create container.

**Syntax:**
```bash
docker build -t <Image> <Directory> .
```
- here `-t` represents `name of tag`.

**Example:**
```bash
docker build -t my-app .
```

**Explanation:**

- `docker build` → Creates an image
- `-t my-app` → Names the image
- `.` → Uses current directory

After this, your image exists **locally** on your machine.

---

### Running the Docker Image
We create a container by running a docker image.

**Syntax:**
```docker
docker run <Image>
```
> To check the docker images we can use `docker images`. 

**Example:**
```docker
docker run -it my-app
```
This command:
- Creates a container
- Starts the application
- Uses the image as its base
- `-it` is used for interactive terminal

> we can use `docker ps` command to see running containers.

---

## Pushing Docker Image to a Private Dockerhub Repository

### Why Push Images?

Pushing images allows:

- Team members to pull and run the same image
- CI/CD pipelines to deploy automatically
- Central storage of application versions

---

### Login to Docker Registry

```bash
docker login
```

For private registries, credentials are required.
Follow the terminal commands to login succefully.

---

### Create a repository in docker hub
- Go to https://hub.docker.com/explore.
- Login into your docker account.
- Click on `My Hub` tag.
- click on `Create Repository` button and create a private repository.


---

### Push the Image
We push Image to docker hub to save our local container to remote.

**Syntax:**
```bash
docker push <dockerhub-username>/<repo-name>:<tag>
```

**Example:**
```bash
docker push my-private-repo/my-app:a1b2c3d
```

After this, the image is available remotely.

---

##  Pull Latest Docker Image from Remote

### Why Pull Images?

Pulling allows:

- Running the latest version of the app
- Easy environment setup
- Quick testing without building locally

---

### Pull the Latest Image

We use pull command to get repository from remote to local.

**Syntax:**

```bash
docker pull <repository>/<image>:latest
```

Or pull a specific version:

```bash
docker pull <repository>/<image>:<commit_id>
```

**Example:**
```bash
docker pull my-private-repo/my-app:a1b2c3d
```

---

### Run the Pulled Image

```bash
docker run -d -p 3000:3000 my-private-repo/my-app:a1b2c3d
```

**Explanation:**

- `-d` → Run in background
- `-p` → Port mapping
- Image runs exactly as built by the team

---

## Pushing Docker Image to a Private Github Repository (GHCR)
GitHub provides GitHub Container Registry (GHCR) to store Docker images securely inside GitHub.  

### Why Push Images to GitHub?

Pushing images to GitHub allows:  
- Storing Docker images along with source code.
- Secure private access using GitHub permissions.
- Easy integration with GitHub Actions (CI/CD).
- Versioning images using commit IDs or tags.

---
### Authentication with GitHub Container Registry

GitHub does NOT support normal username/password login.
You must use GitHub CLI (`gh`) or a Personal Access Token (PAT).

---

### Generating a new token.
- Open your github and go to settings.
- Scroll down and click `Developer Settings`.
- Go to `Personal Access Token` and click on `Token (Classic)`.
- Generate a token with following permissions:
    - `read:packages`
    - `write:packages`
- copy Genrated token.
> Note: It is Important to save that generated token if its loss then its gone forever.

---

### Login to Docker using Github

```bash
docker login ghcr.io -u <username> --password <password>
```

For private registries, credentials are required.
Follow the terminal commands to login succefully.
 
---
### Building the docker image for github

```bash
docker build -t ghcr.io/<github-username>/<repo-name>:<commit-id>-<label> -f <Dockerfile-path> .
```

---
### Pushing the Image into Github Container
We push Image to docker hub to save our local container to remote.

**Syntax:**
```bash
docker push ghcr.io/<github-username>/<repo-name>:<tag>
```

**Example:**
```bash
docker push ghcr.io/dev-epireum-com/docs.epireum.com:e6a673f-sai
```

After this, the image is available remotely.

---

##  Pulling Latest Docker Image from Github

We use pull command to get repository from remote to local.

**Syntax:**

```bash
docker pull ghcr.io/<github-username-or-org>/<image-name>:<tag>
```


**Example:**
```bash
docker pull ghcr.io/dev-epireum-com/docs.epireum.com:e6a673f
```

