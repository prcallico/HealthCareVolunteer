import { useEffect } from 'react';

const SITE_NAME = 'HealthCare Volunteer';
const DEFAULT_TITLE = 'HealthCare Volunteer — The World\'s Pro Bono Healthcare Network';
const DEFAULT_DESC  = 'HealthCare Volunteer connects medical professionals, students, donors, and organizations with vetted nonprofits serving underserved communities worldwide.';

/**
 * PageMeta — drop this at the top of any page component.
 * Sets document.title, meta description, and OG tags.
 *
 * @prop {string} title       - Page-specific title (appended with "| HealthCare Volunteer")
 * @prop {string} description - Meta description for this page
 * @prop {string} canonical   - Canonical path, e.g. "/volunteer"
 * @prop {string} [lang]      - Page language for <html lang> (managed by LangContext)
 */
export default function PageMeta({ title, description, canonical }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE;
    const desc      = description || DEFAULT_DESC;
    const canonicalUrl = canonical
      ? `https://healthcarevolunteer.com${canonical}`
      : 'https://healthcarevolunteer.com';

    // ── document.title ────────────────────────────────────────
    document.title = fullTitle;

    // ── Helper: upsert a <meta> tag ───────────────────────────
    function setMeta(attr, attrVal, content) {
      let el = document.querySelector(`meta[${attr}="${attrVal}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    }

    // ── Helper: upsert <link rel="canonical"> ─────────────────
    function setCanonical(href) {
      let el = document.querySelector('link[rel="canonical"]');
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', 'canonical');
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    }

    // Standard meta
    setMeta('name',     'description',    desc);

    // Open Graph
    setMeta('property', 'og:title',       fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url',         canonicalUrl);
    setMeta('property', 'og:type',        'website');
    setMeta('property', 'og:site_name',   SITE_NAME);

    // Twitter Card
    setMeta('name', 'twitter:card',        'summary_large_image');
    setMeta('name', 'twitter:title',       fullTitle);
    setMeta('name', 'twitter:description', desc);

    setCanonical(canonicalUrl);

    // Restore default title on unmount
    return () => { document.title = DEFAULT_TITLE; };
  }, [title, description, canonical]);

  return null; // renders nothing
}
