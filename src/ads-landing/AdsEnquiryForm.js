import React, { useState, useRef, forwardRef } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import ReCAPTCHA from "react-google-recaptcha";
import { BaseUrl } from "../helper/BaseUrl";

// Exact Indian States & Union Territories dropdown options from src/pages/Contact/Contact.js
export const INDIAN_STATES = [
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

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || BaseUrl;
const USE_API_PROXY = process.env.REACT_APP_USE_API_PROXY === "true";
const CONTACT_ENDPOINT = USE_API_PROXY
  ? "/api/contact-saves"
  : `${API_BASE_URL}/api/contact-saves`;
const RECAPTCHA_SITE_KEY =
  process.env.REACT_APP_RECAPTCHA_SITE_KEY ||
  "6Lf3ClosAAAAAHBljufC2cFazfRU5LAe-0BQMprO";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const getCurrentUrl = () =>
  typeof window !== "undefined" ? window.location.href : "";

const getSourceUrl = () => {
  if (typeof window === "undefined") return "";
  return sessionStorage.getItem("source_url") || window.location.href;
};

const AdsEnquiryForm = forwardRef(function AdsEnquiryForm(props, firstNameRef) {
  const navigate = useNavigate();
  const recaptchaRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState({ type: "", message: "" });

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

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }

    if (submitStatus.type === "error") {
      setSubmitStatus({ type: "", message: "" });
    }
  };

  const handleCaptcha = (value) => {
    setCaptchaToken(value);
    if (value && fieldErrors.captcha) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next.captcha;
        return next;
      });
    }
  };

  const handleCaptchaExpired = () => {
    setCaptchaToken(null);
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.fname.trim()) {
      errors.fname = "First Name is required.";
    } else if (!/^[a-zA-Z\s]+$/.test(formData.fname)) {
      errors.fname = "First Name should contain only letters.";
    }

    if (!formData.lname.trim()) {
      errors.lname = "Last Name is required.";
    } else if (!/^[a-zA-Z\s]+$/.test(formData.lname)) {
      errors.lname = "Last Name should contain only letters.";
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required.";
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }

    if (!formData.mobile.trim()) {
      errors.mobile = "Phone Number is required.";
    } else if (!/^[0-9]+$/.test(formData.mobile)) {
      errors.mobile = "Phone Number should contain only digits.";
    } else if (formData.mobile.length !== 10) {
      errors.mobile = "Phone Number should be exactly 10 digits long.";
    }

    if (!formData.state.trim()) {
      errors.state = "State is required.";
    }

    if (!captchaToken) {
      errors.captcha = "Please complete the CAPTCHA";
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus({ type: "", message: "" });

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      const firstErrorMessage = Object.values(errors)[0];
      setSubmitStatus({ type: "error", message: firstErrorMessage });
      toast.error(firstErrorMessage);
      return;
    }

    setFieldErrors({});

    const payload = {
      ...formData,
      fname: formData.fname.trim(),
      lname: formData.lname.trim(),
      email: formData.email.trim(),
      mobile: formData.mobile.trim(),
      state: formData.state.trim(),
      messages: formData.messages.trim(),
      source_url: getSourceUrl(),
      ip_address: getCurrentUrl(),
    };

    try {
      setLoading(true);
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      let result;
      try {
        result = await response.json();
      } catch (parseErr) {
        result = {
          success: false,
          message: "Unexpected response received from the server.",
        };
      }

      if (response.ok && result.success === true) {
        const successMsg =
          result.message ||
          "Thank you! Your enquiry has been received. Our couture team will reach out shortly.";
        setSubmitStatus({ type: "success", message: successMsg });
        toast.success(successMsg);

        setFormData({
          fname: "",
          lname: "",
          email: "",
          mobile: "",
          state: "",
          messages: "",
          source_url: getSourceUrl(),
          ip_address: getCurrentUrl(),
        });
        setCaptchaToken(null);
        if (recaptchaRef.current) {
          recaptchaRef.current.reset();
        }

        setTimeout(() => {
          navigate("/thankyou");
        }, 1200);
      } else {
        const errMsg =
          result?.message || "Unable to submit your enquiry. Please try again.";
        setSubmitStatus({ type: "error", message: errMsg });
        toast.error(errMsg);
      }
    } catch (error) {
      console.error("Error:", error);
      const networkErrMsg =
        "Something went wrong while submitting the form. Please try again or call us at +91 955 222 1979.";
      setSubmitStatus({ type: "error", message: networkErrMsg });
      toast.error("Something went wrong while submitting the form.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="sl-ads-form-card">
      <div className="sl-ads-form-header">
        <span className="sl-ads-eyebrow">Direct Couture Enquiry</span>
        <h2 className="sl-ads-form-title">Book Your Private Consultation</h2>
        <p className="sl-ads-form-subtitle">
          Share your requirements below and our Pune atelier team will connect
          with you for an in-store or video appointment.
        </p>
      </div>

      {submitStatus.type === "success" && (
        <div
          className="sl-ads-alert sl-ads-alert-success"
          role="status"
          aria-live="polite"
        >
          <strong>Enquiry Submitted</strong>
          <p>{submitStatus.message}</p>
        </div>
      )}

      {submitStatus.type === "error" && (
        <div
          className="sl-ads-alert sl-ads-alert-error"
          role="alert"
          aria-live="assertive"
        >
          <strong>Please check your details</strong>
          <p>{submitStatus.message}</p>
        </div>
      )}

      <form
        className="contact-form sl-ads-contact-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="row">
          <div className="col-lg-6 col-md-6">
            <div className="sl-ads-field-group">
              <label htmlFor="sl-ads-fname" className="sl-ads-label">
                First Name <span aria-hidden="true">*</span>
              </label>
              <input
                id="sl-ads-fname"
                ref={firstNameRef}
                value={formData.fname}
                onChange={handleChange}
                type="text"
                name="fname"
                placeholder="First Name*"
                className={`form-control${fieldErrors.fname ? " is-invalid" : ""}`}
                required
                autoComplete="given-name"
                aria-invalid={Boolean(fieldErrors.fname)}
                aria-describedby={
                  fieldErrors.fname ? "sl-ads-fname-error" : undefined
                }
              />
              {fieldErrors.fname && (
                <span id="sl-ads-fname-error" className="sl-ads-field-error">
                  {fieldErrors.fname}
                </span>
              )}
            </div>
          </div>

          <div className="col-lg-6 col-md-6">
            <div className="sl-ads-field-group">
              <label htmlFor="sl-ads-lname" className="sl-ads-label">
                Last Name <span aria-hidden="true">*</span>
              </label>
              <input
                id="sl-ads-lname"
                value={formData.lname}
                onChange={handleChange}
                type="text"
                name="lname"
                placeholder="Last Name*"
                className={`form-control${fieldErrors.lname ? " is-invalid" : ""}`}
                required
                autoComplete="family-name"
                aria-invalid={Boolean(fieldErrors.lname)}
                aria-describedby={
                  fieldErrors.lname ? "sl-ads-lname-error" : undefined
                }
              />
              {fieldErrors.lname && (
                <span id="sl-ads-lname-error" className="sl-ads-field-error">
                  {fieldErrors.lname}
                </span>
              )}
            </div>
          </div>

          <div className="col-lg-6 col-md-6">
            <div className="sl-ads-field-group">
              <label htmlFor="sl-ads-email" className="sl-ads-label">
                Email <span aria-hidden="true">*</span>
              </label>
              <input
                id="sl-ads-email"
                value={formData.email}
                onChange={handleChange}
                name="email"
                type="email"
                placeholder="Email*"
                className={`form-control${fieldErrors.email ? " is-invalid" : ""}`}
                required
                autoComplete="email"
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={
                  fieldErrors.email ? "sl-ads-email-error" : undefined
                }
              />
              {fieldErrors.email && (
                <span id="sl-ads-email-error" className="sl-ads-field-error">
                  {fieldErrors.email}
                </span>
              )}
            </div>
          </div>

          <div className="col-lg-6 col-md-6">
            <div className="sl-ads-field-group">
              <label htmlFor="sl-ads-mobile" className="sl-ads-label">
                Phone <span aria-hidden="true">*</span>
              </label>
              <input
                id="sl-ads-mobile"
                value={formData.mobile}
                onChange={handleChange}
                name="mobile"
                type="tel"
                maxLength={10}
                placeholder="Phone"
                className={`form-control${fieldErrors.mobile ? " is-invalid" : ""}`}
                inputMode="numeric"
                required
                autoComplete="tel"
                aria-invalid={Boolean(fieldErrors.mobile)}
                aria-describedby={
                  fieldErrors.mobile ? "sl-ads-mobile-error" : undefined
                }
              />
              {fieldErrors.mobile && (
                <span id="sl-ads-mobile-error" className="sl-ads-field-error">
                  {fieldErrors.mobile}
                </span>
              )}
            </div>
          </div>

          <div className="col-lg-12">
            <div className="sl-ads-field-group">
              <label htmlFor="sl-ads-state" className="sl-ads-label">
                Select State <span aria-hidden="true">*</span>
              </label>
              <select
                id="sl-ads-state"
                value={formData.state}
                onChange={handleChange}
                name="state"
                className={`form-control${fieldErrors.state ? " is-invalid" : ""}`}
                required
                aria-invalid={Boolean(fieldErrors.state)}
                aria-describedby={
                  fieldErrors.state ? "sl-ads-state-error" : undefined
                }
              >
                <option value="">Select State*</option>
                {INDIAN_STATES.map((state, index) => (
                  <option key={index} value={state}>
                    {state}
                  </option>
                ))}
              </select>
              {fieldErrors.state && (
                <span id="sl-ads-state-error" className="sl-ads-field-error">
                  {fieldErrors.state}
                </span>
              )}
            </div>
          </div>

          <div className="col-lg-12">
            <div className="sl-ads-field-group">
              <label htmlFor="sl-ads-messages" className="sl-ads-label">
                Message
              </label>
              <textarea
                id="sl-ads-messages"
                value={formData.messages}
                onChange={handleChange}
                name="messages"
                placeholder="Message"
                className="form-control"
              />
            </div>
          </div>

          <div className="col-lg-12 mb-3">
            <div className="sl-ads-recaptcha-wrap">
              <ReCAPTCHA
                ref={recaptchaRef}
                sitekey={RECAPTCHA_SITE_KEY}
                onChange={handleCaptcha}
                onExpired={handleCaptchaExpired}
              />
            </div>
            {fieldErrors.captcha && (
              <span className="sl-ads-field-error">{fieldErrors.captcha}</span>
            )}
          </div>

          <div className="col-lg-12">
            <button
              type="submit"
              className="default-btn red-default sl-ads-submit-btn"
              disabled={loading}
            >
              {loading ? "submitting..." : "submit Now"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
});

export default AdsEnquiryForm;
