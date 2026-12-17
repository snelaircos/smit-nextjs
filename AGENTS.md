<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Redesign (branch `demo`)

Werk je aan de nieuwe opmaak? Lees eerst `REDESIGN-BRIEF.md`. Kort:
- `master` = live site, elke push gaat direct live. Nooit op `master` werken of er een PR naartoe openen.
- Werk op een eigen branch vanaf `demo` en open de pull request naar `demo`.
- Alleen opmaak aanpassen (components, globals.css, className/JSX). URL's, teksten, metadata, JSON-LD, `lib/`, `app/api/` en deploy-bestanden blijven ongewijzigd.
