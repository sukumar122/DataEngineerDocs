---
id: developer-folder-structure
title: Folders Best Practices
description: Step-by-step guide to creating a standardized folder structure and development environment across Windows, macOS, and Linux. Covers naming conventions, PATH configuration, tool setup,and best practices.
slug: /developer-folder-structure
tags:
  [
    Developer Onboarding,
    Folder Structure,
    Environment Setup,
    System Configuration,
    Project Organization,
    Cross-Platform,
    Dev Standards,
    Best Practices,
  ]
keywords:
  [
    developer folder structure,
    environment setup,
    project organization,
    system configuration,
    onboarding guide,
    cross platform setup,
    development best practices,
  ]

sidebar_position: 1
---

## Folder Structure Setup Guide

This guide provides step-by-step instructions for creating a standardized folder structure across Windows, macOS, and Linux operating systems .

## Overview

 The folder structure consists of the following directories:

• mydata - Main parent directory for all project-related work

• repo - Clone project repositories here

• docs - Manage documents like text files, notes, and documentation

• tools - Store project management tools (e.g., kubectl)

• temp - Temporary folder for experiments and testing

• .ssh - SSH configuration and keys (created in home directory)

• .kube - Kubernetes configuration (created in home directory)

## Naming Conventions

• Always use lowercase for folder and file names

• No spaces - use underscores instead (e.g., my_file.txt)

• Show file extensions - configure your operating system to display file extensions

## Important Rules

Critical: Do not create any project-related folders or files outside of the mydata directory. All project work must be organized within mydata and its subdirectories.

## Windows Setup

### Step 1: Configure File Explorer

First, configure Windows to show hidden files and file extensions:

• Open File Explorer

• Click on the 'View' menu

• Click on 'Options' or 'Folder Options'

• In the View tab:

- Check 'Show hidden files, folders, and drives'
- Uncheck 'Hide extensions for known file types'

• Click 'Apply' and 'OK'

### Step 2: Create Folder Structure

Open Command Prompt (cmd) or PowerShell and run the following commands:

```bash
 Navigate to your user home directory
cd %USERPROFILE%

 Create the main mydata directory and subdirectories
mkdir mydata
cd mydata
mkdir repo docs tools temp

 Create .ssh and .kube in home directory
cd %USERPROFILE%
mkdir .ssh .kube
```

### Step 3: Add Tools Directory to System PATH

• Right-click on 'This PC' or 'My Computer' and select 'Properties'

• Click on 'Advanced system settings'

• Click on 'Environment Variables'

• Under 'System variables' or 'User variables', find and select 'Path'

• Click 'Edit'

• Click 'New' and add: %USERPROFILE%\mydata\tools

• Click 'OK' to close all dialogs

## macOS Setup

### Step 1: Configure Finder

Configure Finder to show hidden files and file extensions:

• Open Finder

• Press Command + Shift + . (period) to show hidden files

• Go to Finder > Preferences > Advanced

• Check 'Show all filename extensions'

### Step 2: Create Folder Structure

Open Terminal and run the following commands:

```bash
 Navigate to home directory
cd ~

 Create the main mydata directory and subdirectories
mkdir -p mydata/\{repo,docs,tools,temp\}

 Create .ssh and .kube in home directory
mkdir -p ~/.ssh ~/.kube
```

### Step 3: Add Tools Directory to PATH

Add the tools directory to your PATH by editing your shell configuration file:

```bash
 For bash (edit ~/.bash_profile or ~/.bashrc)
echo 'export PATH="$HOME/mydata/tools:$PATH"' >> ~/.bash_profile
source ~/.bash_profile

 For zsh (edit ~/.zshrc)
echo 'export PATH="$HOME/mydata/tools:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

## Linux Setup

### Step 1: Create Folder Structure

Open a terminal and run the following commands:

```bash
 Navigate to home directory
cd ~

 Create the main mydata directory and subdirectories
mkdir -p mydata/\{repo,docs,tools,temp\}

 Create .ssh and .kube in home directory
mkdir -p ~/.ssh ~/.kube
```

### Step 2: Configure File Manager (Optional)

Most Linux file managers show hidden files by pressing Ctrl + H. To make this permanent:

• For GNOME Files (Nautilus): Click the menu button and check 'Show Hidden Files'

• For KDE Dolphin: Go to Control > Show Hidden Files

### Step 3: Add Tools Directory to PATH

Add the tools directory to your PATH by editing your shell configuration file:

```bash
 For bash (edit ~/.bashrc)
echo 'export PATH="$HOME/mydata/tools:$PATH"' >> ~/.bashrc
source ~/.bashrc

 For zsh (edit ~/.zshrc)
echo 'export PATH="$HOME/mydata/tools:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

## Directory Usage Guidelines

### repo - Repository Directory

This directory is dedicated to version-controlled project repositories. Always clone Git repositories here.

Example:

```bash
cd ~/mydata/repo
git clone https://github.com/username/project_name.git
```

docs - Documentation Directory
Store all project-related documentation, text files, notes, and reference materials here.

Example files:
• meeting_notes.txt
• project_requirements.md
• api_documentation.pdf

tools - Project Tools Directory
This directory contains executable tools and utilities required for project management. Since this directory is added to your system PATH, any executable placed here will be available from anywhere in your terminal.

Example: Installing kubectl

```bash
 Download kubectl to the tools directory
cd ~/mydata/tools
 Linux/macOS
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
chmod +x kubectl

 Windows
 Download kubectl.exe to C:\Users\YourUsername\mydata\tools
```

temp - Temporary/Experimental Directory
Use this directory for temporary files, experiments, and testing. Files here can be safely deleted when no longer needed.

Example usage:

• Testing new scripts before moving them to the appropriate location

• Downloading files for evaluation

• Quick experiments that don't need to be version controlled

### .ssh - SSH Configuration

The .ssh directory in your home directory stores SSH keys and configuration files for secure remote connections.

### Common files:

• id_rsa (private key)

• id_rsa.pub (public key)

• config (SSH configuration)

• known_hosts (verified server keys)

### .kube - Kubernetes Configuration

The .kube directory in your home directory stores Kubernetes cluster configuration and credentials.

### Primary file:

• config - Contains cluster access credentials and context information

### Verification

After completing the setup, verify that all directories were created correctly:

```powershell
 Windows (PowerShell)
Get-ChildItem -Path $env:USERPROFILE\mydata
Get-ChildItem -Path $env:USERPROFILE -Force | Where-Object \{$_.Name -match '\.ssh|\.kube'\}
```

```bash
 macOS/Linux
ls -la ~/mydata
ls -la ~ | grep -E '\.ssh|\.kube'
```

Verify that the tools directory is in your PATH:

```bash
 Windows
echo %PATH%

 macOS/Linux
echo $PATH
```

## Best Practices

• Keep everything organized: Always place project-related files in their appropriate subdirectories within mydata

• Use version control: All code projects in the repo directory should be version controlled with Git

• Regular cleanup: Periodically clean the temp directory to remove unnecessary files

• Backup important data: Regularly backup the mydata directory, especially the repo and docs folders

• Secure SSH keys: Ensure .ssh directory has restricted permissions (chmod 700 on Linux/macOS)

• Document your work: Keep README files and documentation in the docs directory for reference

## Conclusion

By following this guide, you have created a standardized, organized folder structure that will help you manage your projects efficiently across different operating systems. Remember to always follow the naming conventions and keep all project-related work within the mydata directory structure.
