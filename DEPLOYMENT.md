# Publish on GitHub Pages

The first publication takes about ten minutes. After that, every push to `main` updates the site.

## 1. Create the repository

1. On GitHub, choose **New repository**.
2. Name it, for example `vehicle-cybersecurity-handbook`. The name becomes part of the address.
3. Choose **Public**. Pages from private repositories need a paid plan.
4. Do not add a README, licence or .gitignore, because the project has its own files.

| Repository name                  | Address                                                       |
| -------------------------------- | ------------------------------------------------------------- |
| `vehicle-cybersecurity-handbook` | `https://YOUR-NAME.github.io/vehicle-cybersecurity-handbook/` |
| `YOUR-NAME.github.io`            | `https://YOUR-NAME.github.io/`                                |

The project reads the repository name during deployment, so there is no address to configure.

## 2. Turn on Pages

In the repository, open **Settings > Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**.

Do this before the first push. Otherwise the first deployment fails. If that happens, turn it on and re-run the job.

## 3. Push the project

In a terminal, inside the project folder:

```bash
git init
git add .
git commit -m "Publish handbook"
git branch -M main
git remote add origin https://github.com/paanemon/Vehicle-Security-Handbook.git
git push -u origin main
```

Keep the hidden `.github` folder. It holds the deployment workflow.

## 4. Watch the deployment

Open the **Actions** tab. "Deploy to GitHub Pages" installs the project, runs all checks, builds and publishes. The
address appears in the finished `deploy` job.

## 5. Check the published site

- The homepage has colours and the vehicle diagram, and selecting a part changes the text.
- A page opened from the menu still works after a browser refresh.
- Search finds "SecOC".
- A lab file downloads.
- An invented address shows "Page not found".
- The site is comfortable on a phone.

## Custom domain (optional)

1. Set the domain in **Settings > Pages** and follow GitHub's DNS instructions.
2. In **Settings > Secrets and variables > Actions > Variables**, add `SITE_URL` (for example
   `https://handbook.example.org`) and `BASE_PATH` with the value `/`.
3. Re-run the deployment.

## Troubleshooting

| What you see                                              | Likely cause                                             | Fix                                                                |
| --------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------ |
| Text without styling, or 404 for `/_astro/...`            | Base path does not match the address                     | Remove `BASE_PATH` unless you use a custom domain, then re-run     |
| Links lose the repository name                            | A link was written in plain HTML inside an `.astro` file | Wrap it in `url('/path/')`. Markdown links are handled for you.    |
| Push rejected with "fetch first"                          | The repository already had a file, such as a README      | Clone it, copy the project files in, commit and push               |
| Deploy job: "Get Pages site failed" or 404                | Pages is not turned on                                   | Do step 2, then re-run the job                                     |
| `npm ci` fails                                            | `package-lock.json` is missing or out of date            | Run `npm install` and commit the file                              |
| Build stops with "Unknown source id" or "Unknown term id" | A page refers to an id that does not exist               | Correct the id, or add it in `src/data/`                           |
| Link check reports "no such anchor"                       | A heading was renamed                                    | Update the link after `#`                                          |
| Old version still shows                                   | Cached page                                              | Wait a few minutes, then reload without cache                      |
| No workflow in the Actions tab                            | `.github` was not uploaded                               | Push with git. Uploading by drag and drop can skip hidden folders. |

## Before you announce it

- [ ] Resolve the "Confirm before relying on this" boxes on regulation pages
- [ ] Open the sources marked "Not looked up in the last review"
- [ ] Choose a licence and add a `LICENSE` file
- [ ] Ask someone with ISO/SAE 21434 experience to review the TARA pages
- [ ] Set the site name in `src/site.config.ts` if you want a different one
- [ ] Turn on **Settings > Advanced Security > Private vulnerability reporting**, or name a contact
- [ ] Run the "Check external links" workflow once from the Actions tab
