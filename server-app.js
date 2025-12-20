const express = require("express");
const fs = require("fs");
const path = require("path");
const React = require("react");
const { renderToString } = require("react-dom/server");
const { StaticRouter } = require("react-router-dom/server");
const { HelmetProvider } = require("react-helmet-async");
// const cors = require('cors');
const BaseUrl = "http://139.59.12.251:8005/";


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
app.get("/", async (req, res) => {
  try {

    const response = await fetch(`${BaseUrl}api/combine-single-resources`);
    const resources = await response.json();
    const initialData = resources || {}
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, initialData, initialSeo);
  } catch (err) {
    console.error("Error fetching blogs:", err);
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, [], initialSeo);
  }
});

/* ------------------------------------------------------------------
   risk-gen-i page Data
   -------------------------------------------------------------------*/
app.get("/risk-gen-i", async (req, res) => {
  try {

    const response = await fetch(`${BaseUrl}api/combine-single-resources`);
    const resources = await response.json();
    const initialData = resources || {}
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, initialData, initialSeo);
  } catch (err) {
    console.error("Error fetching blogs:", err);
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, [], initialSeo);
  }
});

/* ------------------------------------------------------------------
   Revenue Cycle Process Automation page Data
   -------------------------------------------------------------------*/
app.get("/revenue-cycle-process-automation", async (req, res) => {
  try {

    const response = await fetch(`${BaseUrl}api/combine-single-resources`);
    const resources = await response.json();
    const initialData = resources || {}
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, initialData, initialSeo);
  } catch (err) {
    console.error("Error fetching blogs:", err);
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, [], initialSeo);
  }
});

/* ------------------------------------------------------------------
   Orthopadic page Data
   -------------------------------------------------------------------*/
app.get("/orthopedic-billing-solutions", async (req, res) => {
  try {

    const response = await fetch(`${BaseUrl}api/combine-single-resources`);
    const resources = await response.json();
    const initialData = resources || {}
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, initialData, initialSeo);
  } catch (err) {
    console.error("Error fetching blogs:", err);
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, [], initialSeo);
  }
});

/* ------------------------------------------------------------------
   Meet The Team page Data
   -------------------------------------------------------------------*/
app.get("/our-team", async (req, res) => {
  try {
    const response = await fetch(`${BaseUrl}api/teams`);
    const teamData = await response.json();
    const initialData = teamData.teams || [];

    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, initialData, initialSeo);
  } catch (err) {
    console.error("Error fetching blogs:", err);
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, [], initialSeo);
  }
});

/* ------------------------------------------------------------------
   Leadership page Data
   -------------------------------------------------------------------*/
app.get("/leadership", async (req, res) => {
  try {
    const response = await fetch(`${BaseUrl}api/leaderships`);
    const leadershipData = await response.json();
    const initialData = leadershipData.leaderships || [];

    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, initialData, initialSeo);
  } catch (err) {
    console.error("Error fetching blogs:", err);
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, [], initialSeo);
  }
});

/* ------------------------------------------------------------------
   Leadership Details page Data
   -------------------------------------------------------------------*/
app.get("/leadership/:leadership_slug", async (req, res) => {
  try {

    const [leadResponse, resourceResponse] = await Promise.all([
      fetch(`${BaseUrl}api/leadership/view/${req.params.leadership_slug}`),
      fetch(`${BaseUrl}api/combine-single-resources`)
    ]);

    const leadData = await leadResponse.json();
    const resources = await resourceResponse.json();
    
    const initialData = {
      leadership: leadData?.leadership,
      resources
    }

    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, initialData, initialSeo);
  } catch (err) {
    console.error("Error fetching blog detail:", err);
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, {}, initialSeo);
  }
});

/* ------------------------------------------------------------------
   Infographics list page Data
   -------------------------------------------------------------------*/
app.get("/infographics", async (req, res) => {
  try {

    const [infoResponse, resourceResponse] = await Promise.all([
      fetch(`${BaseUrl}api/infographics`),
      fetch(`${BaseUrl}api/combine-single-resources`)
    ]);

    const infoData = await infoResponse.json();
    const resources = await resourceResponse.json();

    const initialData = {
      blogs: infoData?.infographics,
      resources
    }

    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, initialData, initialSeo);
  } catch (err) {
    console.error("Error fetching blogs:", err);
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, {}, initialSeo);
  }
});


/* ------------------------------------------------------------------
   Video list page Data
   -------------------------------------------------------------------*/
app.get("/videos", async (req, res) => {
  try {

    const [vidResponse, resourceResponse] = await Promise.all([
      fetch(`${BaseUrl}api/videos`),
      fetch(`${BaseUrl}api/combine-single-resources`)
    ]);

    const vidData = await vidResponse.json();
    const resources = await resourceResponse.json();

    const initialData = {
      videos: vidData?.videos,
      resources
    }

    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, initialData, initialSeo);
  } catch (err) {
    console.error("Error fetching blogs:", err);
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, {}, initialSeo);
  }
});

/* ------------------------------------------------------------------
   Newsletter list page Data
   -------------------------------------------------------------------*/
 app.get("/newsletter", async (req, res) => {
  try {
    const response = await fetch(`${BaseUrl}api/newsletters`);
    const Data = await response.json();
    const initialData = Data.newsletters || [];

    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, initialData, initialSeo);
  } catch (err) {
    console.error("Error fetching blogs:", err);
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, [], initialSeo);
  }
});


/* ------------------------------------------------------------------
   Newsletter Details page Data
   -------------------------------------------------------------------*/
app.get("/newsletter/:newsletter_slug", async (req, res) => {
  try {

    const [newsResponse, resourceResponse] = await Promise.all([
      fetch(`${BaseUrl}api/newsletter/view/${req.params.newsletter_slug}`),
      fetch(`${BaseUrl}api/combine-single-resources`)
    ]);

    const newsData = await newsResponse.json();
    const resources = await resourceResponse.json();
    
    const initialData = {
      newsletter: newsData?.newsletter,
      resources
    }

    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, initialData, initialSeo);
  } catch (err) {
    console.error("Error fetching blog detail:", err);
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, {}, initialSeo);
  }
});

/* ------------------------------------------------------------------
   Press-Release list page Data
   -------------------------------------------------------------------*/
app.get("/press-release", async (req, res) => {
  try {

    const [Response, resourceResponse] = await Promise.all([
      fetch(`${BaseUrl}api/press-releases`),
      fetch(`${BaseUrl}api/combine-single-resources`)
    ]);

    const Data = await Response.json();
    const resources = await resourceResponse.json();

    const initialData = {
      pressreleases: Data?.pressreleases,
      resources
    }

    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, initialData, initialSeo);
  } catch (err) {
    console.error("Error fetching blogs:", err);
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, {}, initialSeo);
  }
});

/* ------------------------------------------------------------------
   Press-Release Details page Data
   -------------------------------------------------------------------*/
app.get("/press-release/:pressrelease_slug", async (req, res) => {
  try {

    const [Response, resourceResponse] = await Promise.all([
      fetch(`${BaseUrl}api/press-release/view/${req.params.pressrelease_slug}`),
      fetch(`${BaseUrl}api/combine-single-resources`)
    ]);

    const Data = await Response.json();
    const resources = await resourceResponse.json();
    
    const initialData = {
      pressrelease: Data?.pressrelease,
      resources
    }

    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, initialData, initialSeo);
  } catch (err) {
    console.error("Error fetching blog detail:", err);
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, {}, initialSeo);
  }
});

/* ------------------------------------------------------------------
   Blogs list page Data
   -------------------------------------------------------------------*/
app.get("/blog", async (req, res) => {
  try {

    const [blogResponse, resourceResponse] = await Promise.all([
      fetch(`${BaseUrl}api/blogs`),
      fetch(`${BaseUrl}api/combine-single-resources`)
    ]);

    const blogData = await blogResponse.json();
    const resources = await resourceResponse.json();

    const initialData = {
      blogs: blogData?.blogs,
      resources
    }

    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, initialData, initialSeo);
  } catch (err) {
    console.error("Error fetching blogs:", err);
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, {}, initialSeo);
  }
});

/* ------------------------------------------------------------------
   Blogs Details page Data
   -------------------------------------------------------------------*/
app.get("/blog/:blog_slug", async (req, res) => {
  try {

    const [blogResponse, resourceResponse] = await Promise.all([
      fetch(`${BaseUrl}api/blog/view/${req.params.blog_slug}`),
      fetch(`${BaseUrl}api/combine-single-resources`)
    ]);

    const blogData = await blogResponse.json();
    const resources = await resourceResponse.json();
    
    const initialData = {
      blog: blogData?.blog,
      resources
    }

    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, initialData, initialSeo);
  } catch (err) {
    console.error("Error fetching blog detail:", err);
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, {}, initialSeo);
  }
});

/* ------------------------------------------------------------------
   All resources page Data
   -------------------------------------------------------------------*/
app.get("/resources", async (req, res) => {
  try {

    const response = await fetch(`${BaseUrl}api/combine-multi-resources`)
    const resourceData = await response.json();
    const initialData = resourceData || {};

    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, initialData, initialSeo);
  } catch (err) {
    console.error("Error fetching blog detail:", err);
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, [], initialSeo);
  }
});

/* ------------------------------------------------------------------
   Case Study page Data
   -------------------------------------------------------------------*/
app.get("/case-study", async (req, res) => {
  try {

    const response = await fetch(`${BaseUrl}api/casestudys`)
    const caseData = await response.json();
    const initialData = caseData.casestudys || [];

    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, initialData, initialSeo);
  } catch (err) {
    console.error("Error fetching blog detail:", err);
    const initialSeo = await fetchSeo(req.url);
    await renderPage(res, req, [], initialSeo);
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
app.listen(8012, () => {
  console.log("✅ SSR server running at http://localhost:8012");
});

