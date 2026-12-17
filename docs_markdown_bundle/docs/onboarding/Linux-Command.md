---
id: linux-commands
title: Linux Commands
sidebar_label: Linux Commands
description: Commonly used Linux commands with examples

sidebar_position: 6
---

# Linux Commands

This page explains commonly used **Linux commands** with clear descriptions and practical examples. Examples assume a Linux shell (bash/zsh), not Windows Command Prompt.

---

## Directory Creation & Location

### mkdir

Creates **directories (folders)**.

**Syntax:**

```bash
mkdir <directory_name>
```

**Example:**

```bash
mkdir mydata
```

**Output:**
Creates a directory named `mydata` in the current location.

> **Note:** `mkdir` is only for directories. To create files, use commands like `touch`, `cat`, or text editors.

Create nested directories:

```bash
mkdir -p projects/java/src
```

---

### pwd

Displays the **present working directory** (current location).

```bash
pwd
```

**Example Output:**

```bash
/home/ADMIN/mydata/repo
```

---

## Directory Listing Commands

### ls

Lists files and directories in the current directory.

```bash
ls
```

**Example Output:**

```text
docs  images  README.md
```

#### Common `ls` options

- `-l` → long listing format (permissions, owner, size, date)
- `-a` → include hidden files (starting with `.`)
- `-h` → human‑readable sizes (KB, MB)

---

### ls -l

Long listing format.

```bash
ls -l
```

**Example Output:**

```text
drwxr-xr-x 2 user user 4096 Jan 30 docs
-rw-r--r-- 1 user user  120 Jan 30 README.md
```

---

### ls -la

Long listing **including hidden files**.

```bash
ls -la
```

---

### ls -ah

Shows **hidden files** with **human‑readable sizes**.

```bash
ls -ah
```

---

## Directory Navigation Commands

### cd

Changes the current directory.

```bash
cd <directory_path>
```

**Example:**

```bash
cd /home/ADMIN/mydata/docs
```

---

### cd ./

Moves into a **child directory** (current directory reference).

```bash
cd ./docs
```

---

### cd /

Moves to the **root directory**.

```bash
cd /
```

---

### cd ..

Moves to the **parent directory**.

```bash
cd ..
```

---

## File Operating Commands

### cp

Copies files or directories.

**Syntax:**

```bash
cp [options] <source> <destination>
```

**Examples:**
Copy a file:

```bash
cp file1.txt file2.txt
```

Copy file to another directory:

```bash
cp file1.txt /home/user/documents/
```

Copy directories recursively:

```bash
cp -r src backup_src
```

---

### mv

Moves or renames files/directories.

**Examples:**
Rename a file:

```bash
mv old.txt new.txt
```

Move a file:

```bash
mv file.txt /home/user/docs/
```

---

### cat

Displays file content or creates files.

```bash
cat file.txt
```

Create a file:

```bash
cat > sample.txt
```

---

### grep

Searches for text patterns inside files.

```bash
grep "error" logfile.txt
```

- Searches for the word error inside logfile.txt

- Prints only the matching lines

- grep can read files directly (no need for cat)

#### Pattern matching with `grep`

We can also use `grep` to filter command output using pipes.

**Example:**

```bash
  cat logfile.txt | grep "error"
```

This command reads `logfile.txt` and returns only the lines that contain the word `error`.

> **Note:** This works, but `grep "error" logfile.txt` is preferred because it avoids an extra process.

#### Excluding patterns `grep -v`

To exclude lines that match a pattern, use `-v`.

```bash
grep -v "error" logfile.txt
```

- Prints all lines except those containing error

- Commonly used to remove unwanted logs

#### Version info `grep -V`

```bash
grep -V
```

- Displays the version of grep

- Not used for pattern matching

**Important:**

-`v` → exclude matching lines

-`V` → show version information

#### Using `grep` with pipes

`grep` can be chained with other commands using pipes.

**Example:**

```bash
cat log.txt | grep "test" | grep "fail"
```

- First grep filters lines containing test

- Second grep further filters lines containing fail

- Final output contains lines with both words

#### Search recursively:

```bash
grep -r "TODO" .
```

- `-r` → recursive search

- `"TODO"` → text pattern to search

- `.` → current directory

This command finds all lines containing TODO in the current directory and every subdirectory.

---

### more

The `more` command is used to view the contents of a file one screen (page) at a time.
It is especially useful when a file is too large to fit on a single terminal screen.

```bash
more largefile.txt
```

**What happens internally**

- The first screenful of largefile.txt is displayed

- The terminal pauses at the bottom

- You control when to move forward

**Navigation keys**

- `Space` → Move to the next page

- `Enter` → Move one line forward

- `q` → Quit viewing the file

---

### less

`less` is an **enhanced pager** that allows both **forward and backward navigation**.

```bash
less logfile.txt
```

**Key characteristics**

- Forward & backward scrolling

- Powerful search

- Faster with large files

- Most commonly used pager

**Controls**
|**Key** | **Action** |
|------------|-----------------------|
| `Space`/`f`| Next Page |
| `b` | Previous page |
| `↑` `↓` | Line navigation |
| `/text` | Search forward |
| `?text` | Search backward |
| `n` / `N` | Next / previous match |
| `q` | Quit |

#### Combining `less` with other commands

```bash
grep "error" app.log | less
```

> It shows only error-related lines from app.log, one screen at a time, instead of dumping everything to the terminal.

---

### tail

Shows the **last lines** of a file.

```bash
tail file.txt
```

Follow a file in real time:

```bash
tail -f app.log
```

`grep` can be combined with `tail` to filter output:

```bash
tail -f app.log | grep "error"
```

- This command continuously monitors app.log and displays only lines containing error in real time.

---

## Paths & Shell Concepts

### Relative Path

Path relative to current directory.

**Example:**

```bash
cd ../docs
```

### Absolute Path

Full path from root `/`.

**Example:**

```bash
cd /home/user/docs
```

### Pipe `|`

Passes output of one command as input to another.

**Syntax:**

```bash
command1 | command2
```

**Example:**

```bash
ps aux | grep java
```

---

## System & Networking Utilities

### curl

`curl` is used to transfer data from or to a server using supported protocols like HTTP, HTTPS, FTP, etc. Commonly used to test APIs or fetch web content.

**Syntax:**

```bash
curl [options] <URL>
```

**Example:**

```bash
curl https://example.com
```

**Output:**

```bash
<!doctype html>
<html>
<head>
  <title>Example Domain</title>
</head>
<body>
  ...
</body>
</html>
```

### curl -v

`-v` flag means verbose mode.
It shows detailed information about what curl is doing internally:

- DNS resolution
- TCP connection
- TLS/SSL handshake
- Request headers sent
- Response headers received

**Example:**

```bash
curl -v https://example.com
```

**Output:**

```bash
* Host www.example.com:80 was resolved.
* IPv6: 2606:4700::6812:1a78, 2606:4700::6812:1b78
* IPv4: 104.18.26.120, 104.18.27.120
*   Trying 104.18.26.120:80...
* Connected to www.example.com (104.18.26.120) port 80
> GET / HTTP/1.1
> Host: www.example.com
> User-Agent: curl/8.5.0
> Accept: */*
>
< HTTP/1.1 200 OK
< Date: Tue, 10 Feb 2026 17:51:16 GMT
< Content-Type: text/html
< Transfer-Encoding: chunked
< Connection: keep-alive
< CF-RAY: 9cbd74223f84a994-MAA
< Last-Modified: Mon, 09 Feb 2026 17:06:29 GMT
< Allow: GET, HEAD
< CF-Cache-Status: HIT
< Age: 10279
< Accept-Ranges: bytes
< Server: cloudflare
<
<!doctype html><html lang="en"><head><title>Example Domain</title>...</html>
* Connection #0 to host www.example.com left intact
```

**What this output mean**

- Connection & Network Details
- Request sent by client (curl)
- Response from server
- HTML Response Body

`telnet` command is used to verify port wheather it is listening on the instance with ip or hostname

**Syntax:**

```bash
curl -v telnet://<host>:<port>
```

**Example:**

```bash
curl -v telnet://www.example.com:80
```

**Output:**

```bash
* Host example.com:80 was resolved.
* IPv6: 2606:4700::6812:1a78, 2606:4700::6812:1b78
* IPv4: 104.18.26.120, 104.18.27.120
*   Trying 104.18.26.120:80...
* Connected to example.com (104.18.26.120) port 80
```

- 80 is a default port value for http. Here we can see a simple output weather we are connected or not.

---

### nc

netcat (`nc`) is a command line tool used to:

- Test port connectivity
- Send & receive raw TCP/UDP data
- Debug servers, APIs, and containers

**Syntax:**

```bash
nc -v <ipaddress> <port>
```

- `-v` - Verbose (shows connection status)

- `<ipaddress>` - Target host

- `<port>` - Target port number

**Example:**

```bash
nc -v www.example.com 80
```

**Output:**

```bash
Connection to www.example.com (104.18.26.120) 80 port [tcp/http] succeeded!
```

`nc -v -l` : we use `-l` option to make a dummy port into listening

- It is use to verify the connection between devices in the network.

**Syntax:**

```bash
nc -v -l <port>
```

**Example:**

```bash
nc -v -l 8080
```

**Output:**

```bash
Listening on 0.0.0.0 8080
```

> if we open another terminal and use `nc -v localhost 8080` then you can see `Connection to localhost (127.0.0.1) 8080 port [tcp/http-alt] succeeded!`

---

### wget

`wget` downloads files from the internet and saves them locally. It works in the background and supports resume and recursive downloads.

**Syntax:**

```bash
wget <URL>
```

**Example:**

```bash
wget https://example.com/file.zip
```

**Output:**

```bash
Saving to: ‘file.zip’
file.zip        100%[===================>]  1.2MB
```

---

### wc (Line Count)

Counts lines, words, characters.

**Syntax:**

```bash
wc [option] <file>
```

**Example:**

```bash
wc -l file.txt
```

**Output:**

```bash
42 file.txt
```

---

### ping

Checks whether a host is reachable and measures network latency.

**Syntax:**

```bash
ping <hostname or IP>
```

**Example:**

```bash
ping google.com
```

**Output:**

```bash
64 bytes from google.com: icmp_seq=1 time=22 ms
```

---

### nmap

A network scanning tool used to discover hosts and open ports.

**Syntax:**

```bash
nmap <target>
```

**Example:**

```bash
nmap localhost
```

**Output:**

```bash
PORT     STATE SERVICE
22/tcp   open  ssh
80/tcp   open  http
```

---

### nslookup

Queries DNS to find IP addresses of domain names.

**Syntax:**

```bash
nslookup <domain>
```

**Example:**

```bash
nslookup google.com
```

**Output:**

```bash
Name:    google.com
Address: 142.250.183.14
```

---

### ip a

Displays detailed information about network interfaces (modern replacement for `ifconfig`).

**Syntax:**

```bash
ip a
```

**Example:**

```bash
ip a
```

**Output:**

```bash
inet 192.168.1.10/24 brd 192.168.1.255
```

---

### ifconfig

Displays network interface configuration (deprecated in newer systems).

**Syntax:**

```bash
ifconfig
```

**Example:**

```bash
ifconfig
```

**Output:**

```bash
eth0: inet 192.168.1.10
```

---

### traceroute

Displays the path packets take to reach a destination.

**Syntax:**

```bash
traceroute <host>
```

**Example:**

```bash
traceroute google.com
```

**Output:**

```bash
1  192.168.1.1
2  10.0.0.1
3  google.com
```

---

### hostname

Displays or sets the system’s hostname.

**Syntax:**

```bash
hostname
```

**Example:**

```bash
hostname
```

**Output:**

```bash
Admins-laptop
```

---

### df

Shows disk space usage of mounted file systems.

**Syntax:**

```bash
df [option]
```

**Example:**

```bash
df -h
```

**Output:**

```bash
Filesystem Size Used Avail Use%
/dev/sda1   50G  20G  28G  42%
```

---

### tree

Displays directory structure in a tree format.

**Syntax:**

```bash
tree [directory]
```

**Example:**

```bash
tree
```

**Output:**

```bash
.
├── file1.txt
├── docs
│   └── readme.md
```

---

## Permissions

### chmod

Changes file or directory permissions.

**Example 1:** Set permissions using numeric (octal) mode

```bash
chmod 755 script.sh
```

**Explanation:**

Linux permissions are based on three permission types:

- r (read) → 4

- w (write) → 2

- x (execute) → 1

Permissions are assigned to three user categories:

- User (Owner / Admin) – the file owner

- Group – users in the same group

- Others (Everyone) – all other users

For `chmod 755`:

```bash
7 → User   → read + write + execute (4+2+1 = rwx)
5 → Group  → read + execute        (4+1   = r-x)
5 → Others → read + execute        (4+1   = r-x)
```

This means:

The owner has full access

Group members and others can read and execute the file, but cannot modify it

**Example 2:** Make a script executable

```bash
chmod +x run.sh
```

**Explanation:**

- `+x` adds execute permission

- It applies to user, group, and others by default

- Required to run a script as a program

---

## Privilege & Access

### sudo

Executes commands with superuser (admin) privileges.

**Syntax:**

```bash
sudo <command>
```

**Example:**

```bash
sudo apt update
```

## System Information

### uname -a

Displays kernel and system information.

**Syntax:**

```bash
uname -a
```

**Output:**

```bash
Linux ubuntu 5.15.0 x86_64 GNU/Linux
```

---

### lsb_release -a

Shows Linux distribution details.

**Syntax:**

```bash
lsb_release -a
```

**Output:**

```bash
Distributor ID: Ubuntu
Release: 22.04
```

---

## Process & Performance Monitoring

### top

Shows real-time CPU, memory usage, and running processes.

**Syntax:**

```bash
top
```

**Example Output:**

```bash
PID USER %CPU %MEM COMMAND
123 root 20.0  5.0 java
```

---

### htop

Enhanced interactive version of top (colorful, user-friendly).

**Syntax:**

```bash
htop
```

---

### ps -ef

Displays all running processes in full format.

**Syntax:**

```bash
ps -ef
```

**Example Output:**

```bash
UID   PID  PPID CMD
root  1    0    systemd
```

---

### ps aux

Alternative process listing including memory & CPU usage.

**Syntax:**

```bash
ps aux
```

---

### kill

Terminates a process using its PID.

**Syntax:**

```bash
kill <PID>
```

**Example:**

```bash
kill -9 1234
```

**Output:**

```bash
➡️ Process is forcefully terminated.
```

---

### lsof

Lists open files and shows which process is using a port.

**Syntax:**

```bash
lsof -i :<port>
```

**Example:**

```bash
lsof -i :8080
```

**Output:**

```bash
java 1234 user  TCP *:8080 (LISTEN)
```

---

## Sessions & Monitoring

### watch

Runs a command repeatedly at intervals.

**Syntax:**

```bash
watch <command>
```

**Example:**

```bash
watch df -h
```

---

### screen

Creates persistent terminal sessions.

**Syntax:**

```bash
screen
```

---

## Logs & Services

### journalctl

Views systemd logs.

**Syntax:**

```bash
journalctl [options]
```

**Example:**

```bash
journalctl -u nginx -f
```

---

### systemctl list-units

Lists active system services.

**Syntax:**

```bash
systemctl list-units --type=service
```

---

### systemctl status

Shows status of a service.

**Syntax:**

```bash
systemctl status <service>
```

**Example:**

```bash
systemctl status nginx
```

---

## Networking Ports

### ss

Displays socket statistics (replacement for `netstat`).

**Syntax:**

```bash
ss -tulnp
```

**Meaning of each flag:**

- `-t` → TCP
- `-u` → UDP
- `-l` → Listening
- `-n` → Numeric
- `-p` → Process

---

## Remote Operations

### scp

Securely copies files between local and remote systems.

```bash
scp file.txt user@server:/home/user/
```

Copy directory:

```bash
scp -r project/ user@server:/home/user/
```

- `-r` is for recursive.

---

## Editors

### vi / vim

Terminal-based text editor.

**Syntax:**

```bash
vim <file>
```

**Example:**

```bash
vim file.txt
```

---

**Tip:** Most Linux commands support `--help` or `man <command>` for detailed documentation.
