# Company Documentation Website

This project publishes the Markdown documentation in `docs/` as a browser-based website using Docusaurus and GitHub Pages.

## 1. Requirements

- Node.js 20 or 22
- npm
- Git
- A GitHub repository

## 2. Configure GitHub Pages

This repository is configured for `sukumar122/DataEngineerDocs`:
```js
url: 'https://sukumar122.github.io',
baseUrl: '/DataEngineerDocs/',
organizationName: 'sukumar122',
projectName: 'DataEngineerDocs',
```

If you fork this project, update these values in `docusaurus.config.js` to match your GitHub account and repository. For a user/organization site repository named `<owner>.github.io`, set `baseUrl: '/'`.

## 3. Install and run locally

From this project folder:

```bash
npm install
npm run start
```

Open `http://localhost:3000`.

## 4. Build and check

```bash
npm run build
npm run serve
```

The generated static website is placed in `build/`.

## 5. Publish to GitHub Pages

1. Create a GitHub repository and push this project to its `main` branch.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push to `main`. The workflow at `.github/workflows/deploy.yml` builds and deploys the site.
5. Check the **Actions** tab for deployment status.

The website URL is:

`https://sukumar122.github.io/DataEngineerDocs/`

## 6. Deploying to Vercel

Import this repository into Vercel and use the default build command, `npm run build`, with `build` as the output directory. The Docusaurus configuration detects Vercel automatically and uses `/` as the base URL; GitHub Pages continues to use `/DataEngineerDocs/`.

## 7. Updating documentation

Edit or add `.md` files inside `docs/`. Keep images in their existing relative folders so Markdown image links continue to work. Commit and push to `main`; GitHub Actions republishes the site automatically.

## Documentation sections

- `docs/onboarding/` — developer onboarding guides
- `docs/technology/` — Git, Docker, Kubernetes and other technology guides
- `docs/projects/` — project information
- `docs/team/` — team information

## Notes

- The original Markdown files, images and `_category_.json` files from the supplied ZIP are retained.
- The sidebar is generated automatically from the `docs/` directory structure.
- Check any Markdown links and image paths in the browser after the first local run.
