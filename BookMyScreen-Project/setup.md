**# BookMyScreen Agentic Engineering Sandbox Setup**

**## Target Codebase**

My Target Codebase is BookMyScreen, a movie ticket booking front-end application built with React, Vite, JavaScript, React Router, and CSS/Tailwind.



**GitHub Repository:**

https://github.com/sivabasani95/BookMyScreen-AgenticEngineer.git



**## Docker Image**

I created a Docker image specifically for the BookMyScreen project. The image includes Node.js and Claude Code so that the coding agent can work inside an isolated container instead of directly on my Windows host machine.



**### Build Command**

**I built the image using:**

docker build -t bookmyscreen-agent .



**The image name is:**

bookmyscreen-agent



**## Docker Run Command:**

I created a named Docker volume for Linux-compatible Node dependencies:

docker volume create bookmyscreen-node-modules



**I started the container using:**

docker run -it --rm -v "${PWD}:/workspace" -v "bookmyscreen-node-modules:/workspace/node\_modules" -v "claude-auth:/claude-auth" bookmyscreen-agent



**## Mounted Paths**

The BookMyScreen project directory on my Windows host is mounted to:

/workspace

This allows Claude Code to read and write the BookMyScreen project files while keeping access limited to the project directory.



**I also used:**



**bookmyscreen-node-modules:**/workspace/node\_modules

This named volume stores Linux-compatible Node.js dependencies separately from the Windows node\_modules directory.

The Claude authentication credential is stored using:

**claude-auth:**/claude-auth

This allows a new disposable container to reuse the Claude login without storing the credential in the Docker image.



**## Network Security Test**

I tested the container with networking disabled using:

docker run -it --rm --network none -v "${PWD}:/workspace" bookmyscreen-agent

Inside the container, I ran:

curl https://example.com



**The result was:**

curl: (6) Could not resolve host: example.com

This confirmed that the container could not access the internet when started with --network none.

For Claude Code tasks, I started the container with network access because Claude Code requires a network connection.



**## Filesystem Boundary Test**

Inside the container, the BookMyScreen project was available at:

/workspace

I checked other locations such as /home and /root. The Windows home directory was not mounted into the container.

Only the project directory was intentionally bind-mounted to /workspace.

This limits the coding agent's access to the files required for the project.



**## Smoke Test**

I started Claude Code from inside the container using:

claude

**I gave Claude the following task:**

"Review the current BookMyScreen project in /workspace. Do not modify application source files. Summarize the results of npm ci, npm run build, and npm run lint, including the two lint errors, and write the summary to /workspace/agent-summary.md."

Claude inspected the project and ran the existing validation commands.

**### Dependency Installation**

**Command:**

npm ci

**Result:**

PASS

229 packages were installed successfully.



**### Build Check**

**Command:**

npm run build

**Result:**

PASS

Vite successfully created the production build.



**### Lint Check**

**Command:**

npm run lint

**Result:**

FAIL

ESLint found two existing errors in:

src/context/LocationContext.jsx

**Error 1:**

The caught "error" variable on line 28 is defined but never used.

**Error 2:**

The file exports both LocationProvider and useLocation, which triggers the react-refresh/only-export-components ESLint rule.

These errors were reported as part of the baseline check. Claude was instructed not to modify the application source files during this smoke test.



**## Persistent Output Verification**

**Claude created:**

/workspace/agent-summary.md

After exiting Claude and the Docker container, I checked the BookMyScreen project directory on my Windows host.

**I ran:**

ls agent-summary.md

The file was present on my host machine.

**I also ran:**

Get-Content agent-summary.md

The summary was successfully displayed.

This confirms that files written to /workspace inside the container persist on the host because /workspace is a bind mount.



**## Security Decisions**

**I used several sandboxing controls:**

1\. The BookMyScreen project is the only project directory intentionally mounted to /workspace.

2\. My Windows home directory is not mounted into the container.

3\. Claude Code runs inside the Docker container instead of directly on my host machine.

4\. Claude authentication is stored in the dedicated claude-auth named volume instead of inside the Docker image.

5\. Node dependencies are stored in the bookmyscreen-node-modules Docker volume so Linux-compatible dependencies can be used inside the container.

6\. I verified that --network none prevents internet access.

7\. I used --rm so the working container is disposable after it exits.

8\. Project output persists through /workspace while the container itself can be removed.



**## Final Baseline**

The BookMyScreen sandbox is working successfully.



**Current automated validation results:**

\- npm ci: PASS

\- npm run build: PASS

\- npm run lint: FAIL - 2 existing lint errors



The Docker environment can run Claude Code, inspect the BookMyScreen codebase, execute project validation commands, and create output inside /workspace without requiring access to unrelated host directories.



