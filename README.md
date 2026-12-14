# Kazi Md. Tawsif Rahman · Portfolio

[Live portfolio](https://tawsif-portfolio.flaro-tech.com/) · [Cloudflare Pages](https://portfolio-v1-bhh.pages.dev/)

A React and TypeScript portfolio featuring full-stack and backend projects, professional experience at BRAC IT, and research. The six Spring Boot Rescue Lab reports describe controlled experiments.

## Featured project · [LoanDesk](https://github.com/tawsif113/LoanDesk)

[Open the portfolio card](https://tawsif-portfolio.flaro-tech.com/#loandesk) and select **Follow a loan**. The interactive walkthrough compares two applications one taka apart, plus a decline. It explains why a returned application gets a new task ID, when a second approval is required and how the backend prevents duplicate decisions.

The [Workflow studio](https://loandesk-tawsif113.vercel.app/#studio) runs three embedded Flowable 8 engines. Change a DMN threshold, publish the rule and assign a BPMN review task by loan amount. Start a CMMN investigation to work through two tasks in either order. [Operations](https://loandesk-tawsif113.vercel.app/#operations) highlights active tasks and shows the model version behind each decision. Visitors can try this in a single browser tab. Docker Compose keeps published versions and running cases in PostgreSQL. The [Studio guide](https://github.com/tawsif113/LoanDesk/blob/main/docs/studio.md) explains how to test rule changes without moving existing cases.

The [live demo](https://loandesk-tawsif113.vercel.app/) runs each decision through Flowable and keeps sample cases in the current tab. The walkthrough runs locally in the visitor’s browser using illustrative steps. The [runnable application](https://github.com/tawsif113/LoanDesk#quick-start) uses React, Spring Boot, Flowable BPMN and PostgreSQL with Docker Compose. See its [architecture and transaction boundaries](https://github.com/tawsif113/LoanDesk/blob/main/docs/architecture.md) and [API examples](https://github.com/tawsif113/LoanDesk/blob/main/docs/api.md). The card image comes from the seeded workbench.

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
