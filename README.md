# UniGreek

B2B Greek apparel marketing site (React, Vite, Tailwind, Framer Motion).

## GitHub + Git setup

1. Create a **new empty repository** on GitHub (e.g. `uni-greek`). Do not add a README there if you will push this project as the first commit.

2. Set your name and **the email tied to your GitHub account** (so commits link to you):

   ```bash
   git config --global user.name "Your Name"
   git config --global user.email "you@example.com"
   ```

3. In this project folder:

   ```bash
   git init
   git add .
   git commit -m "Initial commit: UniGreek site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

Replace `YOUR_USERNAME` and `YOUR_REPO` with yours.

## GitHub Pages (no 404 on refresh)

**If your first `git push` failed** with *workflow scope* / *OAuth App* / *refusing to allow ... workflow*: GitHub CLI’s default token often cannot push files under `.github/workflows/`. Do one of the following:

1. **Recommended:** Run `gh auth refresh -h github.com -s workflow`, complete the browser step, then move `github-pages-deploy.yml` → `.github/workflows/deploy-github-pages.yml`, commit, and push again.

2. **Or:** On GitHub: **Add file** → create `.github/workflows/deploy-github-pages.yml` and paste the contents of `github-pages-deploy.yml` from this repo.

After the workflow file lives under `.github/workflows/`, continue below.

This workflow (once installed) will:

- Builds with `base` set to `/<repository-name>/` automatically.
- Copies `index.html` → `404.html` so **refreshing** `/your-repo/about`, `/contact`, etc. still loads the app.

**Enable Pages once:**

1. Repo → **Settings** → **Pages**
2. **Build and deployment** → Source: **GitHub Actions**

Push to `main` (or `master`); the **Deploy to GitHub Pages** workflow will run (after the workflow file is in `.github/workflows/`). Your site URL will look like:

`https://YOUR_USERNAME.github.io/YOUR_REPO/`

If your repo name is **not** `uni-greek`, update the `build:gh-pages` script in `package.json` to use the same name, or rely on the workflow only (recommended).

## Local dev

```bash
npm install
npm run dev
```

## Build (local / other hosts)

```bash
npm run build
```

For a **root** URL (e.g. `example.com/` with no subpath), keep default `base: '/'`.

## License

Private / your use only unless you add a license.
