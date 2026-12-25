// Shared by the build and the Agent button: no Node.js module here.

/** The address of the Markdown of a page: the page itself plus `.md`; `index.md` for the home. */
export const markdownPathOf = (permalink) =>
  permalink.endsWith('/') ? `${permalink}index.md` : `${permalink}.md`

/** The page of a folder ends with `/` in Docusaurus, but the site serves it without (trailingSlash: false). */
export const servedPathOf = (permalink, baseUrl) => (permalink === baseUrl ? baseUrl : permalink.replace(/\/$/, ''))
