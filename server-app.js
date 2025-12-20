const express = require("express");
const fs = require("fs");
const path = require("path");
const React = require("react");
const { renderToString } = require("react-dom/server");
const { StaticRouter } = require("react-router-dom/server");
const { HelmetProvider } = require("react-helmet-async");
// const cors = require('cors');
const BaseUrl = "http://139.59.6.206/sonamlabel";


/* ------------------------------------------------------------------
   ✅ Loading React App
   -------------------------------------------------------------------*/
const App = require("./src/App").default;
const app = express();

// app.use(cors({
//   origin: '*'
// }));

/* ------------------------------------------------------------------
    Server Static Assets
   -------------------------------------------------------------------*/
app.use(express.static("./build", { index: false }));


/* ------------------------------------------------------------------
   Helper to render the app and inject initial data + SEO
   -------------------------------------------------------------------*/
async function renderPage(res, req, initialData = {}, initialSeo = {}) {
  const context = {};
  const helmetContext = {};

  const appHtml = renderToString(
    React.createElement(
      HelmetProvider,
      { context: helmetContext },
      React.createElement(
        StaticRouter,
        { location: req.url, context },
        React.createElement(App, { initialData, initialSeo })
      )
    )
  );

  const { helmet } = helmetContext;
  const indexFile = path.resolve("./build/index.html");

  fs.readFile(indexFile, "utf8", (err, data) => {
    if (err) {
      console.error("❌ Error reading index.html", err);
      return res.status(500).send("Internal Server Error");
    }


    /* ------------------------------------------------------------------
       Build SEO tags from API data (initialSeo)
       -------------------------------------------------------------------*/
    // const seoTags = `
    //   <!-- Basic Meta Tags -->
    //   <title>${initialSeo.title || "Default Title"}</title>
    //   <meta name="keywords" content="${initialSeo.keywords || "default, keywords"}" />
    //   <meta name="description" content="${initialSeo.description || "Default description"}" />
    //   ${initialSeo.canonical_tag ? `<link rel="canonical" href="${initialSeo.canonical_tag}" />` : ""}

    //   <!-- Open Graph Meta Tags -->
    //   <meta property="og:locale" content="${initialSeo.og_locale || "en_US"}" />
    //   <meta property="og:type" content="${initialSeo.og_type || "website"}" />
    //   <meta property="og:title" content="${initialSeo.og_title || initialSeo.title || "Default Title"}" />
    //   <meta property="og:description" content="${initialSeo.og_description || initialSeo.description || "Default description"}" />
    //   <meta property="og:url" content="${initialSeo.og_url || ""}" />
    //   <meta property="og:site_name" content="${initialSeo.og_site_name || "Default Site Name"}" />
    //   ${initialSeo.og_image ? `<meta property="og:image" content="${initialSeo.og_image}" />` : ""}

    //   <!-- Twitter Meta Tags -->
    //   <meta name="twitter:card" content="${initialSeo.twitter_card || "summary_large_image"}" />
    //   <meta name="twitter:site" content="${initialSeo.twitter_site || "@default_site"}" />
    //   <meta name="twitter:title" content="${initialSeo.twitter_title || initialSeo.title || "Default Title"}" />
    //   <meta name="twitter:description" content="${initialSeo.twitter_description || initialSeo.description || "Default description"}" />
    //   ${initialSeo.twitter_image ? `<meta name="twitter:image" content="${initialSeo.twitter_image}" />` : ""}
    //   ${initialSeo.twitter_creator ? `<meta name="twitter:creator" content="${initialSeo.twitter_creator}" />` : ""}

    //   <!-- Schema Markup -->
    //   ${initialSeo.faq_schema ? `<script type="application/ld+json">${initialSeo.faq_schema}</script>` : ""}
    //   ${initialSeo.article_schema ? `<script type="application/ld+json">${initialSeo.article_schema}</script>` : ""}
    //   ${initialSeo.review_schema ? `<script type="application/ld+json">${initialSeo.review_schema}</script>` : ""}
    //   ${initialSeo.organisation_schema ? `<script type="application/ld+json">${initialSeo.organisation_schema}</script>` : ""}
    // `;


    /* ------------------------------------------------------------------
       Inject rendered app into #root
       -------------------------------------------------------------------*/
    let html = data.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    /* ------------------------------------------------------------------
       Inject API SEO tags + Helmet into <head>
       -------------------------------------------------------------------*/
    html = html.replace(
      "</head>",
      `${helmet.title.toString()}${helmet.meta.toString()}${helmet.link.toString()}</head>`
    );

    // html = html.replace(
    //   "</head>",
    //   `${seoTags}${helmet.title.toString()}${helmet.meta.toString()}${helmet.link.toString()}</head>`
    // );

    /* ------------------------------------------------------------------
       Inject initial data + seo for hydration
       -------------------------------------------------------------------*/
    html = html.replace(
      "</body>",
      `</body>`
    );

    // html = html.replace(
    //   "</body>",
    //   `<script>
    //      window.__INITIAL_DATA__ = ${JSON.stringify(initialData || {})};
    //      window.__INITIAL_SEO__ = ${JSON.stringify(initialSeo || {})};
    //    </script></body>`
    // );

    if (context.status === 404) {
      res.status(404);
    }

    return res.status(res.statusCode || 200).send(html);
  });
}

/* ------------------------------------------------------------------
   Seo Fetcher Function
   -------------------------------------------------------------------*/
async function fetchSeo(urlPath) {
  if (urlPath.includes("/assets/") || urlPath.includes(".js") || urlPath.includes(".css")) {
    return {};
  }
  try {
    const response = await fetch(`${BaseUrl}/api/seo-by-url${urlPath}`);
    // const data = await response.json();
    // return data.seo || {};
    return {};
  } catch (err) {
    console.error("Error fetching SEO data:", err);
    return {};
  }
}


/* ------------------------------------------------------------------
   Home page Data
   -------------------------------------------------------------------*/
// app.get("/", async (req, res) => {
//   try {

//     const response = await fetch(`${BaseUrl}/api/combine-single-resources`);
//     const resources = await response.json();
//     const initialData = resources || {}
//     const initialSeo = await fetchSeo(req.url);
//     await renderPage(res, req, initialData, initialSeo);
//   } catch (err) {
//     console.error("Error fetching blogs:", err);
//     const initialSeo = await fetchSeo(req.url);
//     await renderPage(res, req, [], initialSeo);
//   }
// });


/* ------------------------------------------------------------------
   Blogs list page Data
   -------------------------------------------------------------------*/
app.get("/blog", async (req, res) => {
  try {

    const response = await fetch(`${BaseUrl}/api/blog`)
    const blogData = await response.json();
    const initialData = blogData?.data;

    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, initialData, initialSeo);
  } catch (err) {
    console.error("Error fetching blog detail:", err);
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, [], initialSeo);
  }
});

/* ------------------------------------------------------------------
   Blogs Details page Data
   -------------------------------------------------------------------*/
app.get("/blog/:blog_slug", async (req, res) => {
  try {
    const response = await fetch(`${BaseUrl}/api/blog/${req.params.blog_slug}`)
    const blogData = await response.json();
    const initialData = blogData?.data;

    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, initialData, initialSeo);
  } catch (err) {
    console.error("Error fetching blog detail:", err);
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, {}, initialSeo);
  }
});


/* ------------------------------------------------------------------
   Fallback for all other routes
   -------------------------------------------------------------------*/
app.get("/*", async (req, res) => {
  const initialSeo = await fetchSeo(req.url);
  await renderPage(res, req, {}, initialSeo);
});


/* ------------------------------------------------------------------
   listening the app
   -------------------------------------------------------------------*/
app.listen(3000, () => {
  console.log("✅ SSR server running at http://localhost:3000");
});

