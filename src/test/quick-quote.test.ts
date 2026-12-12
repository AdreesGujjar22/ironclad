import { afterEach, describe, expect, it, vi } from "vitest";
import { quickQuoteSchema, sendInquiry } from "@/lib/contact";

const ok = { name: "Sam", phone: "604 555 0123", email: "sam@example.com", service: "Commercial Epoxy Flooring" };

describe("home page quick quote form", () => {
  it("accepts name, phone, email and service", () => {
    expect(quickQuoteSchema.safeParse(ok).success).toBe(true);
  });
  it("requires a phone number", () => {
    expect(quickQuoteSchema.safeParse({ ...ok, phone: "" }).success).toBe(false);
  });
  it("requires a service type", () => {
    expect(quickQuoteSchema.safeParse({ ...ok, service: "" }).success).toBe(false);
  });
  it("rejects an invalid email", () => {
    expect(quickQuoteSchema.safeParse({ ...ok, email: "nope" }).success).toBe(false);
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("sends the form fields to the configured EmailJS template", async () => {
    vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "service_test");
    vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", "template_test");
    vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", "public_test");
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);

    await sendInquiry("Free Quote", ok);

    const payload = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(payload.service_id).toBe("service_test");
    expect(payload.template_id).toBe("template_test");
    expect(payload.template_params.form_name).toBe("Free Quote");
    expect(payload.template_params.reply_to).toBe(ok.email);
    expect(payload.template_params.fields).toEqual([
      { label: "Name", value: ok.name },
      { label: "Email", value: ok.email },
      { label: "Phone", value: ok.phone },
      { label: "Service", value: ok.service },
    ]);
  });

  it("includes contact form project details", async () => {
    vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "service_test");
    vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", "template_test");
    vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", "public_test");
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    await sendInquiry("Contact", { ...ok, company: "Example Co", message: "A new floor" });
    const fields = JSON.parse(fetchMock.mock.calls[0][1].body).template_params.fields;
    expect(fields).toContainEqual({ label: "Company", value: "Example Co" });
    expect(fields).toContainEqual({ label: "About your project", value: "A new floor" });
  });

  it("rejects missing configuration", async () => {
    vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "");
    await expect(sendInquiry("Free Quote", ok)).rejects.toThrow("EmailJS is not configured");
  });

  it("reports failures from EmailJS", async () => {
    vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "service_test");
    vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", "template_test");
    vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", "public_test");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    await expect(sendInquiry("Free Quote", ok)).rejects.toThrow("EmailJS submission failed");
  });
});
