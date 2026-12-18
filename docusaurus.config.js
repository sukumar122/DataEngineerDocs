const isVercel = process.env.VERCEL === '1';
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

const config = {
  title: 'Company Documentation',
  tagline: 'Developer onboarding, technology guides, projects and team knowledge',
  favicon: 'img/favicon.ico',

  url: isVercel && vercelUrl ? `https://${vercelUrl}` : 'https://sukumar122.github.io',

  baseUrl: isVercel ? '/' : '/DataEngineerDocs/',

  organizationName: 'sukumar122',
  projectName: 'DataEngineerDocs',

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
