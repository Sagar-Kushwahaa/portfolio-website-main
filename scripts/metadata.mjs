import { experience, profile, sections } from "../src/content/portfolio.js";

const title = `${profile.name} | Accounting & Inventory Portfolio`;
const imageUrl = new URL(profile.socialImage, profile.site).href;
const escapeHtml = (value) => value.replace(/[&<>"']/g, (match) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[match]);

export const head = [
  `<title>${escapeHtml(title)}</title>`,
  `<meta name="description" content="${escapeHtml(profile.description)}">`,
  `<link rel="canonical" href="${escapeHtml(profile.site)}">`,
  ...Object.entries({
    "og:type": "profile",
    "og:title": title,
    "og:description": profile.description,
    "og:url": profile.site,
    "og:image": imageUrl,
    "og:image:alt": `${profile.name}, accounting, inventory and ERP operations`,
    "og:image:width": "1200",
    "og:image:height": "630",
  }).map(([key, value]) => `<meta property="${key}" content="${escapeHtml(value)}">`),
  ...Object.entries({
    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": profile.description,
    "twitter:image": imageUrl,
    "twitter:image:alt": `${profile.name}, accounting, inventory and ERP operations`,
  }).map(([key, value]) => `<meta name="${key}" content="${escapeHtml(value)}">`),
];

const structuredProfile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${profile.site}#profile`,
  url: profile.site,
  name: title,
  description: profile.description,
  mainEntity: {
    "@type": "Person",
    "@id": `${profile.site}#person`,
    name: profile.name,
    url: profile.site,
    image: new URL(profile.portrait, profile.site).href,
    jobTitle: experience.roles[0].title,
    worksFor: { "@type": "Organization", name: experience.employer },
    sameAs: [profile.linkedin, profile.github],
  },
};

head.push(`<script type="application/ld+json">${JSON.stringify(structuredProfile).replace(/</g, "\\u003c")}</script>`);

const sitemapUrl = new URL("sitemap.xml", profile.site).href;
export const discoveryFiles = {
  "robots.txt": `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`,
  "sitemap.xml": `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${escapeHtml(profile.site)}</loc></url>\n</urlset>\n`,
  "llms.txt": [
    `# ${profile.name}\n`,
    `> ${profile.description}\n`,
    "## Portfolio\n",
    `- [Portfolio home](${profile.site}): Professional profile and public portfolio.`,
    ...sections.map(({ id, label, summary }) => `- [${label}](${profile.site}#${id}): ${summary}`),
    "",
  ].join("\n"),
};
