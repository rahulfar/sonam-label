#!/usr/bin/env node
/**
 * Independent Development Server — Sonam Label Ads Landing Page ONLY
 *
 * Launches webpack-dev-server serving ONLY src/ads-landing/standalone-entry.js
 * on PORT (defaults to 3001) so the standalone Ads Landing Page can be previewed
 * and tested completely independently from the full website.
 */

process.env.BABEL_ENV = "development";
process.env.NODE_ENV = "development";

process.on("unhandledRejection", (err) => {
  throw err;
});

const path = require("path");
const webpack = require("webpack");
const WebpackDevServer = require("webpack-dev-server");

require("react-scripts/config/env");

const paths = require("react-scripts/config/paths");
const rootDir = path.resolve(__dirname, "..");

paths.appIndexJs = path.resolve(rootDir, "src/ads-landing/standalone-entry.js");
paths.appHtml = path.resolve(rootDir, "public/ads-landing.html");

const configFactory = require("react-scripts/config/webpack.config");
const createDevServerConfig = require("react-scripts/config/webpackDevServer.config");

const config = configFactory("development");
const port = parseInt(process.env.PORT, 10) || 3001;
const host = process.env.HOST || "0.0.0.0";

const devServerConfig = {
  ...createDevServerConfig(undefined, host),
  port,
  host,
  open: false,
  historyApiFallback: {
    disableDotRule: true,
    index: "/",
  },
};

const compiler = webpack(config);
const server = new WebpackDevServer(devServerConfig, compiler);

server.startCallback((err) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(
    `\nStandalone Sonam Label Ads Landing Page dev server running at http://localhost:${port}/ads-landing (and http://localhost:${port}/)`
  );
});
