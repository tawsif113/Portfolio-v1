# Kazi Md. Tawsif Rahman · Portfolio

[Live portfolio](https://tawsif-portfolio.flaro-tech.com/) · [Cloudflare Pages](https://portfolio-v1-bhh.pages.dev/)

A React and TypeScript portfolio featuring full-stack and backend projects, professional experience at BRAC IT, and research. The NotifyFlow walkthrough traces a broadcast from a React dashboard to Spring Boot, PostgreSQL, RabbitMQ, and WebSocket subscribers. The six Spring Boot Rescue Lab reports describe controlled experiments.

## Development

Use Node.js 22 or 24 with npm.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5173 and refresh after editing. The development server builds the React client in memory. Rebuild to pick up HTML template or font changes.

- Edit projects, stack labels, work history, and links in [src/content.ts](src/content.ts).
- Edit the layout in [src/App.tsx](src/App.tsx), [src/Header.tsx](src/Header.tsx), and [src/Projects.tsx](src/Projects.tsx).
- Edit metadata in [src/page.html](src/page.html) and responsive styles in [styles.css](styles.css).
- The existing [Java backend résumé](assets/Tawsif_Rahman_Java_Backend_Resume.pdf) is served locally. Replace the file with an updated PDF when available. Both download links share the same path.
- The two WebP illustrations are local. The six project illustrations share a 3 × 2 sprite sheet. Fontsource provides the self-hosted fonts and their licenses in [assets/fonts](assets/fonts).

## Build, test, and deploy

```sh
npm run build
npm test
```

The build type-checks the components, renders HTML with React DOM, bundles the client with esbuild, and copies the fonts. The client hydrates the page to enable filters, the walkthrough, the clock, theme selection, and the mobile menu. Core content, links, and incident disclosures also work without JavaScript.

Cloudflare Pages publishes the repository root. Commit the generated **index.html**, **assets/portfolio.js**, and any updated fonts alongside source edits. The build adds content hashes to script and stylesheet URLs. The email markers in the HTML prevent Cloudflare from changing the contact markup before hydration.

Push a branch to review a Pages preview. Updates to **main** publish the production site automatically. No Cloudflare credentials are needed in the repository.
