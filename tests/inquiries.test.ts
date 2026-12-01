import test from "node:test";
import assert from "node:assert/strict";
import { inquirySchema } from "../lib/inquiry-schema";
const valid = {
  name: "Test Person",
  email: "person@example.invalid",
  topic: "beratung",
  message: "Eine unverbindliche Frage.",
  consent: "yes",
  website: "",
};
test("inquiries require valid contact details, explicit consent and a clean honeypot", () => {
  assert.equal(inquirySchema.safeParse(valid).success, true);
  for (const patch of [
    { email: "invalid" },
    { consent: "no" },
    { website: "https://spam.invalid" },
    { message: "" },
    { message: "x".repeat(2001) },
    { topic: "unknown" },
  ])
    assert.equal(
      inquirySchema.safeParse({ ...valid, ...patch }).success,
      false,
    );
});
