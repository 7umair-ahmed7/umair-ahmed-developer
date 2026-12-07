import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const inquirySchema = z.object({
  source: z.enum(["home", "contact"]),
  name: z.string().trim().min(1, "Name is required").max(200),
  company: z.string().trim().max(200).optional(),
  email: z.string().trim().email("Enter a valid email").max(320),
  scopes: z.array(z.string().trim().min(1).max(100)).max(10).default([]),
  budget: z.string().trim().max(50).optional(),
  timeline: z.string().trim().max(50).optional(),
  details: z.string().trim().max(5000).optional(),
});

/** Public: stores one project inquiry in your Supabase project (insert-only for visitors). */
export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => inquirySchema.parse(input))
  .handler(async ({ data }) => {
    const url = process.env["VITE_SUPABASE_URL"];
    const key = process.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) throw new Error("Supabase is not configured. Check the .env file.");
    const { createClient } = await import("@supabase/supabase-js");
    const supabase = createClient(url, key, { auth: { persistSession: false } });
    const { error } = await supabase.from("project_inquiries").insert({
      source: data.source,
      name: data.name,
      company: data.company || null,
      email: data.email,
      scopes: data.scopes,
      budget: data.budget || null,
      timeline: data.timeline || null,
      details: data.details || null,
    });
    if (error) {
      console.error("submitInquiry insert failed", error);
      throw new Error("Could not save your inquiry. Please try again.");
    }
    return { ok: true };
  });
