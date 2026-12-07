import { describe, expect, it } from "vitest";
import { inquirySchema } from "@/lib/inquiries.functions";

describe("inquiry form rules", () => {
  it("requires a name", () => {
    expect(inquirySchema.safeParse({ source: "contact", name: " ", email: "a@b.io" }).success).toBe(
      false,
    );
  });
  it("requires a valid email", () => {
    expect(
      inquirySchema.safeParse({ source: "contact", name: "Sam", email: "not-an-email" }).success,
    ).toBe(false);
  });
  it("accepts a complete inquiry", () => {
    const r = inquirySchema.safeParse({
      source: "home",
      name: "Sam",
      email: "sam@acme.io",
      scopes: ["UI/UX"],
    });
    expect(r.success).toBe(true);
  });
});
