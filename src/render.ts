import { escapeHtml as e } from './html';
import type { Content, Project } from './types';

export function renderHead(c: Content): string {
  return [
    `<title>${e(c.name)}</title>`,
    `<meta name="description" content="${e(c.tagline)}">`,
    c.draft ? '<meta name="robots" content="noindex">' : '',
  ]
    .filter(Boolean)
    .join('\n    ');
}

function link(label: string, href: string): string {
  return `<a href="${e(href)}">${e(label)}</a>`;
}

function renderProject(p: Project): string {
  const links = [
    p.liveUrl ? link('Live site', p.liveUrl) : '',
    p.repoUrl ? link('Code', p.repoUrl) : '',
  ].filter(Boolean);
  return `<li class="project">
          <h3>${e(p.name)}</h3>
          <p>${e(p.description)}</p>
          <p class="tech">${e(p.tech.join(' · '))}</p>${
            links.length ? `\n          <p class="project-links">${links.join(' ')}</p>` : ''
          }
        </li>`;
}

export function renderBody(c: Content): string {
  const profileLinks = c.links.filter((l) => l.href).map((l) => link(l.label, l.href));
  return `<header>
      <h1>${e(c.name)}</h1>
      <p class="tagline">${e(c.tagline)}</p>
      <nav class="links">${profileLinks.join(' ')}</nav>
    </header>
    <main>
      <section id="about">
        <h2>About me</h2>
        ${c.about.map((para) => `<p>${e(para)}</p>`).join('\n        ')}
      </section>
      <section id="projects">
        <h2>Projects</h2>
        <ul class="projects">
        ${c.projects.map(renderProject).join('\n        ')}
        </ul>
      </section>
    </main>
    <footer>© ${new Date().getFullYear()} ${e(c.name)}</footer>`;
}
