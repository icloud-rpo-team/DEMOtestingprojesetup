# iCloud / RPO — Angular 18 modular architecture starter

This is a learning starter for:
- Root Angular shell (login, project dashboard, shared navigation)
- Three independent Angular 18 projects: PLS, SMA, OMS
- Workflow-level examples inside each project
- Role/project/workflow UI permissions (demo only)
- Docker Compose for running each app separately
- GitHub Actions path-based build/deploy examples
- Git-submodule setup instructions

## Important architecture notes

1. This ZIP is a **starter scaffold**, not a production-ready security system.
2. Angular route guards and hidden menus are only user-experience controls. Enforce every permission again in your backend APIs.
3. GitHub does not support folder-level source-code confidentiality inside one repository. If a developer must not read a workflow's source, put that workflow in its own private repository and grant repository access accordingly.
4. Git submodules connect repositories; they do not grant access. Each developer must have permission to every private repository they clone.
5. Module Federation / Native Federation is the runtime integration approach. Git submodules are a separate source-control concern.
6. For this starter, apps are independently containerized and exposed on separate ports. The shell links to the project apps. The README describes how to evolve this into Native Federation remotes.

## Prerequisites

- Node.js 20.11+ (recommended for Angular 18)
- npm 10+
- Angular CLI 18: `npm install -g @angular/cli@18`
- Docker Desktop / Docker Engine (optional)

## Run locally

Open four terminals:

```bash
cd root-shell && npm install && npm start
cd ../pls-app && npm install && npm start
cd ../sma-app && npm install && npm start
cd ../oms-app && npm install && npm start
```

Open:
- Root: http://localhost:4200
- PLS: http://localhost:4201
- SMA: http://localhost:4202
- OMS: http://localhost:4203

Demo login:
- Username: `admin`
- Password: `demo123`

This is a hard-coded demo login. Do not use it in production.

## Run with Docker

From this directory:

```bash
docker compose up --build
```

Open the same four URLs above. Stop with:

```bash
docker compose down
```

## Repository strategy

### Project-level access
Create private repositories:
- `rpo-icloud-root`
- `rpo-pls`
- `rpo-sma`
- `rpo-oms`

Grant a PLS developer access to `rpo-pls`, etc. If a developer is allowed to work on the whole project, grant access to that project's repository.

### Workflow-level access
For strict source-code isolation, split selected workflows into private repositories, for example:
- `oms-orders`
- `oms-fulfilment`
- `oms-returns`
- `oms-reports`

A developer assigned only to OMS Reports receives access only to `oms-reports` (and any required shared packages). Add these repositories to the project integration using Git submodules or consume built remote artifacts.

### Add a private repository as a submodule

Run in the root repository (replace URLs with your actual GitHub URLs):

```bash
git submodule add git@github.com:YOUR-ORG/rpo-pls.git projects/pls-app
git submodule add git@github.com:YOUR-ORG/rpo-sma.git projects/sma-app
git submodule add git@github.com:YOUR-ORG/rpo-oms.git projects/oms-app
git add .gitmodules
git commit -m "Add project repositories as submodules"
```

Clone with submodules:

```bash
git clone --recurse-submodules git@github.com:YOUR-ORG/rpo-icloud-root.git
```

Update after cloning:

```bash
git submodule update --init --recursive
```

A user who cannot access a private submodule will not be able to clone its contents.

## Native Federation integration (next step)

This scaffold runs separate Angular apps on separate ports and demonstrates the separation. It does **not** yet wire the applications as Native Federation remotes.

For Angular 18, evaluate Angular Architects Native Federation and follow its Angular 18-compatible setup instructions:
https://native-federation.com/

Typical architecture:
- Root shell = host
- PLS, SMA, OMS = remotes
- Each remote publishes an exposed entry/module
- Host loads remote entries dynamically
- Deploy each remote independently, then update the host's remote-entry mapping

Do not assume a Webpack Module Federation configuration can be copied unchanged into Angular Native Federation.

## Permissions demo

The root shell includes a demo permission map:
- `admin`: PLS, SMA, OMS and all workflows
- `pls-user`: PLS only
- `oms-reports-user`: OMS Reports only

The map is illustrative. Replace it with permissions returned by your backend after login.

## Production checklist

- Replace demo login with OIDC/OAuth2 SSO (for example, your organization's identity provider).
- Validate permissions in backend APIs.
- Store tokens securely; avoid localStorage for sensitive long-lived tokens.
- Configure HTTPS, CSP, CORS and secure cookies.
- Add tests, logging, audit trails and error monitoring.
- Pin and regularly update dependencies.
- Use GitHub branch protection, required reviews and CODEOWNERS.
- Deploy versioned shared libraries and remote applications.

Root Git workflow testing completed.