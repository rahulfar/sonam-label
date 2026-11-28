#!/usr/bin/env node
/**
 * Independent Production Build Script — Sonam Label Ads Landing Page ONLY
 *
 * Compiles ONLY src/ads-landing/standalone-entry.js (reusing exact Header,
 * Footer, Thankyou, CSS, fonts, and required images) into ./build-ads/
 * without bundling or deploying any other pages of the main website.
 */

process.env.BABEL_ENV = "production";
process.env.NODE_ENV = "production";
if (typeof process.env.GENERATE_SOURCEMAP === "undefined") {
  process.env.GENERATE_SOURCEMAP = "false";
}

process.on("unhandledRejection", (err) => {
  throw err;
});

const fs = require("fs");
const path = require("path");
const webpack = require("webpack");

// Load CRA env vars (.env, .env.production, REACT_APP_*)
require("react-scripts/config/env");

const paths = require("react-scripts/config/paths");

const rootDir = path.resolve(__dirname, "..");
const adsEntry = path.resolve(rootDir, "src/ads-landing/standalone-entry.js");
const adsHtml = path.resolve(rootDir, "public/ads-landing.html");
const outDirName = process.env.ADS_OUT_DIR || "build-ads";
const adsBuildDir = path.resolve(rootDir, outDirName);
const skipHostingConfigs = process.env.ADS_SKIP_HOST_CONFIGS === "true";

// Point CRA paths exclusively to the standalone Ads Landing Page build
paths.appIndexJs = adsEntry;
paths.appHtml = adsHtml;
paths.appBuild = adsBuildDir;
if (process.env.PUBLIC_URL) {
  paths.publicUrlOrPath = process.env.PUBLIC_URL.endsWith("/")
    ? process.env.PUBLIC_URL
    : `${process.env.PUBLIC_URL}/`;
}

const configFactory = require("react-scripts/config/webpack.config");
const webpackConfig = configFactory("production");

// Exact list of public root files & public/image assets used by
// Header, MobileMenu, Footer, Thankyou, and AdsLanding.
const REQUIRED_ROOT_FILES = [
  "favicon.ico",
  "favicon.svg",
  "favicon.png",
  "favicon-16x16.png",
  "favicon-32x32.png",
  "favicon-48x48.png",
  "apple-touch-icon.png",
  "manifest.json",
];

const REQUIRED_IMAGES = [
  // Header, MobileMenu & Footer
  "logo.webp",
  "tabmenu-img1.webp",
  "tabmenu-img2.webp",
  "tabmenu-img3.webp",
  "tabmenu-img4.webp",
  "tabmenu-img5.webp",
  "tabmenu-img6.webp",
  // Thankyou page
  "thankyou.webp",
  // Hero & Final CTA
  "banner-1.webp",
  "collection-1.webp",
  // Enquiry section & brand divider
  "shape.webp",
  "phone.svg",
  "mail.svg",
  "location.svg",
  // Collections showcase
  "exclusive-slide-1.webp",
  "exclusive-slide-2.webp",
  "exclusive-slide-3.webp",
  "exclusive-slide-4.webp",
  "contemporary-img-1.webp",
  "wedding-slide-3.webp",
  // Trust & press recognition
  "featured-logo-1.webp",
  "featured-logo-2.webp",
  "featured-logo-3.webp",
  "featured-logo-4.webp",
  "featured-logo-5.webp",
  "featured-logo-6.webp",
  "tablogo-1.webp",
  "tablogo-2.webp",
  "tablogo-3.webp",
  "tablogo-4.webp",
  "sonam.webp",
];

function cleanDir(dir) {
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
  fs.mkdirSync(dir, { recursive: true });
}

function copyStandaloneAssets() {
  const publicDir = path.resolve(rootDir, "public");
  const targetImgDir = path.resolve(adsBuildDir, "image");
  fs.mkdirSync(targetImgDir, { recursive: true });

  let copiedCount = 0;

  for (const file of REQUIRED_ROOT_FILES) {
    const src = path.join(publicDir, file);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(adsBuildDir, file));
      copiedCount += 1;
    }
  }

  const missingImages = [];
  for (const img of REQUIRED_IMAGES) {
    const src = path.join(publicDir, "image", img);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(targetImgDir, img));
      copiedCount += 1;
    } else {
      missingImages.push(img);
    }
  }

  if (missingImages.length > 0) {
    throw new Error(
      `Missing required Ads Landing Page images: ${missingImages.join(", ")}`
    );
  }

  if (!skipHostingConfigs) {
    // Generate SPA routing & fallback configs for standalone hosts
    const vercelConfig = {
      rewrites: [
        {
          source: "/api/contact-saves",
          destination: "https://admin.sonamlabel.com/api/contact-saves",
        },
        { source: "/(.*)", destination: "/index.html" },
      ],
      headers: [
        {
          source: "/static/(.*)",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=31536000, immutable",
            },
          ],
        },
        {
          source: "/image/(.*)",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=2592000",
            },
          ],
        },
      ],
    };

    fs.writeFileSync(
      path.join(adsBuildDir, "vercel.json"),
      JSON.stringify(vercelConfig, null, 2) + "\n"
    );

    // Netlify / Cloudflare Pages API proxy + SPA fallback
    fs.writeFileSync(
      path.join(adsBuildDir, "_redirects"),
      "/api/contact-saves https://admin.sonamlabel.com/api/contact-saves 200!\n/* /index.html 200\n"
    );
  }

  // Clean robots.txt for standalone ads host
  fs.writeFileSync(
    path.join(adsBuildDir, "robots.txt"),
    "User-agent: *\nAllow: /\n"
  );

  return copiedCount;
}

console.log("Building standalone Sonam Label Ads Landing Page...");
console.log("  Entry: ", path.relative(rootDir, adsEntry));
console.log("  HTML:  ", path.relative(rootDir, adsHtml));
console.log("  Output:", path.relative(rootDir, adsBuildDir));

cleanDir(adsBuildDir);

const compiler = webpack(webpackConfig);
compiler.run((err, stats) => {
  if (err) {
    console.error("Webpack build failed:", err);
    process.exit(1);
  }

  const info = stats.toJson({ all: false, warnings: true, errors: true });

  if (stats.hasErrors()) {
    console.error("Build failed with errors:");
    for (const error of info.errors) {
      console.error(error.message || error);
    }
    process.exit(1);
  }

  if (stats.hasWarnings()) {
    console.warn("Compiled with warnings:");
    for (const warning of info.warnings) {
      console.warn(warning.message || warning);
    }
  }

  const assetCount = copyStandaloneAssets();

  compiler.close((closeErr) => {
    if (closeErr) {
      console.error("Error closing webpack compiler:", closeErr);
      process.exit(1);
    }

    console.log(
      `\nStandalone Ads Landing Page built successfully in ./${outDirName}/ (${assetCount} public assets copied).`
    );
    console.log(
      `Ready to upload ./${outDirName}/ independently to DigitalOcean, Vercel, Netlify, or any static host.`
    );
  });
});
