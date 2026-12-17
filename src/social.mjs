export const canonicalOrigin = 'https://vzayemo.kinmila.workers.dev';
export const ukDescription = 'Взаємомовчання - практика глибинного сутнісного спілкування у внутрішній тиші.';
const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
export function socialMetadata(locale, copy, origin = process.env.SITE_ORIGIN || canonicalOrigin) {
  if (origin) {
    const url = new URL(origin);
    if (url.protocol !== 'https:' || url.pathname !== '/' || url.search || url.hash || url.username || url.password) throw new Error('SITE_ORIGIN must be an HTTPS origin');
    origin = url.origin;
  }
  const uk = locale === 'uk';
  const title = uk ? 'Взаємо — Практика Взаємомовчання' : 'Vzayemo — The practice of Vzayemo-Silence';
  const description = uk ? ukDescription : copy.enDefinition;
  const page = origin ? origin+(uk?'/uk.html':'/index.html') : '';
  const image = `${origin || ''}/social-${locale}.png`;
  const tag = (key,value,attr='property') => `<meta ${attr}="${key}" content="${escape(value)}">`;
  // Confirmed public origin; callers may explicitly omit URL metadata with an empty origin.
  return (origin ? `<link rel="canonical" href="${escape(page)}">` : '') + tag('description',description,'name') +
    tag('og:title',title) + tag('og:description',description) + tag('og:type','website') +
    tag('og:locale',uk?'uk_UA':'en_US') +
    tag('og:locale:alternate',uk?'en_US':'uk_UA') +
    tag('twitter:card','summary_large_image','name') +
    tag('twitter:title',title,'name') + tag('twitter:description',description,'name') +
    (origin ? tag('og:url',page) +
    tag('og:image',image) + tag('og:image:width','1200') + tag('og:image:height','630') +
    tag('og:image:type','image/png') + tag('og:image:alt',title) +
    tag('twitter:image',image,'name') + tag('twitter:image:alt',title,'name') : '');
}
