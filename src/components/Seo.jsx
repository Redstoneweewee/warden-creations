import { site } from "../data/site";

const absolute = (path) => site.url + path;

// A page's search and link-preview tags. React moves them into <head>, and the build writes them into
// each page's HTML. Every page renders exactly one of these.
//   path    the page's address ("/addons/simple-arsenal"); leave it out for pages that shouldn't be indexed
//   image   a 1200×630 JPG (tools/build_og.py): some apps don't preview WebP
//   data    schema.org objects describing the page to search engines
//   noindex a page that gets link previews but stays out of search (the press kit)
export default function Seo({ title, description, path, image, imageAlt, data, noindex }) {
  if (!path) {
    return (
      <>
        <title>{title}</title>
        <meta name="robots" content="noindex" />
      </>
    );
  }
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? "noindex" : "max-image-preview:large"} />
      <link rel="canonical" href={absolute(path)} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={absolute(path)} />
      <meta property="og:image" content={absolute(image)} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      {data && <script
        type="application/ld+json"
        // "<" is escaped so no text in the data can close the script tag
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(/</g, "\\u003c"),
        }}
      />}
    </>
  );
}
