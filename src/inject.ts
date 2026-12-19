import { renderBody, renderHead, renderNotFoundBody, renderWorkBody } from './render';
import type { Content } from './types';

/**
 * Fills each page's HTML markers with rendered content.
 * Replacements are functions: a string replacement would treat `$&`, `$'` and `$$` in the copy as patterns.
 */
export function injectContent(html: string, c: Content): string {
  return html
    .replace('<!--head-->', () => renderHead(c))
    .replace('<!--body-->', () => renderBody(c))
    .replace('<!--work-head-->', () => renderHead(c, { title: c.work.title, path: '/work/', description: c.work.description }))
    .replace('<!--work-body-->', () => renderWorkBody(c))
    .replace('<!--404-head-->', () => renderHead(c, { title: c.notFound.title, path: '/404', noindex: true }))
    .replace('<!--404-body-->', () => renderNotFoundBody(c));
}
