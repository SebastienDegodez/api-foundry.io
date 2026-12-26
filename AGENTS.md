# Agent instructions

## Pages

- One kind of page per file. Tutorial: a lesson on the sample, a visible result at each step, 1,500 words at most.
  Guide: one task, with Prerequisites, Troubleshooting and Next steps, 800 words at most. Explanation: the reasons, no
  procedure. Reference: facts, in tables.
- Check every command, option, label and number against the code of `api-foundry` or its running sample. Never guess.
- Start each page with `title`, `description` and `sidebar_position`. The description also feeds `llms.txt`.
- Add a page to the `index.md` of its section.
- Write short, simple sentences in the active voice. Never write a version number of a tool.
- Open with one sentence that says what the reader gets; the site shows it larger. Say what the page covers in two or
  three more sentences, then start. No greeting, no praise, no emoji.
- Title a step with a verb. Under it: one or two sentences, one command or one list of clicks, then what the reader sees.
- Address the reader as « you », in the present tense. State a fact, then its limit. Prefer a table to a paragraph that
  lists.
- End with **Next steps**: a list of `[Page](page.md): what the reader does there.`, which the site shows as cards
  (`plugins/cards`). Give the same form to every list that sends the reader elsewhere.
- Open a tutorial with a GIF of the whole path, under 30 seconds and 2 MB, one per language, with short captions. Its
  alternative text tells the path. Never let the page depend on it.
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
- `SITE_URL` and `SITE_BASE_URL` set the address of the site. Only the prompt of `docs/index.md` and its translation
  repeat it, since a reader copies it: a test compares them.
- Commits and pull request titles are Conventional Commits.
- Pin each GitHub action to a commit, with its version in a comment.
