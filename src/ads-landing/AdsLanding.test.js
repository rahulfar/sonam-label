import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import AdsLanding from "./AdsLanding";
import { INDIAN_STATES } from "./AdsEnquiryForm";

// Mock ReCAPTCHA so unit tests can simulate captcha completion cleanly
jest.mock("react-google-recaptcha", () => {
  const React = require("react");
  return React.forwardRef(function MockReCAPTCHA({ onChange }, ref) {
    React.useImperativeHandle(ref, () => ({
      reset: jest.fn(),
    }));
    return (
      <button
        type="button"
        data-testid="mock-recaptcha"
        onClick={() => onChange("mock-captcha-token")}
      >
        Complete CAPTCHA
      </button>
    );
  });
});

function renderAdsLanding() {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={["/ads-landing"]}>
        <AdsLanding />
      </MemoryRouter>
    </HelmetProvider>
  );
}

describe("Sonam Label Ads Landing Page & Enquiry Form", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
    sessionStorage.setItem(
      "source_url",
      "https://ads.sonamlabel.com/?utm_source=google&utm_medium=cpc"
    );
  });

  test("renders hero, enquiry form, why choose, collections, trust, and final CTA sections", () => {
    renderAdsLanding();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Timeless Bridal Couture/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Book Your Private Consultation/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Why Choose Sonam Label/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Curated Couture Collections/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Sonam Label Proudly Featured In/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Let's Discuss Your Requirements/i })
    ).toBeInTheDocument();
  });

  test("contains all exact Contact Us form fields and all 36 Indian state options", () => {
    renderAdsLanding();

    expect(screen.getByPlaceholderText("First Name*")).toHaveAttribute(
      "name",
      "fname"
    );
    expect(screen.getByPlaceholderText("Last Name*")).toHaveAttribute(
      "name",
      "lname"
    );
    expect(screen.getByPlaceholderText("Email*")).toHaveAttribute(
      "name",
      "email"
    );
    expect(screen.getByPlaceholderText("Phone")).toHaveAttribute(
      "name",
      "mobile"
    );
    expect(screen.getByPlaceholderText("Message")).toHaveAttribute(
      "name",
      "messages"
    );

    const stateSelect = screen.getByLabelText(/Select State/i);
    expect(stateSelect).toHaveAttribute("name", "state");
    expect(stateSelect.options.length).toBe(INDIAN_STATES.length + 1);
    expect(stateSelect.options[0].textContent).toBe("Select State*");
    expect(INDIAN_STATES.length).toBe(36);
  });

  test("validates required fields and displays error messages", () => {
    renderAdsLanding();

    fireEvent.click(screen.getByRole("button", { name: /submit Now/i }));

    expect(screen.getAllByText("First Name is required.").length).toBeGreaterThan(0);
    expect(screen.getByText("Last Name is required.")).toBeInTheDocument();
    expect(screen.getByText("Email is required.")).toBeInTheDocument();
    expect(screen.getByText("Phone Number is required.")).toBeInTheDocument();
    expect(screen.getByText("State is required.")).toBeInTheDocument();
    expect(screen.getByText("Please complete the CAPTCHA")).toBeInTheDocument();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("submits exact payload to /api/contact-saves and shows success message", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true, message: "Saved successfully" }),
    });

    renderAdsLanding();

    fireEvent.change(screen.getByPlaceholderText("First Name*"), {
      target: { value: "Ananya123" }, // numbers stripped automatically
    });
    fireEvent.change(screen.getByPlaceholderText("Last Name*"), {
      target: { value: "Sharma" },
    });
    fireEvent.change(screen.getByPlaceholderText("Email*"), {
      target: { value: "ananya@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Phone"), {
      target: { value: "9876543210" },
    });
    fireEvent.change(screen.getByLabelText(/Select State/i), {
      target: { value: "Maharashtra" },
    });
    fireEvent.change(screen.getByPlaceholderText("Message"), {
      target: { value: "Looking for a custom bridal lehenga for December." },
    });
    fireEvent.click(screen.getByTestId("mock-recaptcha"));

    fireEvent.click(screen.getByRole("button", { name: /submit Now/i }));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(1);
    });

    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toBe("https://admin.sonamlabel.com/api/contact-saves");
    expect(options.method).toBe("POST");

    const parsedBody = JSON.parse(options.body);
    expect(parsedBody).toMatchObject({
      fname: "Ananya",
      lname: "Sharma",
      email: "ananya@example.com",
      mobile: "9876543210",
      state: "Maharashtra",
      messages: "Looking for a custom bridal lehenga for December.",
      source_url:
        "https://ads.sonamlabel.com/?utm_source=google&utm_medium=cpc",
    });
    expect(typeof parsedBody.ip_address).toBe("string");

    await waitFor(() => {
      expect(screen.getByText(/Enquiry Submitted/i)).toBeInTheDocument();
    });
  });

  test("handles backend API error response gracefully", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        success: false,
        message: "Server validation error",
      }),
    });

    renderAdsLanding();

    fireEvent.change(screen.getByPlaceholderText("First Name*"), {
      target: { value: "Priya" },
    });
    fireEvent.change(screen.getByPlaceholderText("Last Name*"), {
      target: { value: "Patel" },
    });
    fireEvent.change(screen.getByPlaceholderText("Email*"), {
      target: { value: "priya@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Phone"), {
      target: { value: "9123456789" },
    });
    fireEvent.change(screen.getByLabelText(/Select State/i), {
      target: { value: "Gujarat" },
    });
    fireEvent.click(screen.getByTestId("mock-recaptcha"));

    fireEvent.click(screen.getByRole("button", { name: /submit Now/i }));

    await waitFor(() => {
      expect(screen.getByText("Server validation error")).toBeInTheDocument();
    });
  });
});
