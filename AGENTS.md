# Portfolio contributor instructions

- Read [architecture.md](architecture.md) before changing routes, content ownership, or deployment.
- Keep changes small. Use static Astro components, strict TypeScript, semantic HTML, and the existing CSS tokens.
- Preserve the owner’s wording, project history, contact details, résumé, and legacy URLs. Clearly label concept screens and fictional data.
- Keep .local/ read-only. Exclude generated output and local files from version control.
- Use Node 26 and npm ci. Run npm test after changes. Run flutter analyze when required by the workspace rules.
- Check both themes in a browser, including narrow mobile widths, keyboard navigation, and the résumé print layout when affected.
- Get explicit owner approval before pushing, publishing, or running the deployment workflow.
