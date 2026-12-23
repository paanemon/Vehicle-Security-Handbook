# Vehicle Cybersecurity Handbook

A free, defensive learning site about automotive cybersecurity: regulations, TARA, vehicle architecture, attack
vectors, controls, the engineering lifecycle and eight safe labs. Built with [Astro](https://astro.build) and MDX as
a static site for GitHub Pages.

To publish it, follow [DEPLOYMENT.md](DEPLOYMENT.md).

## Run it on your computer

You need Node.js 22.23.4 or newer.

```bash
npm install
npm run dev        # http://localhost:4321, updates as you edit
```

| Command                              | What it does                                                                   |
| ------------------------------------ | ------------------------------------------------------------------------------ |
| `npm run build`                      | Builds the site into `dist/`                                                   |
| `npm run preview`                    | Serves the built site                                                          |
| `npm test`                           | Type check, lint, build and internal link check. The same steps run on GitHub. |
| `npm run format`                     | Formats code (content files are left alone)                                    |
| `node scripts/generate-lab-data.mjs` | Recreates the synthetic lab files                                              |

## Where things are

```text
src/
  site.config.ts      Site name, sections, date the sources were last checked
  content/docs/       All pages as MDX, one folder per section
  data/sources.ts     Every reference, used by id
  data/glossary.ts    Every term, used by id
  components/         Diagrams, callouts, tables, search, navigation
  layouts/            Page shells
  pages/              Homepage, glossary, resources, about, 404, search index
  styles/global.css   Colours, type and base styles
public/labs/          Synthetic lab files
scripts/              Link checker, lab data generator
.github/workflows/    Deployment and monthly external link check
```

## Add or change a page

1. Copy a similar file in `src/content/docs/<section>/`. The file name becomes the address.
2. Fill in the block at the top. `order` sets its place in the menu. The build stops with a clear message if a field,
   source id or term id is wrong.
3. Write in Markdown. These components work without an import:

```mdx
<Callout type="example">A fictional scenario.</Callout> note | verify | safety | example
<Cite id="r155">UN R155</Cite> inline link to src/data/sources.ts
<Flow caption="..." steps={[{ label: 'A' }, { label: 'B', check: true }]} />
<Zones caption="..." zones={[{ name: 'Outside', kind: 'outside', items: ['App'], crossing: 'TLS' }]} />
<Control type="Preventive" protects="..." limits="..." where="...">
  How it works.
</Control>
<Checklist id="unique-id" items={['First', 'Second']} />
```

Write internal links from the root with a trailing slash, for example `/defenses/secure-boot/`. The repository name is
added for you.

## Review a regulation page

1. Open each source listed on the page and compare it with the text.
2. Resolve the points under "Confirm before relying on this".
3. Change `reviewed:` at the top of the page.
4. In `src/data/sources.ts`, set `checked: true` for each source you confirmed. That removes its notice.
5. When all regulation pages are done, update `sourcesChecked` in `src/site.config.ts`.

Twice a year is a sensible rhythm. Unchecked items are the first priority.

## Content rules

- Keep attack topics conceptual: cause, consequence, detection, mitigation. No procedures, payloads or bypass steps.
- Use fictional companies, vehicles, identifiers and data.
- Summarise standards in your own words. Do not paste text from paid documents.
- If a statement cannot be verified, put it in a `verify` callout.

## Known limits

- `npm audit` reports advisories in an SVG tool that Astro uses while building. It is not part of the published site,
  and it only processes this project's own files. Update Astro when a fixed version appears. Do not run
  `npm audit fix --force`, which would downgrade Astro.
- No licence has been chosen. Add a `LICENSE` file before inviting others to reuse the content.
