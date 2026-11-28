import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ToastContainer } from "react-toastify";
import NavRouter from "../../router/NavRouter";

jest.mock("react-google-recaptcha", () => {
  const React = require("react");
  return function MockReCAPTCHA({ onChange }) {
    return (
      <button
        type="button"
        data-testid="mock-recaptcha"
        onClick={() => onChange("mock-captcha-token")}
      >
        Verify CAPTCHA
      </button>
    );
  };
});

jest.mock("react-slick", () => {
  const React = require("react");
  return function MockSlider({ children }) {
    return <div data-testid="mock-slider">{children}</div>;
  };
});

function renderAtRoute(route) {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[route]}>
        <NavRouter />
        <ToastContainer />
      </MemoryRouter>
    </HelmetProvider>
  );
}

describe("AdsLandingPage (/ads-landing-page)", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
    window.scrollTo = jest.fn();
    Element.prototype.scrollIntoView = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test("renders existing header, all landing page sections, and existing footer", () => {
    renderAtRoute("/ads-landing-page");

    // Section 1: Existing Header
    expect(
      screen.getByText(/Book An in-Store or Video Appointment for Personalized Services!/i)
    ).toBeInTheDocument();

    // Section 2: Compact Hero Banner
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Luxury Couture, Tailored Around Your Story/i,
      })
    ).toBeInTheDocument();

    // Section 3: Inquiry Form
    expect(
      screen.getByRole("heading", { name: /Book Your Appointment/i })
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText("First Name*")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Last Name*")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email*")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Phone")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Message")).toBeInTheDocument();
    const stateSelect = screen.getByLabelText(/State/i);
    expect(stateSelect.querySelectorAll("option")).toHaveLength(37); // placeholder + 36 Indian states/UTs

    // Section 4: Why Choose Sonam Label
    expect(
      screen.getByRole("heading", { name: /Why Choose Sonam Label/i })
    ).toBeInTheDocument();

    // Section 5: Featured Collections
    expect(
      screen.getByRole("heading", { name: /Featured Collections/i })
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /^Explore Collection$/i })).toHaveLength(6);

    // Section 6: Additional Brand Information
    expect(
      screen.getByRole("heading", { name: /Elegance Shaped From Your Story/i })
    ).toBeInTheDocument();

    // Section 7: Pre-footer CTA
    expect(
      screen.getByRole("heading", { name: /Looking for Something Special\?/i })
    ).toBeInTheDocument();

    // CTA button smoothly scrolls to inquiry form
    const sendInquiryLinks = screen.getAllByRole("link", { name: /^Send an Inquiry$/i });
    expect(sendInquiryLinks).toHaveLength(2);
    fireEvent.click(sendInquiryLinks[1]);
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "start",
    });

    // Section 8: Existing Footer
    expect(screen.getByText(/Stay in the loop!/i)).toBeInTheDocument();
    expect(screen.getByText(/All rights reserved by/i)).toBeInTheDocument();
  });

  test("enforces Contact Us input sanitization, validation rules, and submits exact payload to /api/contact-saves", async () => {
    global.fetch.mockResolvedValueOnce({
      json: async () => ({ success: true }),
    });

    renderAtRoute("/ads-landing-page");

    const submitBtn = screen.getByRole("button", { name: /submit now/i });

    // 1. Empty submit triggers First Name validation
    fireEvent.click(submitBtn);
    expect(await screen.findByText("First Name is required.")).toBeInTheDocument();

    // 2. Input sanitization: digits stripped from fname/lname, letters stripped from mobile
    const fnameInput = screen.getByPlaceholderText("First Name*");
    const lnameInput = screen.getByPlaceholderText("Last Name*");
    const emailInput = screen.getByPlaceholderText("Email*");
    const mobileInput = screen.getByPlaceholderText("Phone");
    const stateSelect = screen.getByLabelText(/State/i);
    const messageInput = screen.getByPlaceholderText("Message");

    fireEvent.change(fnameInput, { target: { value: "Ananya123" } });
    expect(fnameInput.value).toBe("Ananya");

    fireEvent.change(lnameInput, { target: { value: "Sharma99" } });
    expect(lnameInput.value).toBe("Sharma");

    fireEvent.change(emailInput, { target: { value: "ananya@example.com" } });
    fireEvent.change(mobileInput, { target: { value: "98abc765" } });
    expect(mobileInput.value).toBe("98765");

    // Short phone number validation
    fireEvent.click(submitBtn);
    expect(
      await screen.findByText("Phone Number should be exactly 10 digits long.")
    ).toBeInTheDocument();

    // Fix phone, leave state empty -> State validation
    fireEvent.change(mobileInput, { target: { value: "9876543210" } });
    fireEvent.click(submitBtn);
    expect(await screen.findByText("State is required.")).toBeInTheDocument();

    // Select state, skip CAPTCHA -> CAPTCHA validation
    fireEvent.change(stateSelect, { target: { value: "Maharashtra" } });
    fireEvent.change(messageInput, {
      target: { value: "Interested in Banno Bridal Lehenga consultation." },
    });
    fireEvent.click(submitBtn);
    expect(await screen.findByText("Please complete the CAPTCHA")).toBeInTheDocument();

    // Complete CAPTCHA and submit -> verify API call payload and navigation to /thankyou
    fireEvent.click(screen.getByTestId("mock-recaptcha"));
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(1);
    });
    await waitFor(() => {
      expect(screen.queryByRole("button", { name: /submit now/i })).not.toBeInTheDocument();
    });

    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toBe("https://admin.sonamlabel.com/api/contact-saves");
    expect(options.method).toBe("POST");
    expect(options.headers).toEqual({ "Content-Type": "application/json" });

    const sentBody = JSON.parse(options.body);
    expect(sentBody).toMatchObject({
      fname: "Ananya",
      lname: "Sharma",
      email: "ananya@example.com",
      mobile: "9876543210",
      state: "Maharashtra",
      messages: "Interested in Banno Bridal Lehenga consultation.",
    });
    expect(typeof sentBody.source_url).toBe("string");
    expect(typeof sentBody.ip_address).toBe("string");
  });

  test("existing Contact Us route remains intact", () => {
    renderAtRoute("/contact");
    expect(screen.getByRole("heading", { level: 1, name: /Contact Us/i })).toBeInTheDocument();
  });
});
