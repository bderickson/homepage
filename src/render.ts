import { escapeHtml as e } from './html';
import type { Content, Project, Quote, Story } from './types';

/** `page` is for subpages; the homepage uses the defaults. */
export function renderHead(
  c: Content,
  page: { title?: string; path: string; description?: string; noindex?: boolean } = { path: '/' },
): string {
  const title = page.title ? `${page.title} · ${c.name}` : c.name;
  const description = page.description ?? c.description;
  return [
    `<title>${e(title)}</title>`,
    `<meta name="description" content="${e(description)}">`,
    '<meta property="og:type" content="website">',
    `<meta property="og:title" content="${e(title)}">`,
    `<meta property="og:description" content="${e(description)}">`,
    `<meta property="og:url" content="${e(c.siteUrl + page.path)}">`,
    `<meta property="og:image" content="${e(c.siteUrl + c.previewImage.src)}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
    ...(page.noindex ? ['<meta name="robots" content="noindex">'] : []),
  ].join('\n    ');
}

function link(label: string, href: string): string {
  return `<a href="${e(href)}">${e(label)}</a>`;
}

function renderProject(p: Project): string {
  const links = [
    p.liveUrl ? link('Live site', p.liveUrl) : '',
    p.repoUrl ? link('Code', p.repoUrl) : '',
    ...(p.links ?? []).map((l) => (l.href ? link(l.label, l.href) : '')),
  ].filter(Boolean);
  const image = p.image
    ? `\n          <img class="project-image${p.image.wide ? ' wide' : ''}" src="${e(p.image.src)}" alt="${e(p.image.alt)}" width="1280" height="720" loading="lazy">`
    : '';
  return `<li class="project">
          <h3>${e(p.name)}</h3>
          <p>${e(p.description)}</p>${
            links.length ? `\n          <p class="project-links">${links.join(' ')}</p>` : ''
          }${image}
        </li>`;
}

function renderProjectSection(id: string, title: string, projects: Project[]): string {
  if (!projects.length) return '';
  return `
      <section id="${id}">
        <h2>${e(title)}</h2>
        <ul class="projects">
        ${projects.map(renderProject).join('\n        ')}
        </ul>
      </section>`;
}

export function renderBody(c: Content): string {
  const profileLinks = c.links.filter((l) => l.href).map((l) => link(l.label, l.href));
  const photo = c.photo
    ? `\n      <img class="photo" src="${e(c.photo.src)}" alt="" width="160" height="160">`
    : '';
  return `<header>
      <div class="intro">
        <h1>${e(c.name)}</h1>
        <nav class="links">${profileLinks.join(' ')}</nav>
      </div>${photo}
    </header>
    <main>
      <section id="about">
        <h2>About me</h2>
        ${c.about.map((para) => `<p>${e(para)}</p>`).join('\n        ')}
        <p class="more">${link(c.work.linkLabel, '/work/')}</p>
      </section>${renderProjectSection('projects', 'Software projects', c.projects)}${renderProjectSection(
        'other-projects',
        'Other projects',
        c.otherProjects,
      )}
    </main>
    ${renderFooter(c)}`;
}

function renderFooter(c: Content): string {
  return `<footer>© ${new Date().getFullYear()} ${e(c.name)}</footer>`;
}

function renderStory(s: Story): string {
  return `<li class="project story">
          <h3>${e(s.title)}</h3>
          ${s.body.map((para) => `<p>${e(para)}</p>`).join('\n          ')}
        </li>`;
}

function renderQuote(q: Quote): string {
  return `<figure class="quote">
          <blockquote>${e(q.text)}</blockquote>
          <figcaption>${e(q.by)}</figcaption>
        </figure>`;
}

export function renderWorkBody(c: Content): string {
  const w = c.work;
  const intro = w.intro.length
    ? `
      <section id="approach">
        <h2>How I work</h2>
        ${w.intro.map((para) => `<p>${e(para)}</p>`).join('\n        ')}
      </section>`
    : '';
  const quotes = w.quotes.length
    ? `
      <section id="quotes">
        <h2>What people say</h2>
        ${w.quotes.map(renderQuote).join('\n        ')}
      </section>`
    : '';
  return `<header class="page-header">
      <a class="home" href="/">← ${e(c.name)}</a>
      <h1>${e(w.title)}</h1>
    </header>
    <main>${intro}${quotes}
      <section id="stories">
        <h2>Stories</h2>
        <ul class="projects">
        ${w.stories.map(renderStory).join('\n        ')}
        </ul>
      </section>
    </main>
    ${renderFooter(c)}`;
}

export function renderNotFoundBody(c: Content): string {
  return `<header class="page-header">
      <a class="home" href="/">← ${e(c.name)}</a>
      <h1>${e(c.notFound.title)}</h1>
    </header>
    <main>
      <p>${e(c.notFound.text)}</p>
    </main>
    ${renderFooter(c)}`;
}
