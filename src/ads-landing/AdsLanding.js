import React, { useRef, useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import "react-toastify/dist/ReactToastify.css";
import AdsEnquiryForm from "./AdsEnquiryForm";
import "./AdsLanding.css";

const ASSET_BASE = (process.env.PUBLIC_URL || "").replace(/\/$/, "");
const imgPath = (filename) => `${ASSET_BASE}/image/${filename}`;

const WHY_CHOOSE_SONAM = [
  {
    title: "Heritage Indian Craftsmanship",
    description:
      "We work closely with skilled artisans and tailors to honour Indian textile legacies — hand embroidery, fine silks, zari, and refined drapes.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2L14.8 8.5L22 9.3L16.5 14L18.2 21L12 17.3L5.8 21L7.5 14L2 9.3L9.2 8.5L12 2Z" />
      </svg>
    ),
  },
  {
    title: "Bespoke Made-to-Measure",
    description:
      "From personalised design sketches and curated fabric swatches to flawless tailoring, every bridal or festive outfit is crafted around your story.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
        <line x1="16" y1="8" x2="2" y2="22" />
        <line x1="17.5" y1="15" x2="9" y2="15" />
      </svg>
    ),
  },
  {
    title: "Personal Couturier Attention",
    description:
      "Our selectively available studio allows founder Sonam Brahme to pour undivided care, patience, and precision into every bride she works with.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    title: "In-Store & Video Appointments",
    description:
      "Experience private one-on-one consultations at our Pune studio or connect seamlessly via video appointment from anywhere.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
  },
  {
    title: "Transparent Bespoke Journey",
    description:
      "Track every stage through your dedicated project dashboard with work-in-progress photos, final visuals before dispatch, and doorstep delivery.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    title: "Curated Occasion Edits",
    description:
      "Complete celebration styling across Wedding Bridal Lehengas, Haldi, Mehandi, Sangeet, Contemporary, Festive wear, and bespoke gifting.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 3h12l4 6-10 13L2 9z" />
        <path d="M11 3l1 6 1-6" />
        <path d="M2 9h20" />
      </svg>
    ),
  },
];

const SHOWCASE_COLLECTIONS = [
  {
    edition: "Banno · Bridal Edit",
    title: "Wedding Bridal Couture",
    description:
      "Royal grace, redefined. Customised bridal lehengas crafted with intricate hand-embellished details, luxurious fabrics, and couture-level finishing.",
    image: imgPath("exclusive-slide-1.webp"),
  },
  {
    edition: "Kanak · Haldi Edit",
    title: "Haldi Collection",
    description:
      "Wrapped in Haldi radiance. Vibrant hues, graceful silhouettes, and delicate handcrafted accents designed for ease of movement and all-day comfort.",
    image: imgPath("exclusive-slide-2.webp"),
  },
  {
    edition: "Anjum · Mehandi Edit",
    title: "Mehandi Collection",
    description:
      "Celebrating patterns of love through lively colour palettes, fluid drapes, and signature artisanal embroidery tailored for joyful ceremonies.",
    image: imgPath("exclusive-slide-3.webp"),
  },
  {
    edition: "Ada · Sangeet Edit",
    title: "Sangeet Collection",
    description:
      "Style set to rhythm. Dynamic silhouettes, flowing drapes, and shimmering embellishments crafted to move gracefully through every celebration.",
    image: imgPath("exclusive-slide-4.webp"),
  },
  {
    edition: "Modern Heritage",
    title: "Contemporary & Festive Edit",
    description:
      "Where Indian heritage meets contemporary elegance — refined silhouettes, rich zari and threadwork, and celebratory hues for every gathering.",
    image: imgPath("contemporary-img-1.webp"),
  },
  {
    edition: "Riwaayat · Gifting",
    title: "Bespoke Bridal Gifting",
    description:
      "Hand-embellished keepsakes, personalised bridal treasures, and customised wedding packaging thoughtfully crafted to honour every relationship.",
    image: imgPath("wedding-slide-3.webp"),
  },
];

const PRESS_FEATURES = [
  {
    id: "forbes",
    name: "Forbes",
    logo: imgPath("tablogo-1.webp"),
    quote:
      "“Recognised by Forbes, Sonam Label represents the business of refined Indian couture. Built on disciplined craftsmanship and bespoke artistry, the brand seamlessly blends heritage bridal techniques with contemporary design, positioning Indian luxury as a globally relevant, high-value enterprise.”",
  },
  {
    id: "vogue",
    name: "Vogue",
    logo: imgPath("tablogo-2.webp"),
    quote:
      "“As featured in Vogue, Sonam Label reimagines Indian couture with quiet opulence and emotional storytelling. Every creation reflects meticulous handwork and personalised detail, transforming bridal traditions into modern heirlooms defined by elegance, individuality, and grace.”",
  },
  {
    id: "elle",
    name: "ELLE",
    logo: imgPath("tablogo-3.webp"),
    quote:
      "“Spotlighted by ELLE, Sonam Label celebrates modern Indian femininity through couture that feels both intimate and expressive. Rooted in artisanal excellence and personalised craftsmanship, the brand brings a fresh, confident sensibility to timeless bridal narratives.”",
  },
  {
    id: "bof",
    name: "Business of Fashion",
    logo: imgPath("tablogo-4.webp"),
    quote:
      "“Featured in Business of Fashion, Sonam Label exemplifies the evolution of Indian couture into a globally conscious luxury brand. With a focus on craftsmanship, customisation, and design integrity, the label bridges tradition and modernity through a strategically refined couture practice.”",
  },
];

const FEATURED_LOGOS = [
  { src: imgPath("featured-logo-1.webp"), alt: "Featured publication 1" },
  { src: imgPath("featured-logo-2.webp"), alt: "Featured publication 2" },
  { src: imgPath("featured-logo-3.webp"), alt: "Featured publication 3" },
  { src: imgPath("featured-logo-4.webp"), alt: "Featured publication 4" },
  { src: imgPath("featured-logo-5.webp"), alt: "Featured publication 5" },
  { src: imgPath("featured-logo-6.webp"), alt: "Featured publication 6" },
];

const BESPOKE_STEPS = [
  {
    step: "01",
    title: "Share Your Style",
    text: "Tell us about your ceremony, references, colours, fabrics, and preferred silhouettes.",
  },
  {
    step: "02",
    title: "Approve Custom Sketch",
    text: "Review and refine your personalised design sketch before production begins.",
  },
  {
    step: "03",
    title: "Swatches & Production",
    text: "Choose from curated fabric swatches and follow work-in-progress updates on your dashboard.",
  },
  {
    step: "04",
    title: "Hand-Packaged Delivery",
    text: "Inspect final visuals before dispatch and receive your couture creation at your doorstep.",
  },
];

export default function AdsLanding({ scrollToFormOnMount = false }) {
  const enquirySectionRef = useRef(null);
  const firstNameInputRef = useRef(null);
  const [activePress, setActivePress] = useState(PRESS_FEATURES[0].id);

  const canonicalUrl =
    process.env.REACT_APP_ADS_CANONICAL_URL ||
    (typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}`
      : "https://www.sonamlabel.com/ads-landing");

  const ogImageUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${imgPath("banner-1.webp")}`
      : "https://www.sonamlabel.com/ads-landing/image/banner-1.webp";

  const scrollToEnquiry = (e) => {
    if (e) e.preventDefault();
    if (enquirySectionRef.current) {
      enquirySectionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setTimeout(() => {
        if (firstNameInputRef.current) {
          firstNameInputRef.current.focus({ preventScroll: true });
        }
      }, 600);
    }
  };

  const scrollToShowcase = (e) => {
    if (e) e.preventDefault();
    const target = document.getElementById("collections-showcase");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    if (scrollToFormOnMount) {
      const timer = setTimeout(() => {
        scrollToEnquiry();
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [scrollToFormOnMount]);

  const currentPress =
    PRESS_FEATURES.find((item) => item.id === activePress) || PRESS_FEATURES[0];

  return (
    <div className="sl-ads-page">
      <Helmet>
        <title>
          Sonam Label | Bespoke Indian Bridal &amp; Festive Couture Enquiry
        </title>
        <meta
          name="description"
          content="Book a private in-store or virtual consultation with Sonam Label. Discover bespoke handcrafted bridal lehengas, Haldi, Mehandi, Sangeet, Contemporary, and Festive couture."
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Sonam Label | Bespoke Bridal & Festive Couture Consultation"
        />
        <meta
          property="og:description"
          content="Handcrafted bridal lehengas and occasion wear tailored around your story. Book an in-store Pune studio or video consultation with Sonam Label."
        />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:site_name" content="Sonam Label" />
        <meta property="og:image" content={ogImageUrl} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Sonam Label | Bespoke Bridal & Festive Couture"
        />
        <meta
          name="twitter:description"
          content="Request a bespoke couture consultation with Sonam Label for Wedding, Haldi, Mehandi, Sangeet, Contemporary, and Festive ensembles."
        />
        <meta name="twitter:image" content={ogImageUrl} />
      </Helmet>

      {/* Section 2: Compact Hero Banner */}
      <section className="sl-ads-hero" aria-label="Sonam Label Couture Banner">
        <img
          src={imgPath("banner-1.webp")}
          alt="Sonam Label bespoke Indian bridal and festive couture"
          className="sl-ads-hero-bg"
        />
        <div className="sl-ads-hero-overlay" />
        <div className="container sl-ads-hero-container">
          <div className="sl-ads-hero-content">
            <span className="sl-ads-hero-eyebrow">
              Bespoke Indian Bridal &amp; Festive Couture
            </span>
            <h1 className="heading sl-ads-hero-title">
              Timeless Bridal Couture, Handcrafted Around Your Story
            </h1>
            <p className="sl-ads-hero-subtitle">
              Made-to-measure Wedding lehengas, Haldi, Mehandi, Sangeet,
              Contemporary, and Festive ensembles. Connect with Sonam Label for
              a private in-store Pune or video consultation.
            </p>
            <div className="sl-ads-hero-actions">
              <a
                href="#enquiry-form"
                onClick={scrollToEnquiry}
                className="default-btn red-default sl-ads-btn"
              >
                Request a Quote
              </a>
              <a
                href="#collections-showcase"
                onClick={scrollToShowcase}
                className="default-btn sl-ads-btn sl-ads-btn-glass"
              >
                Explore Collections
              </a>
            </div>
            <div className="sl-ads-hero-meta" aria-label="Studio highlights">
              <span>Founded in 2022</span>
              <span className="sl-ads-dot" aria-hidden="true" />
              <span>Pune Atelier &amp; Video Appointments</span>
              <span className="sl-ads-dot" aria-hidden="true" />
              <span>Made-to-Measure Craftsmanship</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Enquiry Form (Primary Conversion Section) */}
      <section
        id="enquiry-form"
        ref={enquirySectionRef}
        className="sl-ads-enquiry-section"
        aria-label="Submit Couture Enquiry"
      >
        <div className="container">
          <div className="sl-ads-enquiry-shell">
            <div className="row g-0 align-items-stretch">
              <div className="col-lg-5">
                <div className="sl-ads-enquiry-info">
                  <div>
                    <span className="sl-ads-eyebrow">Private Atelier</span>
                    <h2 className="heading sl-ads-enquiry-heading">
                      Your Dream Ensemble Is Just a Conversation Away
                    </h2>
                    <img
                      src={imgPath("shape.webp")}
                      alt=""
                      aria-hidden="true"
                      className="divider-shape sl-ads-divider-left"
                      loading="lazy"
                    />
                    <p className="sl-ads-enquiry-copy">
                      From queries to couture — we&apos;re here to help you
                      shine. Connect with us to bring your bridal or festive
                      story to life.
                    </p>

                    <div className="sl-ads-mini-steps">
                      {BESPOKE_STEPS.map((item) => (
                        <div className="sl-ads-mini-step" key={item.step}>
                          <span className="sl-ads-step-num">{item.step}</span>
                          <div>
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="sl-ads-studio-contacts">
                    <div className="sl-ads-studio-row">
                      <img src={imgPath("phone.svg")} alt="Phone" loading="lazy" />
                      <div>
                        <span className="sl-ads-contact-label">
                          Call or WhatsApp
                        </span>
                        <a href="tel:+919552221979">+91 955 222 1979</a>
                      </div>
                    </div>

                    <div className="sl-ads-studio-row">
                      <img src={imgPath("mail.svg")} alt="Email" loading="lazy" />
                      <div>
                        <span className="sl-ads-contact-label">Email</span>
                        <a href="mailto:info@sonamlabel.com">
                          info@sonamlabel.com
                        </a>
                      </div>
                    </div>

                    <div className="sl-ads-studio-row">
                      <img
                        src={imgPath("location.svg")}
                        alt="Studio Location"
                        loading="lazy"
                      />
                      <div>
                        <span className="sl-ads-contact-label">
                          Pune Studio
                        </span>
                        <span>Lodha Belmondo, Tower 11, Pune, Maharashtra</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-7">
                <AdsEnquiryForm ref={firstNameInputRef} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Why Choose Sonam Label */}
      <section className="sl-ads-why-section" aria-label="Why Choose Sonam Label">
        <div className="container">
          <div className="sl-ads-section-head">
            <span className="sl-ads-eyebrow">The Sonam Label Promise</span>
            <h2 className="heading">Why Choose Sonam Label</h2>
            <img
              src={imgPath("shape.webp")}
              alt=""
              aria-hidden="true"
              className="divider-shape"
              loading="lazy"
            />
            <p className="sl-ads-section-desc">
              Where timeless Indian textile heritage meets contemporary
              sensibility — every ensemble is designed to feel personal,
              effortless, and deeply memorable.
            </p>
          </div>

          <div className="row g-4">
            {WHY_CHOOSE_SONAM.map((benefit, index) => (
              <div className="col-lg-4 col-md-6 col-12" key={index}>
                <div className="sl-ads-benefit-card">
                  <div className="sl-ads-benefit-icon">{benefit.icon}</div>
                  <h3 className="sl-ads-benefit-title">{benefit.title}</h3>
                  <p className="sl-ads-benefit-text">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Products / Services Showcase */}
      <section
        id="collections-showcase"
        className="sl-ads-showcase-section"
        aria-label="Signature Collections and Services"
      >
        <div className="container">
          <div className="sl-ads-section-head">
            <span className="sl-ads-eyebrow">Signature Edits</span>
            <h2 className="heading">Curated Couture Collections</h2>
            <img
              src={imgPath("shape.webp")}
              alt=""
              aria-hidden="true"
              className="divider-shape"
              loading="lazy"
            />
            <p className="sl-ads-section-desc">
              Thoughtfully crafted ensembles and wedding luxuries tailored for
              every ceremony — from vibrant Haldi mornings to the grand bridal
              walk.
            </p>
          </div>

          <div className="row g-4">
            {SHOWCASE_COLLECTIONS.map((item, index) => (
              <div className="col-lg-4 col-md-6 col-12" key={index}>
                <article className="sl-ads-product-card">
                  <div className="sl-ads-product-media">
                    <img
                      src={item.image}
                      alt={`${item.title} — Sonam Label`}
                      loading="lazy"
                    />
                    <span className="sl-ads-product-tag">{item.edition}</span>
                  </div>
                  <div className="sl-ads-product-body">
                    <h3 className="sl-ads-product-title">{item.title}</h3>
                    <p className="sl-ads-product-desc">{item.description}</p>
                    <button
                      type="button"
                      onClick={scrollToEnquiry}
                      className="default-btn red-default sl-ads-card-cta"
                    >
                      Enquire Now
                    </button>
                  </div>
                </article>
              </div>
            ))}
          </div>

          <div className="sl-ads-showcase-footer">
            <a
              href="#enquiry-form"
              onClick={scrollToEnquiry}
              className="default-btn red-default sl-ads-btn"
            >
              Get Personalized Styling Advice
            </a>
          </div>
        </div>
      </section>

      {/* Section 6: Trust-Building Section (Verified Press, Awards & Founder Story) */}
      <section
        className="sl-ads-trust-section"
        aria-label="Brand Heritage and Recognition"
      >
        <div className="container">
          {/* Verified Press Recognition Strip */}
          <div className="sl-ads-press-strip">
            <h2 className="heading sl-ads-press-heading">
              Sonam Label Proudly Featured In
            </h2>
            <div className="sl-ads-press-logos">
              {FEATURED_LOGOS.map((logo, idx) => (
                <div className="sl-ads-press-logo-item" key={idx}>
                  <img src={logo.src} alt={logo.alt} loading="lazy" />
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Editorial Highlights (Verified from WeddingTab.js) */}
          <div className="sl-ads-editorial-box">
            <p className="sl-ads-editorial-quote">{currentPress.quote}</p>
            <div
              className="sl-ads-editorial-tabs"
              role="tablist"
              aria-label="Press Mentions"
            >
              {PRESS_FEATURES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activePress === item.id}
                  className={`sl-ads-editorial-tab${
                    activePress === item.id ? " is-active" : ""
                  }`}
                  onClick={() => setActivePress(item.id)}
                >
                  <img src={item.logo} alt={item.name} loading="lazy" />
                </button>
              ))}
            </div>
          </div>

          {/* Founder Story & Verified Recognition */}
          <div className="row align-items-center g-4 g-lg-5 sl-ads-founder-row">
            <div className="col-lg-5 col-md-5">
              <div className="sl-ads-founder-media">
                <img
                  src={imgPath("sonam.webp")}
                  alt="Sonam Brahme, Founder & Couturier at Sonam Label"
                  className="img-responsive"
                  loading="lazy"
                />
                <div className="sl-ads-founder-badge">
                  <strong>Sonam Brahme</strong>
                  <span>Founder &amp; Couturier</span>
                </div>
              </div>
            </div>

            <div className="col-lg-7 col-md-7">
              <div className="sl-ads-founder-content">
                <span className="sl-ads-eyebrow">Our Story &amp; Recognition</span>
                <h2 className="heading sl-ads-founder-heading">
                  Rooted in Timeless Emotion
                </h2>
                <p className="gradient-color sl-ads-founder-quote">
                  &ldquo;Emotion is the first stitch — everything else
                  follows.&rdquo;
                </p>
                <p>
                  Founded in 2022, Sonam Label began with a quiet belief that a
                  bridal ensemble is not merely created — it is understood. We
                  collaborate closely with skilled Indian artisans to pair fine
                  silks, hand embroidery, and curated embellishments with
                  graceful modern silhouettes.
                </p>
                <p>
                  &ldquo;To every bride and every mother visiting, know this —
                  your journey, your hopes, and your quiet expectations guide my
                  hands. My work is simply an extension of your love and your
                  dreams.&rdquo;
                </p>

                <div className="sl-ads-recognition-grid">
                  <div className="sl-ads-recognition-item">
                    <h3>The Big Awards</h3>
                    <p>
                      Awarded Best Bridal &amp; Groom Wear — Designer of the
                      Year.
                    </p>
                  </div>
                  <div className="sl-ads-recognition-item">
                    <h3>Bigg Boss 17 Feature</h3>
                    <p>
                      Sonam Label couture featured on Bigg Boss 17 ft. Sana
                      Raees Khan.
                    </p>
                  </div>
                </div>

                <div className="sl-ads-founder-cta">
                  <a
                    href="#enquiry-form"
                    onClick={scrollToEnquiry}
                    className="default-btn red-default sl-ads-btn"
                  >
                    Book Your Consultation
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Final CTA Section */}
      <section className="sl-ads-final-cta" aria-label="Submit Your Enquiry">
        <img
          src={imgPath("collection-1.webp")}
          alt="Sonam Label couture bridal lehenga showcase"
          className="sl-ads-final-cta-bg"
          loading="lazy"
        />
        <div className="sl-ads-final-cta-overlay" />
        <div className="container sl-ads-final-cta-inner">
          <div className="sl-ads-final-cta-content">
            <span className="sl-ads-hero-eyebrow">
              In-Store &amp; Virtual Appointments
            </span>
            <h2 className="heading sl-ads-final-cta-heading">
              Let&apos;s Discuss Your Requirements
            </h2>
            <p className="sl-ads-final-cta-text">
              Connect with Sonam Label and share your requirements with our team
              to begin your bespoke bridal or festive couture journey.
            </p>
            <div className="sl-ads-final-cta-actions">
              <a
                href="#enquiry-form"
                onClick={scrollToEnquiry}
                className="default-btn red-default sl-ads-btn sl-ads-btn-lg"
              >
                Submit Your Enquiry
              </a>
              <a
                href="tel:+919552221979"
                className="default-btn sl-ads-btn sl-ads-btn-glass sl-ads-btn-lg"
              >
                Call +91 955 222 1979
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
