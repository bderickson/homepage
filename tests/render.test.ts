import { describe, expect, it } from 'vitest';
import { Window } from 'happy-dom';
import { renderBody, renderHead, renderNotFoundBody, renderWorkBody } from '../src/render';
import type { Content } from '../src/types';

const fixture: Content = {
  name: 'Test Person',
  description: 'Builds things',
  siteUrl: 'https://example.com',
  previewImage: { src: '/og.png' },
  photo: { src: '/photo.jpg' },
  about: ['First paragraph.', 'Second paragraph.'],
  links: [
    { label: 'LinkedIn', href: '' },
    { label: 'GitHub', href: 'https://github.com/example' },
    { label: 'Email', href: 'mailto:a@example.com' },
  ],
  projects: [
    {
      name: 'Both Links',
      description: 'Has a live site and code.',
      liveUrl: 'https://live.example.com',
      repoUrl: 'https://github.com/example/both',
    },
    {
      name: 'No Links',
      description: 'Nothing to link yet.',
    },
  ],
  otherProjects: [
    {
      name: 'Gadget',
      description: 'Built on other people\'s work.',
      links: [
        { label: 'Upstream', href: 'https://github.com/example/upstream' },
        { label: 'Unset', href: '' },
      ],
      image: { src: '/gadget.jpg', alt: 'The "gadget" on a shelf' },
    },
  ],
  work: {
    linkLabel: 'More about my work',
    title: 'Work',
    description: 'Stories & quotes',
    intro: ['Work intro one.', 'Work intro two.'],
    stories: [
      { title: 'First story', body: ['Para one.', 'Para two.'] },
      { title: 'Second story', body: ['Only para.'] },
    ],
    quotes: [
      { text: 'Solves problems & <stuff>.', by: 'Pat, former manager' },
      { text: 'Kind and patient.', by: 'Sam, manager' },
    ],
  },
  notFound: { title: 'Lost & found', text: "That page isn't here." },
};

function parse(html: string): Document {
  const document = new Window().document as unknown as Document;
  document.body.innerHTML = html;
  return document;
}

const texts = (els: Iterable<Element>) => [...els].map((e) => e.textContent?.trim());

describe('renderBody', () => {
  it('renders the name in h1 and keeps the description out of the page body', () => {
    const doc = parse(renderBody(fixture));
    expect(doc.querySelector('h1')?.textContent).toBe('Test Person');
    expect(doc.body.textContent).not.toContain('Builds things');
  });

  it('puts the photo after the name and links, so it sits on the right', () => {
    const doc = parse(renderBody(fixture));
    const header = doc.querySelector('header')!;
    expect(header.lastElementChild?.matches('img.photo')).toBe(true);
    expect(header.querySelector('.intro h1')).not.toBeNull();
    expect(header.querySelector('.intro nav.links')).not.toBeNull();
  });

  it('renders one about paragraph per entry, in order', () => {
    const doc = parse(renderBody(fixture));
    expect(texts(doc.querySelectorAll('#about p:not(.more)'))).toEqual(fixture.about);
  });

  it('renders projects in order with name and description, and no tech list', () => {
    const doc = parse(renderBody(fixture));
    const projects = [...doc.querySelectorAll('#projects .project')];
    expect(projects).toHaveLength(2);
    expect(projects.map((p) => p.querySelector('h3')?.textContent)).toEqual(['Both Links', 'No Links']);
    expect(projects.map((p) => p.querySelector('p')?.textContent)).toEqual([
      'Has a live site and code.',
      'Nothing to link yet.',
    ]);
    expect(doc.querySelector('.tech')).toBeNull();
  });

  it('renders the header photo as decorative (empty alt), since the name sits beside it', () => {
    const doc = parse(renderBody(fixture));
    const img = doc.querySelector('header img.photo');
    expect(img?.getAttribute('src')).toBe('/photo.jpg');
    expect(img?.getAttribute('alt')).toBe('');
  });

  it('renders no header img when there is no photo', () => {
    const doc = parse(renderBody({ ...fixture, photo: undefined }));
    expect(doc.querySelector('header img')).toBeNull();
  });

  it('labels project links "Live site" and "Code" with their hrefs', () => {
    const doc = parse(renderBody(fixture));
    const links = [...doc.querySelectorAll('#projects .project')[0].querySelectorAll('a')];
    expect(links.map((a) => [a.textContent, a.getAttribute('href')])).toEqual([
      ['Live site', 'https://live.example.com'],
      ['Code', 'https://github.com/example/both'],
    ]);
  });

  it('renders no links at all for a project with neither URL', () => {
    const doc = parse(renderBody(fixture));
    const noLinks = doc.querySelectorAll('#projects .project')[1];
    expect(noLinks.querySelectorAll('a')).toHaveLength(0);
    expect(noLinks.querySelector('.project-links')).toBeNull();
  });

  it('lists other projects in their own section after the software projects', () => {
    const doc = parse(renderBody(fixture));
    expect(texts(doc.querySelectorAll('main h2'))).toEqual(['About me', 'Software projects', 'Other projects']);
    expect(texts(doc.querySelectorAll('#other-projects h3'))).toEqual(['Gadget']);
  });

  it('renders a project\'s named links and skips ones with no href', () => {
    const doc = parse(renderBody(fixture));
    const links = [...doc.querySelectorAll('#other-projects a')];
    expect(links.map((a) => [a.textContent, a.getAttribute('href')])).toEqual([
      ['Upstream', 'https://github.com/example/upstream'],
    ]);
  });

  it('shows a project\'s image with its alt text, and none for projects without one', () => {
    const doc = parse(renderBody(fixture));
    const img = doc.querySelector('#other-projects .project img');
    expect(img?.getAttribute('src')).toBe('/gadget.jpg');
    expect(img?.getAttribute('alt')).toBe('The "gadget" on a shelf');
    expect(doc.querySelector('#projects img')).toBeNull();
  });

  it('marks only images flagged wide, so they can fill the text column', () => {
    const image = { src: '/a.jpg', alt: 'a' };
    const doc = parse(renderBody({
      ...fixture,
      otherProjects: [
        { name: 'Normal', description: 'd', image },
        { name: 'Wide', description: 'd', image: { ...image, wide: true } },
      ],
    }));
    const imgs = [...doc.querySelectorAll('#other-projects img')];
    expect(imgs.map((i) => i.classList.contains('wide'))).toEqual([false, true]);
  });

  it('leaves out the other-projects section when there are none', () => {
    const doc = parse(renderBody({ ...fixture, otherProjects: [] }));
    expect(doc.querySelector('#other-projects')).toBeNull();
  });

  it('skips profile links whose href is empty and keeps the rest in order', () => {
    const doc = parse(renderBody(fixture));
    const links = [...doc.querySelectorAll('nav.links a')];
    expect(links.map((a) => [a.textContent, a.getAttribute('href')])).toEqual([
      ['GitHub', 'https://github.com/example'],
      ['Email', 'mailto:a@example.com'],
    ]);
  });

  it('renders HTML-special characters as text, not markup', () => {
    const doc = parse(renderBody({ ...fixture, name: 'R&D <Lab>' }));
    const h1 = doc.querySelector('h1')!;
    expect(h1.textContent).toBe('R&D <Lab>');
    expect(h1.innerHTML).toContain('&amp;');
    expect(h1.querySelector('lab')).toBeNull();
  });

  it('escapes quotes inside attribute values', () => {
    const doc = parse(renderBody({
      ...fixture,
      projects: [{ name: 'Q', description: 'd', liveUrl: 'https://x.example.com/?a="b"' }],
    }));
    expect(doc.querySelector('.project a')?.getAttribute('href')).toBe('https://x.example.com/?a="b"');
  });

  it('ends the About section with a link to the work page', () => {
    const doc = parse(renderBody(fixture));
    const link = doc.querySelector('#about a:last-child');
    expect(link?.textContent).toBe('More about my work');
    expect(link?.getAttribute('href')).toBe('/work/');
  });

  it('puts the current year and name in the footer', () => {
    const doc = parse(renderBody(fixture));
    expect(doc.querySelector('footer')?.textContent?.trim()).toBe(`© ${new Date().getFullYear()} Test Person`);
  });
});

describe('renderWorkBody', () => {
  it('opens with the intro paragraphs, in order', () => {
    const doc = parse(renderWorkBody(fixture));
    expect(doc.querySelector('main')?.firstElementChild?.id).toBe('approach');
    expect(texts(doc.querySelectorAll('#approach p'))).toEqual(fixture.work.intro);
  });

  it('leaves out the intro section when it is empty', () => {
    const doc = parse(renderWorkBody({ ...fixture, work: { ...fixture.work, intro: [] } }));
    expect(doc.querySelector('#approach')).toBeNull();
  });

  it('links back home, then shows the page title', () => {
    const doc = parse(renderWorkBody(fixture));
    const home = doc.querySelector('header a');
    expect(home?.getAttribute('href')).toBe('/');
    expect(home?.textContent).toContain('Test Person');
    expect(doc.querySelector('h1')?.textContent).toBe('Work');
    expect(doc.querySelector('header p')).toBeNull();
  });

  it('renders stories in order, one paragraph per body entry', () => {
    const doc = parse(renderWorkBody(fixture));
    const stories = [...doc.querySelectorAll('#stories .story')];
    expect(stories.map((s) => s.querySelector('h3')?.textContent)).toEqual(['First story', 'Second story']);
    expect(texts(stories[0].querySelectorAll('p'))).toEqual(['Para one.', 'Para two.']);
  });

  it('renders each quote with its attribution, escaped', () => {
    const doc = parse(renderWorkBody(fixture));
    const quotes = [...doc.querySelectorAll('#quotes figure')];
    expect(quotes).toHaveLength(2);
    expect(quotes[0].querySelector('blockquote')?.textContent?.trim()).toBe('Solves problems & <stuff>.');
    expect(quotes[0].querySelector('figcaption')?.textContent).toContain('Pat, former manager');
    expect(quotes[0].querySelector('stuff')).toBeNull();
  });

  it('leaves out the quotes section when there are none', () => {
    const doc = parse(renderWorkBody({ ...fixture, work: { ...fixture.work, quotes: [] } }));
    expect(doc.querySelector('#quotes')).toBeNull();
  });
});

describe('renderNotFoundBody', () => {
  it('links back home, then explains, escaped', () => {
    const doc = parse(renderNotFoundBody(fixture));
    expect(doc.querySelector('header a')?.getAttribute('href')).toBe('/');
    expect(doc.querySelector('h1')?.textContent).toBe('Lost & found');
    expect(doc.querySelector('main p')?.textContent).toBe("That page isn't here.");
    expect(doc.querySelector('footer')?.textContent).toContain('Test Person');
  });
});

describe('renderHead', () => {
  it('titles a subpage and points its preview URL at that page', () => {
    const head = renderHead(fixture, { title: 'Work', path: '/work/' });
    expect(head).toContain('<title>Work · Test Person</title>');
    expect(head).toContain('<meta property="og:url" content="https://example.com/work/">');
  });

  it("uses a subpage's own description when it has one", () => {
    const head = renderHead(fixture, { title: 'Work', path: '/work/', description: 'Stories & quotes' });
    expect(head).toContain('<meta name="description" content="Stories &amp; quotes">');
    expect(head).toContain('<meta property="og:description" content="Stories &amp; quotes">');
    expect(head).not.toContain('Builds things');
  });

  it('includes title and description', () => {
    const head = renderHead(fixture);
    expect(head).toContain('<title>Test Person</title>');
    expect(head).toContain('<meta name="description" content="Builds things">');
  });

  it('describes the page for link previews, with absolute URLs', () => {
    const head = renderHead(fixture);
    expect(head).toContain('<meta property="og:title" content="Test Person">');
    expect(head).toContain('<meta property="og:description" content="Builds things">');
    expect(head).toContain('<meta property="og:url" content="https://example.com/">');
    expect(head).toContain('<meta property="og:image" content="https://example.com/og.png">');
    expect(head).not.toContain('og:image:alt');
    expect(head).toContain('<meta name="twitter:card" content="summary_large_image">');
  });

  it('lets search engines index every page', () => {
    expect(renderHead(fixture)).not.toContain('noindex');
    expect(renderHead(fixture, { title: 'Work', path: '/work/' })).not.toContain('noindex');
  });
});
