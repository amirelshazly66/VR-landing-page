import { readFileSync } from "node:fs";
import { join } from "node:path";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "@/app/page";
import { siteContent } from "@/content/siteContent";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
  EMAIL_URL,
  WHATSAPP_URL,
} from "@/lib/constants";

describe("Arabic landing page acceptance", () => {
  it("renders the Arabic headline and declares Arabic RTL document semantics", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: siteContent.hero.heading,
      }),
    ).toBeInTheDocument();

    const layoutSource = readFileSync(
      join(process.cwd(), "src", "app", "layout.tsx"),
      "utf8",
    );
    expect(layoutSource).toMatch(
      /<html\s+lang=["']ar["']\s+dir=["']rtl["']/,
    );
  });

  it("contains exactly the six requested main sections", () => {
    const { container } = render(<Home />);
    const sections = Array.from<HTMLElement>(
      container.querySelectorAll("main#main-content > section"),
    );

    expect(sections.map((section) => section.id)).toEqual([
      "top",
      "comparison",
      "exterior-experience",
      "interior-experience",
      "multiple-outputs",
      "contact",
    ]);
  });

  it("does not expose excluded sections, guarantees, placeholders, or difficult service terminology", () => {
    const { container } = render(<Home />);
    const visibleCopy = container.textContent ?? "";

    expect(container.querySelector("#sectors, [data-section='sectors']")).toBeNull();

    const forbiddenPhrases = [
      "CRM",
      "Workflow",
      "AI automation",
      "خدمات إدارة العملاء",
      "خدمات سير العمل",
      "خدمات الأتمتة",
      "خدمات التسويق",
      "القطاعات التي نخدمها",
      "مبيعات مضمونة",
      "ضمان المبيعات",
      "استثمار مضمون",
      "توفير مضمون",
      "Render",
      "Exterior",
      "Interior",
      "Use Case",
      "Hero",
      "CTA",
      "Walkthrough",
      "Virtual Tour",
      "First Person",
      "Product Visualization",
      "Pipeline",
      "Lorem ipsum",
      "نص تجريبي",
      "قريبًا",
    ];

    for (const phrase of forbiddenPhrases) {
      expect(visibleCopy.toLocaleLowerCase("en")).not.toContain(
        phrase.toLocaleLowerCase("en"),
      );
    }
  });

  it("keeps every header navigation anchor connected to a real section", () => {
    const { container } = render(<Home />);
    const primaryNavigation = screen.getByRole("navigation", {
      name: "التنقل الرئيسي",
    });

    for (const link of siteContent.header.links) {
      const anchor = within(primaryNavigation).getByRole("link", {
        name: link.label,
      });
      expect(anchor).toHaveAttribute("href", link.href);
      expect(container.querySelector(link.href)).toBeInTheDocument();
    }

    expect(
      within(primaryNavigation).getByRole("link", {
        name: siteContent.header.cta,
      }),
    ).toHaveAttribute("href", "#contact");
    expect(
      screen.getByRole("link", { name: siteContent.hero.primaryButton }),
    ).toHaveAttribute("href", "#exterior-experience");
  });

  it("uses the exact WhatsApp, email, and telephone destinations", () => {
    render(<Home />);

    const contactSection = document.querySelector("#contact");
    expect(contactSection).not.toBeNull();
    const contact = within(contactSection as HTMLElement);
    const whatsappLink = contact.getByRole("link", {
      name: new RegExp(siteContent.contact.primaryButton),
    });
    const whatsappUrl = new URL(whatsappLink.getAttribute("href") ?? "");
    expect(whatsappLink).toHaveAttribute("href", WHATSAPP_URL);
    expect(whatsappUrl.hostname).toBe("wa.me");
    expect(whatsappUrl.pathname).toBe("/201029240066");
    expect(whatsappUrl.searchParams.get("text")).toBe(
      "مرحبًا، أرغب في مناقشة تحويل أحد مشروعاتنا إلى تجربة ثلاثية الأبعاد تفاعلية.",
    );

    expect(
      screen.getByRole("link", {
        name: siteContent.contact.secondaryButton,
      }),
    ).toHaveAttribute("href", EMAIL_URL);
    expect(decodeURIComponent(EMAIL_URL)).toBe(
      `mailto:${CONTACT_EMAIL}?subject=مناقشة تجربة تفاعلية لمشروع معماري`,
    );

    expect(
      contact.getByRole("link", {
        name: CONTACT_EMAIL,
      }),
    ).toHaveAttribute("href", `mailto:${CONTACT_EMAIL}`);
    expect(
      contact.getByRole("link", {
        name: CONTACT_PHONE_DISPLAY,
      }),
    ).toHaveAttribute("href", `tel:${CONTACT_PHONE}`);
  });
});
