<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Werken aan deze repo (ChatGPT en andere AI's)

- `master` = de live website. Elke push naar `master` staat binnen een paar minuten live.
- Push nooit direct naar `master` en merge nooit zelf. Werk op een eigen branch en open een pull request naar `master`; Claude controleert de PR en merget hem.
- Wijzig URL's, metadata, JSON-LD, `lib/`, `app/api/`, `public/` en deploy-bestanden (`scripts/`, `deploy/`, `.github/`, `ecosystem.config.cjs`) alleen als dat in de opdracht staat.
- Voeg nooit verzonnen reviews, aantallen of claims toe.
