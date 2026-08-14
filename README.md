# jenkins-react-demo

A tiny React (Vite) app — a todo list + counter — built specifically to be a
safe, low-stakes playground for practicing Jenkins pipelines. It has just
enough moving parts (lint, tests, build, optional Docker image) to make a
realistic multi-stage pipeline, without being a real project you have to be
careful with.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Scripts

| Command            | What it does                                  |
|---------------------|------------------------------------------------|
| `npm run dev`       | Start the Vite dev server                     |
| `npm run lint`      | Run oxlint                                    |
| `npm run test`      | Run vitest in watch mode                      |
| `npm run test:ci`   | Run vitest once, verbose (what Jenkins uses)  |
| `npm run build`     | Production build into `dist/`                 |
| `npm run preview`   | Preview the production build locally          |

## The build-info footer

The footer at the bottom of the app shows `build #`, `commit`, and a
timestamp. These are injected at **build time** via `define` in
`vite.config.js`, reading `BUILD_NUMBER` and `GIT_COMMIT` from the
environment. Jenkins sets both of these automatically for every job, so
after a pipeline build you can open the deployed app and visually confirm
which Jenkins build produced it:

```bash
BUILD_NUMBER=42 GIT_COMMIT=$GIT_COMMIT npm run build
```

## Setting this up in Jenkins

1. **Push this folder to a git repo** (GitHub, GitLab, or a local bare repo
   Jenkins can reach).
2. In Jenkins, create a new **Pipeline** job (or Multibranch Pipeline if you
   want PR/branch builds automatically).
3. Under *Pipeline*, choose **Pipeline script from SCM**, point it at the
   repo, and set the script path to `Jenkinsfile` (already at the repo
   root).
4. Make sure the agent has Node available. Either:
   - Install the **NodeJS plugin**, add a NodeJS installation named
     `node20` under *Manage Jenkins > Tools*, matching the `tools` block in
     the Jenkinsfile, **or**
   - Edit the Jenkinsfile to use the commented-out `agent { docker { image
     'node:20-alpine' } }` block instead, if you have Docker available to
     Jenkins.
5. Run the job. You should see stages: **Install → Lint → Test → Build →
   Archive**, and the built `dist/` folder attached as a build artifact.

### Things worth experimenting with from here

- Add a `Deploy` stage that copies `dist/` somewhere (or `docker build` /
  `docker push` using the included `Dockerfile`).
- Add a webhook so pushes trigger builds automatically.
- Split lint/test into **parallel** stages to see pipeline parallelism.
- Add a `when { branch 'main' }` guard so deploy only runs from `main`.
- Intentionally break a test or lint rule and watch the pipeline go red —
  then fix it and watch it recover. This is the whole point of having a
  disposable project like this one.

## Project structure

```
jenkins-react-demo/
├── Jenkinsfile              # CI pipeline definition
├── Dockerfile                # multi-stage build -> nginx static serve
├── src/
│   ├── App.jsx
│   ├── components/
│   │   ├── Counter.jsx
│   │   ├── TodoList.jsx
│   │   └── BuildInfo.jsx
│   └── __tests__/            # vitest + testing-library tests
└── vite.config.js
```
