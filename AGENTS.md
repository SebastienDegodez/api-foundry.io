# Agent instructions

## Pages

- One kind of page per file. Tutorial: a lesson on the sample, a visible result at each step, 1,500 words at most.
  Guide: one task, with Prerequisites, Troubleshooting and Next steps, 800 words at most. Explanation: the reasons, no
  procedure. Reference: facts, in tables.
- Check every command, option, label and number against the code of `api-foundry` or its running sample. Never guess.
- Start each page with `title`, `description` and `sidebar_position`. The description also feeds `llms.txt`.
- Add a page to the `index.md` of its section.
- Write short, simple sentences in the active voice. Never write a version number of a tool.
- Give a command without prompt, in an `sh` block; give its output in another block.
- Link pages by relative path to their `.md` file. Put images in `static/img/en/` and `static/img/fr/`, under the same
  name, link them by relative path, and describe them in the alternative text.
- Take screenshots on the standalone page of API Foundry, in the language of the page and in light colours;
  never show Microcks v1.
- Write every page in English in `docs/` and in French in `i18n/fr/docusaurus-plugin-content-docs/current/`, at the
  same path and in the same pull request: the build refuses a link to a page without translation. In French, name the
  buttons as the French page does (`messages_fr.properties` of `api-foundry`).
- Use plain Markdown, so that GitHub, the site and the agent mode show the same page. No JSX, no `:::` block.

## Site

- `npm run build` and `npm test` must pass before a commit.
- `plugins/agent-mode/markdown.mjs` stays pure, without file access; test it in `tests/`.
- `SITE_URL` and `SITE_BASE_URL` set the address of the site; never write that address elsewhere.
- Commits and pull request titles are Conventional Commits.
- Pin each GitHub action to a commit, with its version in a comment.
