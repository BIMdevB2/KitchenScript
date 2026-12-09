import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import AboutSection from "../../../src/components/discovery/AboutSection.jsx";
import ContactSection from "../../../src/components/discovery/ContactSection.jsx";
import { createContactMailto } from "../../../src/hooks/discovery/useContactForm.js";

describe("home page sections", () => {
  it("introduces KitchenScript and its three cooking principles", () => {
    render(<AboutSection />);

    expect(screen.getByRole("heading", { name: /Less scrolling/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Real food, real life." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Keep it seasonal." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Make it yours." })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "A colorful homemade meal ready to share" })).toBeInTheDocument();
  });

  it("provides a validated contact form and direct email link", () => {
    render(<ContactSection />);

    expect(screen.getByLabelText("Your name")).toBeRequired();
    expect(screen.getByLabelText("Email address")).toHaveAttribute("type", "email");
    expect(screen.getByLabelText("Your message")).toBeRequired();
    expect(screen.getByRole("link", { name: "hello@kitchenscript.app" })).toHaveAttribute(
      "href",
      "mailto:hello@kitchenscript.app",
    );
    expect(screen.getByRole("button", { name: /Open email app/ })).toBeInTheDocument();
  });

  it("creates an email draft with the visitor's contact details", () => {
    const mailto = new URL(
      createContactMailto({
        name: "Alex Morgan",
        email: "alex@example.com",
        topic: "Share a recipe",
        message: "My family's soup recipe.",
      }),
    );

    expect(mailto.protocol).toBe("mailto:");
    expect(mailto.pathname).toBe("hello@kitchenscript.app");
    expect(mailto.searchParams.get("subject")).toBe("KitchenScript contact: Share a recipe");
    expect(mailto.searchParams.get("body")).toContain("Email: alex@example.com");
    expect(mailto.searchParams.get("body")).toContain("My family's soup recipe.");
  });
});
