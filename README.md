# API Foundry documentation

The site of the documentation of [API Foundry](https://github.com/SebastienDegodez/api-foundry), built with
[Docusaurus](https://docusaurus.io) and organised by [Diátaxis](https://diataxis.fr).

```sh
npm ci
npm start       # the site on http://localhost:3000/api-foundry.io/ (in French: npm start -- --locale fr)
npm run build   # what is published; fails on a broken link
npm test        # the agent mode, the cards and the prompt of the home page
```

| Folder | Holds |
| --- | --- |
| `docs/` | The pages, one folder per kind: overview, tutorials, guides, explanations, references |
| `i18n/fr/` | The same pages in French |
| `static/img/` | The logos, and the screenshots and films of each language |
| `plugins/agent-mode/` | The Markdown of each page and `llms.txt`, for AI agents |
| `plugins/cards/` | Shows a list of described links as cards |

## Agent mode

An AI agent reads the same documentation as you, without the HTML:

- the button **Agent** of a page opens its Markdown and copies it;
- any page is Markdown at its address plus `.md`;
- `llms.txt` lists every page, `llms-full.txt` holds them all, in each language.

A push on `main` publishes the site on GitHub Pages. Writing rules: [AGENTS.md](AGENTS.md).
