import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { toast } from "react-toastify";
import ReCAPTCHA from "react-google-recaptcha";
import { BaseUrl } from "../../helper/BaseUrl";
import "./AdsLandingPage.css";

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi (NCT)",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

const WHY_CHOOSE_ITEMS = [
  {
    title: "Artisanal Craftsmanship",
    description:
      "Hand-embellished zari, delicate threadwork, and fine Indian silks crafted by master artisans who honour heritage techniques.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2L14.8 8.5L22 9.3L16.5 14L18.2 21L12 17.3L5.8 21L7.5 14L2 9.3L9.2 8.5L12 2Z" />
      </svg>
    ),
  },
  {
    title: "Bespoke Made-to-Measure",
    description:
      "From custom design sketches and curated fabric swatches to flawless tailoring, every ensemble is shaped exclusively around you.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
        <line x1="16" y1="8" x2="2" y2="22" />
        <line x1="17.5" y1="15" x2="9" y2="15" />
      </svg>
    ),
  },
  {
    title: "Curated Occasion Variety",
    description:
      "Signature edits across Wedding Bridal Lehengas, Haldi, Mehandi, Sangeet, Contemporary, and Festive celebrations.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 3h12l4 6-10 13L2 9z" />
        <path d="M11 3l1 6 1-6" />
        <path d="M2 9h20" />
      </svg>
    ),
  },
  {
    title: "Personal Couturier Attention",
    description:
      "Selectively available studio approach allowing Sonam Brahme and her design team to pour undivided care into every bride.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    title: "In-Store & Video Consultations",
    description:
      "Experience one-on-one styling at our Pune studio or connect virtually via video appointment from anywhere in the world.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
  },
  {
    title: "Transparent Couture Journey",
    description:
      "Follow every stage with work-in-progress updates, final approval visuals, and hand-packaged doorstep delivery.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
];

const FEATURED_COLLECTIONS = [
  {
    tag: "Banno · Bridal Edit",
    title: "Wedding Couture",
    description:
      "Royal grace, redefined. Bespoke bridal lehengas crafted with intricate hand embroidery and timeless silhouettes.",
    image: "/image/wedding-slide-1.webp",
    link: "/wedding-dress-designers",
  },
  {
    tag: "Kanak · Ceremony Edit",
    title: "Haldi Collection",
    description:
      "Wrapped in Haldi radiance. Vibrant hues, delicate handcrafted accents, and effortless all-day comfort.",
    image: "/image/haldi-img-1.webp",
    link: "/haldi-dresses",
  },
  {
    tag: "Anjum · Artisan Edit",
    title: "Mehandi Collection",
    description:
      "Celebrating patterns of love through lively palettes, fluid drapes, and signature artisanal detailing.",
    image: "/image/mehandi-img-1.webp",
    link: "/mehandi-dresses",
  },
  {
    tag: "Ada · Evening Edit",
    title: "Sangeet Collection",
    description:
      "Style set to rhythm. Dynamic silhouettes and shimmering embellishments designed for joyful movement.",
    image: "/image/sangeet-img-1.webp",
    link: "/sangeet-suit",
  },
  {
    tag: "Modern Luxury",
    title: "Contemporary Edit",
    description:
      "Where Indian heritage meets modern elegance with refined structures, subtle textures, and versatile poise.",
    image: "/image/contemporary-img-1.webp",
    link: "/contemporary",
  },
  {
    tag: "Celebration Wear",
    title: "Festive Couture",
    description:
      "Ornate embellishments, rich fabrics, and celebratory silhouettes rooted in authentic Indian tradition.",
    image: "/image/festive-img-1.webp",
    link: "/festive-wear",
  },
];

export default function AdsLandingPage() {
  const navigate = useNavigate();
  const inquirySectionRef = useRef(null);
  const firstNameInputRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState(null);

  const getCurrentUrl = () =>
    typeof window !== "undefined" ? window.location.href : "";
  const getSourceUrl = () =>
    typeof window !== "undefined"
      ? sessionStorage.getItem("source_url") || window.location.href
      : "";

  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    email: "",
    mobile: "",
    state: "",
    messages: "",
    source_url: getSourceUrl(),
    ip_address: getCurrentUrl(),
  });

  const scrollToInquiry = (e) => {
    if (e) e.preventDefault();
    if (inquirySectionRef.current) {
      inquirySectionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setTimeout(() => {
        if (firstNameInputRef.current) {
          firstNameInputRef.current.focus({ preventScroll: true });
        }
      }, 650);
    }
  };

  const scrollToCollections = (e) => {
    if (e) e.preventDefault();
    const el = document.getElementById("featured-collections");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedValue = value;

    if (name === "fname" || name === "lname") {
      updatedValue = value.replace(/[^a-zA-Z\s]/g, "");
    }

    if (name === "mobile") {
      updatedValue = value.replace(/[^0-9]/g, "");
    }

    setFormData((prev) => ({
      ...prev,
      source_url: getSourceUrl(),
      ip_address: getCurrentUrl(),
      [name]: updatedValue,
    }));
  };

  const handleCaptcha = (value) => {
    setCaptchaToken(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fname.trim()) {
      toast.error("First Name is required.");
      return;
    }

    if (!/^[a-zA-Z\s]+$/.test(formData.fname)) {
      toast.error("First Name should contain only letters.");
      return;
    }

    if (!formData.lname.trim()) {
      toast.error("Last Name is required.");
      return;
    }

    if (!/^[a-zA-Z\s]+$/.test(formData.lname)) {
      toast.error("Last Name should contain only letters.");
      return;
    }

    if (!formData.mobile.trim()) {
      toast.error("Phone Number is required.");
      return;
    }

    if (!/^[0-9]+$/.test(formData.mobile)) {
      toast.error("Phone Number should contain only digits.");
      return;
    }

    if (formData.mobile.length !== 10) {
      toast.error("Phone Number should be exactly 10 digits long.");
      return;
    }

    if (!formData.state.trim()) {
      toast.error("State is required.");
      return;
    }

    if (!captchaToken) {
      toast.error("Please complete the CAPTCHA");
      return;
    }

    const payload = {
      ...formData,
      source_url: getSourceUrl(),
      ip_address: getCurrentUrl(),
    };

    try {
      setLoading(true);
      const response = await fetch(`${BaseUrl}/api/contact-saves`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.success === true) {
        navigate("/thankyou");
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Something went wrong while submitting the form.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ads-landing-page">
      <Helmet>
        <title>Sonam Label | Bespoke Bridal &amp; Festive Couture Inquiry</title>
        <meta
          name="description"
          content="Book a private in-store or virtual consultation with Sonam Label. Explore handcrafted bridal lehengas, Haldi, Mehandi, Sangeet, Contemporary, and Festive couture."
        />
      </Helmet>

      {/* Section 2: Compact Hero Banner */}
      <section className="ads-hero" aria-label="Sonam Label Couture Banner">
        <img
          src="/image/luxury-banner.webp"
          alt="Sonam Label bespoke bridal and festive couture"
          className="ads-hero-bg"
        />
        <div className="ads-hero-overlay" />
        <div className="container ads-hero-container">
          <div className="ads-hero-content">
            <span className="ads-hero-eyebrow">
              Bespoke Indian Bridal &amp; Couture
            </span>
            <h1 className="heading ads-hero-title">
              Luxury Couture, Tailored Around Your Story
            </h1>
            <p className="ads-hero-subtitle">
              Handcrafted bridal lehengas and occasion wear for Wedding, Haldi,
              Mehandi, Sangeet, and Festive celebrations. Book an in-store or
              video consultation with Sonam Label.
            </p>
            <div className="ads-hero-actions">
              <a
                href="#inquiry-form"
                onClick={scrollToInquiry}
                className="default-btn red-default ads-cta-btn"
              >
                Send an Inquiry
              </a>
              <a
                href="#featured-collections"
                onClick={scrollToCollections}
                className="default-btn ads-cta-btn ads-cta-outline"
              >
                Explore Collections
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Inquiry / Contact Form */}
      <section
        id="inquiry-form"
        ref={inquirySectionRef}
        className="ads-inquiry-section"
      >
        <div className="container">
          <div className="ads-inquiry-wrapper">
            <div className="row g-0 align-items-stretch">
              {/* Left Info Panel */}
              <div className="col-lg-5">
                <div className="ads-inquiry-sidebar">
                  <div>
                    <span className="ads-section-eyebrow">
                      Private Consultation
                    </span>
                    <h2 className="heading ads-inquiry-title">
                      Your Dream Ensemble Is Just a Conversation Away
                    </h2>
                    <img
                      src="/image/shape.webp"
                      alt="Sonam Label ornamental divider"
                      className="divider-shape ads-divider-left"
                      loading="lazy"
                    />
                    <p className="ads-inquiry-lead">
                      From queries to couture — we&apos;re here to help you
                      shine. Share your occasion and preferences, and our team
                      will connect with you to bring your story to life.
                    </p>

                    <ul className="ads-inquiry-highlights">
                      <li>Personalized design sketches &amp; fabric swatches</li>
                      <li>In-store Pune studio &amp; global video appointments</li>
                      <li>Made-to-measure bridal &amp; festive silhouettes</li>
                    </ul>
                  </div>

                  <div className="ads-contact-channels">
                    <div className="ads-channel-item">
                      <img src="/image/phone.svg" alt="Phone" loading="lazy" />
                      <div>
                        <span className="ads-channel-label">Call or WhatsApp</span>
                        <a href="tel:+919552221979">+91 955 222 1979</a>
                      </div>
                    </div>

                    <div className="ads-channel-item">
                      <img src="/image/mail.svg" alt="Email" loading="lazy" />
                      <div>
                        <span className="ads-channel-label">Email Us</span>
                        <a href="mailto:info@sonamlabel.com">
                          info@sonamlabel.com
                        </a>
                      </div>
                    </div>

                    <div className="ads-channel-item">
                      <img
                        src="/image/location.svg"
                        alt="Studio Location"
                        loading="lazy"
                      />
                      <div>
                        <span className="ads-channel-label">Studio</span>
                        <span>Lodha Belmondo, Tower 11, Pune, Maharashtra</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Inquiry Form Card (Exact Contact Us fields & backend integration) */}
              <div className="col-lg-7">
                <div className="ads-form-panel">
                  <div className="ads-form-header">
                    <h2 className="ads-form-heading">Book Your Appointment</h2>
                    <p className="ads-form-subtext">
                      Fill in your details below and our couture stylists will
                      reach out shortly.
                    </p>
                  </div>

                  <form
                    className="contact-form ads-contact-form"
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <div className="row">
                      <div className="col-lg-6 col-md-6">
                        <label htmlFor="ads-fname" className="ads-field-label">
                          First Name<span>*</span>
                        </label>
                        <input
                          id="ads-fname"
                          ref={firstNameInputRef}
                          value={formData.fname}
                          onChange={handleChange}
                          type="text"
                          name="fname"
                          placeholder="First Name*"
                          className="form-control"
                          autoComplete="given-name"
                        />
                      </div>

                      <div className="col-lg-6 col-md-6">
                        <label htmlFor="ads-lname" className="ads-field-label">
                          Last Name<span>*</span>
                        </label>
                        <input
                          id="ads-lname"
                          value={formData.lname}
                          onChange={handleChange}
                          type="text"
                          name="lname"
                          placeholder="Last Name*"
                          className="form-control"
                          autoComplete="family-name"
                        />
                      </div>

                      <div className="col-lg-6 col-md-6">
                        <label htmlFor="ads-email" className="ads-field-label">
                          Email<span>*</span>
                        </label>
                        <input
                          id="ads-email"
                          value={formData.email}
                          onChange={handleChange}
                          name="email"
                          type="email"
                          placeholder="Email*"
                          className="form-control"
                          autoComplete="email"
                        />
                      </div>

                      <div className="col-lg-6 col-md-6">
                        <label htmlFor="ads-mobile" className="ads-field-label">
                          Phone<span>*</span>
                        </label>
                        <input
                          id="ads-mobile"
                          value={formData.mobile}
                          onChange={handleChange}
                          name="mobile"
                          type="tel"
                          maxLength={10}
                          placeholder="Phone"
                          className="form-control"
                          inputMode="numeric"
                          autoComplete="tel"
                        />
                      </div>

                      <div className="col-lg-12">
                        <label htmlFor="ads-state" className="ads-field-label">
                          State<span>*</span>
                        </label>
                        <select
                          id="ads-state"
                          value={formData.state}
                          onChange={handleChange}
                          name="state"
                          className="form-control"
                        >
                          <option value="">Select State*</option>
                          {INDIAN_STATES.map((state, index) => (
                            <option key={index} value={state}>
                              {state}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="col-lg-12">
                        <label
                          htmlFor="ads-messages"
                          className="ads-field-label"
                        >
                          Message
                        </label>
                        <textarea
                          id="ads-messages"
                          value={formData.messages}
                          onChange={handleChange}
                          name="messages"
                          placeholder="Message"
                          className="form-control"
                        />
                      </div>

                      <div className="col-lg-12 mb-3">
                        <div className="ads-recaptcha-wrap">
                          <ReCAPTCHA
                            sitekey="6Lf3ClosAAAAAHBljufC2cFazfRU5LAe-0BQMprO"
                            onChange={handleCaptcha}
                          />
                        </div>
                      </div>

                      <div className="col-lg-12">
                        <button
                          type="submit"
                          className="default-btn red-default ads-submit-btn"
                          disabled={loading}
                        >
                          {loading ? "submitting..." : "submit Now"}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Why Choose Sonam Label */}
      <section className="ads-why-section">
        <div className="container">
          <div className="ads-section-header">
            <span className="ads-section-eyebrow">The Sonam Promise</span>
            <h2 className="heading">Why Choose Sonam Label</h2>
            <img
              src="/image/shape.webp"
              alt="Ornamental divider"
              className="divider-shape"
              loading="lazy"
            />
            <p className="ads-section-subtitle">
              Where timeless Indian craftsmanship meets contemporary elegance —
              every detail is created to make your celebration truly
              unforgettable.
            </p>
          </div>

          <div className="row g-4">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <div className="col-lg-4 col-md-6 col-12" key={idx}>
                <div className="ads-why-card">
                  <div className="ads-why-icon">{item.icon}</div>
                  <h3 className="ads-why-card-title">{item.title}</h3>
                  <p className="ads-why-card-text">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Featured Products / Collections */}
      <section id="featured-collections" className="ads-collections-section">
        <div className="container">
          <div className="ads-section-header">
            <span className="ads-section-eyebrow">Signature Edits</span>
            <h2 className="heading">Featured Collections</h2>
            <img
              src="/image/shape.webp"
              alt="Ornamental divider"
              className="divider-shape"
              loading="lazy"
            />
            <p className="ads-section-subtitle">
              Explore our signature bridal and occasion wear edits, thoughtfully
              crafted for every milestone from Haldi to the grand wedding day.
            </p>
          </div>

          <div className="row g-4">
            {FEATURED_COLLECTIONS.map((collection, idx) => (
              <div className="col-lg-4 col-md-6 col-12" key={idx}>
                <article className="ads-collection-card">
                  <Link
                    to={collection.link}
                    className="ads-collection-media"
                    aria-label={`Explore ${collection.title}`}
                  >
                    <img
                      src={collection.image}
                      alt={`${collection.title} by Sonam Label`}
                      loading="lazy"
                    />
                    <span className="ads-collection-badge">
                      {collection.tag}
                    </span>
                  </Link>
                  <div className="ads-collection-body">
                    <h3 className="ads-collection-title">{collection.title}</h3>
                    <p className="ads-collection-desc">
                      {collection.description}
                    </p>
                    <div className="ads-collection-actions">
                      <Link
                        to={collection.link}
                        className="default-btn red-default ads-card-btn"
                      >
                        Explore Collection
                      </Link>
                      <button
                        type="button"
                        onClick={scrollToInquiry}
                        className="ads-card-link-btn"
                      >
                        Inquire Now
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Additional Brand Information */}
      <section className="ads-brand-section">
        <div className="container">
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-lg-5 col-md-5">
              <div className="ads-brand-media">
                <img
                  src="/image/sonam.webp"
                  alt="Sonam Brahme, Founder and Couturier at Sonam Label"
                  className="img-responsive ads-brand-img"
                  loading="lazy"
                />
                <div className="ads-brand-caption">
                  <span>Sonam Brahme</span>
                  <small>Founder &amp; Couturier</small>
                </div>
              </div>
            </div>

            <div className="col-lg-7 col-md-7">
              <div className="ads-brand-content">
                <span className="ads-section-eyebrow">About Sonam Label</span>
                <h2 className="heading ads-brand-heading">
                  Elegance Shaped From Your Story
                </h2>
                <p className="gradient-color ads-brand-quote">
                  &ldquo;Emotion is the first stitch — everything else
                  follows.&rdquo;
                </p>
                <p>
                  At Sonam Label, every design begins with intention, shaped by
                  the stories families share and the meaning they hope their
                  ensembles will carry. Working closely with master artisans and
                  heritage craftspeople, we blend rich Indian textile legacies —
                  hand embroidery, fine silks, and curated embellishments — with
                  refined contemporary silhouettes.
                </p>
                <p>
                  Whether it is your bridal lehenga, a vibrant Haldi or Mehandi
                  ensemble, or a festive celebration look, our studio offers an
                  intimate, transparent bespoke experience from first sketch to
                  hand-packaged delivery.
                </p>

                <div className="ads-brand-stats">
                  <div className="ads-stat-item">
                    <strong>6+</strong>
                    <span>Signature Couture Edits</span>
                  </div>
                  <div className="ads-stat-item">
                    <strong>100%</strong>
                    <span>Bespoke Handcrafted</span>
                  </div>
                  <div className="ads-stat-item">
                    <strong>In-Store &amp; Video</strong>
                    <span>Personal Consultations</span>
                  </div>
                </div>

                <div className="ads-brand-actions">
                  <a
                    href="#inquiry-form"
                    onClick={scrollToInquiry}
                    className="default-btn red-default ads-cta-btn"
                  >
                    Book a Consultation
                  </a>
                  <Link to="/about-us" className="ads-text-link">
                    Discover Our Story →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Call-to-Action Section */}
      <section className="ads-cta-section" aria-label="Send an Inquiry">
        <img
          src="/image/grace-banner.webp"
          alt="Sonam Label couture showcase"
          className="ads-cta-bg"
          loading="lazy"
        />
        <div className="ads-cta-overlay" />
        <div className="container ads-cta-container">
          <div className="ads-cta-content">
            <span className="ads-hero-eyebrow">Bespoke Couture Styling</span>
            <h2 className="heading ads-cta-heading">
              Looking for Something Special?
            </h2>
            <p className="ads-cta-text">
              Connect with Sonam Label and let us help you find the right
              collection for your requirements.
            </p>
            <a
              href="#inquiry-form"
              onClick={scrollToInquiry}
              className="default-btn red-default ads-cta-btn ads-cta-btn-lg"
            >
              Send an Inquiry
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
