// IMPORTANT: Replace the four GitHub values below before deploying.
const config = {
  title: 'Company Documentation',
  tagline: 'Developer onboarding, technology guides, projects and team knowledge',
  favicon: 'img/favicon.ico',

  // Example: https://sukumar0123.github.io
  url: 'https://YOUR_GITHUB_USERNAME.github.io',

  // Example: /company-documentation/
  // Use '/' only for a repository named YOUR_GITHUB_USERNAME.github.io
  baseUrl: '/YOUR_REPOSITORY_NAME/',

  organizationName: 'YOUR_GITHUB_USERNAME',
  projectName: 'YOUR_REPOSITORY_NAME',

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          editUrl: undefined
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css'
        }
      }
    ]
  ],

  themeConfig: {
    navbar: {
      title: 'Company Docs',
      logo: {
        alt: 'Company Documentation',
        src: 'img/logo.svg'
      },
      items: [
        { type: 'doc', docId: 'onboarding/developer-folder-structure', label: 'Onboarding', position: 'left' },
        { type: 'doc', docId: 'technology/git-getting-started', label: 'Technology', position: 'left' },
        { type: 'doc', docId: 'projects/Project', label: 'Projects', position: 'left' },
        { type: 'doc', docId: 'team/team', label: 'Team', position: 'left' }
      ]
    },
    footer: {
      style: 'dark',
      copyright: `Copyright © ${new Date().getFullYear()} Company Documentation.`
    },
    prism: {
      additionalLanguages: ['bash', 'powershell', 'docker', 'yaml', 'json']
    }
  }
};

module.exports = config;
