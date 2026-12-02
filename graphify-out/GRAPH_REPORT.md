# Graph Report - portfolio  (2026-12-02)

## Corpus Check
- 30 files · ~44,176 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 131 nodes · 155 edges · 15 communities (14 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d953dcb7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- devDependencies
- dependencies
- constants/index.js
- App.jsx
- Contacts.jsx
- Home.jsx
- package.json
- React + Vite

## God Nodes (most connected - your core abstractions)
1. `scripts` - 5 edges
2. `site` - 4 edges
3. `Loader()` - 3 edges
4. `@emailjs/browser` - 2 edges
5. `@react-spring/three` - 2 edges
6. `@react-three/drei` - 2 edges
7. `@react-three/fiber` - 2 edges
8. `@tailwindcss/vite` - 2 edges
9. `react` - 2 edges
10. `react-dom` - 2 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (15 total, 1 thin omitted)

### Community 0 - "devDependencies"
Cohesion: 0.08
Nodes (25): autoprefixer, eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, devDependencies, autoprefixer (+17 more)

### Community 1 - "dependencies"
Cohesion: 0.10
Nodes (21): @emailjs/browser, dependencies, @emailjs/browser, react, react-dom, react-router-dom, react-spring, @react-spring/three (+13 more)

### Community 2 - "constants/index.js"
Cohesion: 0.16
Nodes (10): journey, services, site, skills, socialLinks, stats, AboutScene(), CTA() (+2 more)

### Community 3 - "App.jsx"
Cohesion: 0.17
Nodes (8): App(), project, projectCategories, About(), LINKS, Navbar(), Projects(), ScrollToTop()

### Community 4 - "Contacts.jsx"
Cohesion: 0.16
Nodes (9): ContactScene(), Loader(), Contact(), CONTACT_METHODS, EMAILJS, NEXT_STEPS, PROJECT_TYPES, SOCIALS (+1 more)

### Community 5 - "Home.jsx"
Cohesion: 0.21
Nodes (7): HomeInfo(), SoundToggle(), Home(), Bird(), Island(), Plane(), Sky()

### Community 6 - "package.json"
Cohesion: 0.20
Nodes (9): name, private, scripts, build, dev, lint, preview, type (+1 more)

## Knowledge Gaps
- **38 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+33 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `devDependencies` connect `devDependencies` to `package.json`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _38 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._