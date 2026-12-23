// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

/**
 * GitHub Pages address, worked out automatically.
 *
 * In GitHub Actions, GITHUB_REPOSITORY is "owner/repo", which gives:
 *   project site  https://owner.github.io/repo/   base = "/repo"
 *   user site     https://owner.github.io/        base = "/"
 *
 * Using a custom domain? Set SITE_URL and BASE_PATH="/" as repository
 * variables (see DEPLOYMENT.md). Locally the base is always "/".
 */
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isUserSite = repo?.toLowerCase() === `${owner?.toLowerCase()}.github.io`;

const site = process.env.SITE_URL || (owner ? `https://${owner}.github.io` : 'http://localhost:4321');
const base = process.env.BASE_PATH || (repo && !isUserSite ? `/${repo}` : '/');

// The About page links to the repository when it is known.
if (owner && repo) process.env.PUBLIC_REPO_URL ??= `https://github.com/${owner}/${repo}`;

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [mdx()],
  markdown: { syntaxHighlight: false },
  build: { format: 'directory' },
});
