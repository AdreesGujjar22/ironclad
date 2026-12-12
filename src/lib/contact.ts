import { z } from "zod";
import { business, SITE_URL } from "@/lib/site";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  service: z.string().trim().max(60).optional().or(z.literal("")),
  message: z.string().trim().min(1, "Tell us a little about your project").max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** Short homepage quote form: no message box, phone and service required. */
export const quickQuoteSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  phone: z.string().trim().min(7, "Please enter your phone number").max(30),
  email: z.string().trim().email("Please enter a valid email").max(255),
  service: z.string().trim().min(1, "Please choose a service").max(60),
});

export type QuickQuoteInput = z.infer<typeof quickQuoteSchema>;

export async function sendInquiry(formName: string, data: ContactInput | QuickQuoteInput) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  if (!serviceId || !templateId || !publicKey) throw new Error("EmailJS is not configured");

  const fields = [
    { label: "Name", value: data.name },
    ...("company" in data && data.company ? [{ label: "Company", value: data.company }] : []),
    { label: "Email", value: data.email },
    ...(data.phone ? [{ label: "Phone", value: data.phone }] : []),
    { label: "Service", value: data.service || "Not sure yet" },
    ...("message" in data ? [{ label: "About your project", value: data.message }] : []),
  ];

  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: {
        website_name: business.name,
        website_domain: new URL(SITE_URL).hostname,
        website_logo: new URL("/ironclad-logo.png", SITE_URL).href,
        form_name: formName,
        fields,
        submitted_at: new Date().toISOString(),
        reply_to: data.email,
      },
    }),
  });
  if (!response.ok) throw new Error("EmailJS submission failed");
}
