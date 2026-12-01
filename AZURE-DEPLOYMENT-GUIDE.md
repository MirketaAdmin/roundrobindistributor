# RRD website: Azure deployment guide

**Site:** https://www.roundrobindistributor.com
**Azure resource:** Static Web App `rrd-website` (default host `nice-desert-098fe0e1e.5.azurestaticapps.net`)
**Repository:** https://github.com/MirketaAdmin/roundrobindistributor, branch `main`
**Stack:** React 19 + Vite 8 + React Router 7. The build output is `dist/`.

## 1. How deployment works now

Since 1 Dec 2026, **GitHub Actions** deploys the site automatically:

1. You push (or merge) to `main`.
2. The workflow [.github/workflows/azure-static-web-apps.yml](.github/workflows/azure-static-web-apps.yml) runs:
   - `npm ci`
   - `npm run lint`
   - `npm run build`
   - an output check
   - deployment of `dist/` to the **production** environment of `rrd-website`
3. The workflow authenticates with the repository secret **`AZURE_STATIC_WEB_APPS_API_TOKEN`**. The token is never stored in the code.

**Before this:** deployments were manual with the SWA CLI (the Azure portal showed "SwaCli"). They were run from another machine and added a `staticwebapp.config.json` that was not in Git. That file now lives in [public/staticwebapp.config.json](public/staticwebapp.config.json), so every build includes it.

## 2. Everyday workflow

```bash
npm install          # only after package.json changes
npm run dev          # local development (http://localhost:5173)
npm run lint
npm run build        # creates dist/
npx vite preview     # test the production build locally

git add <files>
git commit -m "Describe the change"
git push origin main # ← this deploys to production
```

Then open GitHub → **Actions** → "Deploy to Azure Static Web Apps" and wait for the green tick, usually 2–3 minutes.

**Redeploy without a code change:** Actions → "Deploy to Azure Static Web Apps" → **Run workflow** (branch `main`).

## 3. Checks before pushing

```bash
npm run lint
npm run build
npx vite preview --port 4191 &                  # serve the production build
npm run qa -- http://localhost:4191             # functional checks
npm run qa:audit -- http://localhost:4191       # interaction/responsive audit
```

**Optional: test the Azure routing config locally** with the official emulator:

```bash
npx @azure/static-web-apps-cli@2.0.7 start dist --port 4280
```

Then open http://localhost:4280/about-us and refresh. It must still show the page, not a 404.

## 4. Verifying production after a deploy

1. In the Actions run, the "Deploy dist to Azure Static Web Apps" step should end with **"Status: Succeeded"** and a URL.
2. Open https://www.roundrobindistributor.com in a private window.
3. **Confirm the new build is live:** view the page source (Ctrl+U). The `assets/index-XXXX.js` name must match the one in your local `dist/index.html` from the same commit.
4. **Open and refresh each inner route directly:**
   - `/about-us`
   - `/contact-us`
   - `/insights` and an article, e.g. `/insights/weighted-vs-skill-based-routing`
   - `/privacy-policy-and-terms`
   - `/support`
   - `/thank-you/`

   Each must load and must not show a 404.
5. **Check the browser console** (F12). There should be no red errors from the site. A report-only CSP notice from Google's reCAPTCHA frame is third-party and can be ignored.
6. **Check the favicon:** `/favicon.ico` must load.

**Caching:** HTML is cached for 30 s (`max-age=30`). If you still see the old version, wait a minute and hard-refresh (Ctrl+F5), or use a private window.

## 5. Troubleshooting

| Symptom | Cause / fix |
|---|---|
| Workflow fails at **npm ci** | `package-lock.json` does not match `package.json`. Run `npm install` locally, commit the lock file, and push. |
| Workflow fails at **Lint** or **Build** | The same command fails locally. Fix it, commit and push. Nothing is deployed when an earlier step fails. |
| Deploy step: **"deployment token … invalid / unauthorized"** | The token was reset in Azure, or the secret is wrong. Update the GitHub secret (section 6) and re-run the workflow. |
| Deploy succeeded but the **site looks unchanged** | Wait 1–2 min and hard-refresh. Compare the `assets/index-*.js` name (section 4). Make sure the run was on `main`; other branches do not deploy. |
| **Inner pages 404 on refresh** | `staticwebapp.config.json` is missing from `dist/`. It must stay in `public/`. Check `dist/staticwebapp.config.json` after `npm run build`. |
| A file returns 404 although it is in `public/` | Files in `public/` are copied to the site root. Check the name and case. The routing fallback deliberately does not apply to file paths such as `*.png` or `/assets/*`. |

**Emergency manual deploy** (only if GitHub Actions is unavailable). Run this in **your own** terminal; the token is typed at a hidden prompt and is never saved:

```powershell
npm run build
$t = Read-Host 'Azure SWA deployment token' -AsSecureString
$env:SWA_CLI_DEPLOYMENT_TOKEN = [Runtime.InteropServices.Marshal]::PtrToStringBSTR([Runtime.InteropServices.Marshal]::SecureStringToBSTR($t))
npx @azure/static-web-apps-cli@2.0.7 deploy ./dist --env production
Remove-Item Env:SWA_CLI_DEPLOYMENT_TOKEN
```

**Rollback:** revert the bad commit and push, which redeploys the previous code:

```bash
git revert <bad-commit> && git push origin main
```

## 6. Deployment token: storing and rotating

- **Where it lives:** only in GitHub → repository **Settings → Secrets and variables → Actions → `AZURE_STATIC_WEB_APPS_API_TOKEN`**.
- **Never** put it in `.env` files, source code, commits, chat messages, screenshots or logs.
- **Rotate it** (for example when someone leaves, or if it may have leaked):
  1. Azure portal → Static Web App **rrd-website** → **Overview → Manage deployment token → Reset token** → copy the new value.
  2. GitHub → repo **Settings → Secrets and variables → Actions** → edit `AZURE_STATIC_WEB_APPS_API_TOKEN` → paste → **Update secret**.
  3. Actions → **Run workflow** to confirm that deployment still works.
- **Resetting the token immediately invalidates the old one** for every machine and workflow that used it.

## 7. Which deployment method is in use?

- **GitHub Actions:** the repo has `.github/workflows/azure-static-web-apps.yml`, and GitHub → **Actions** lists runs for each push to `main`. This is the current method.
- **Manual SWA CLI:** there are deployments that have no matching Actions run. This was the method before 1 Dec 2026.
- **Azure portal:** `rrd-website` → **Deployment history / Environments** shows when production was last updated.
  - The portal's "Source" field may still say "Other" or "SwaCli", because token-based workflows do not relink the resource to GitHub. That is expected.
  - **Do not** use "Disconnect" or "Connect to GitHub" in the portal. It would make Azure generate its own workflow file and token.

## 8. What not to change without approval

- DNS or the custom domain:
  - `www` is a CNAME to `nice-desert-098fe0e1e.5.azurestaticapps.net`.
  - The bare domain currently resolves to other IP addresses, outside Azure SWA.
- The Azure resource, its environment variables, or creating another Static Web App.
- The Salesforce Web-to-Lead, reCAPTCHA or form settings (see [docs/WEB_TO_LEAD_FINDINGS.md](docs/WEB_TO_LEAD_FINDINGS.md)).
