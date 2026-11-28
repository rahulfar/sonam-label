import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";
import "../App.css";
import "../custom.css";
import "../responsive.css";

import Header from "../component/Header";
import Footer from "../component/Footer";
import ScrollToTop from "../hooks/ScrollToTop";
import Thankyou from "../pages/thankyou/Thankyou";
import AdsLanding from "./AdsLanding";

const MAIN_SITE_URL = (
  process.env.REACT_APP_MAIN_SITE_URL || "https://www.sonamlabel.com"
).replace(/\/$/, "");

function StandaloneLayout({ children, footerHide }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer footerHide={footerHide} />
    </>
  );
}

/**
 * When deployed independently (e.g. ads.sonamlabel.com), clicking any main-site
 * navigation link in the reused Header or Footer smoothly forwards the visitor
 * to the corresponding page on the main Sonam Label website instead of 404ing.
 */
function ExternalMainSiteRedirect() {
  const location = useLocation();

  useEffect(() => {
    const destination = `${MAIN_SITE_URL}${location.pathname}${location.search}${location.hash}`;
    window.location.replace(destination);
  }, [location.pathname, location.search, location.hash]);

  return (
    <StandaloneLayout>
      <div
        className="container text-center"
        style={{ padding: "80px 15px", minHeight: "40vh" }}
      >
        <p style={{ marginBottom: "16px" }}>
          Redirecting you to Sonam Label...
        </p>
        <a
          href={`${MAIN_SITE_URL}${location.pathname}`}
          className="default-btn red-default"
        >
          Continue to Sonam Label
        </a>
      </div>
    </StandaloneLayout>
  );
}

export default function AdsStandaloneApp() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      const existingSource = sessionStorage.getItem("source_url");
      if (!existingSource) {
        sessionStorage.setItem("source_url", window.location.href);
      }
    }
  }, []);

  return (
    <div className="App">
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
            <StandaloneLayout>
              <AdsLanding />
            </StandaloneLayout>
          }
        />
        <Route
          path="/ads-landing"
          element={
            <StandaloneLayout>
              <AdsLanding />
            </StandaloneLayout>
          }
        />
        <Route
          path="/ads-landing/thankyou"
          element={
            <StandaloneLayout footerHide="footer-hider">
              <Thankyou />
            </StandaloneLayout>
          }
        />
        <Route
          path="/ads-landing/*"
          element={
            <StandaloneLayout>
              <AdsLanding />
            </StandaloneLayout>
          }
        />
        <Route
          path="/contact"
          element={
            <StandaloneLayout>
              <AdsLanding scrollToFormOnMount />
            </StandaloneLayout>
          }
        />
        <Route
          path="/thankyou"
          element={
            <StandaloneLayout footerHide="footer-hider">
              <Thankyou />
            </StandaloneLayout>
          }
        />
        <Route path="*" element={<ExternalMainSiteRedirect />} />
      </Routes>
      <ToastContainer position="top-right" autoClose={4500} />
    </div>
  );
}
