import test from "node:test";
import assert from "node:assert/strict";
import { POST } from "../app/api/inquiries/route";
const valid = {
  name: "Test Person",
  email: "person@example.invalid",
  topic: "beratung",
  message: "Eine unverbindliche Frage.",
  consent: "yes",
};
function request(body: unknown, origin = "http://localhost:3000") {
  return new Request("http://localhost:3000/api/inquiries", {
    method: "POST",
    headers: { origin, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}
test("inquiry endpoint rejects foreign origins and invalid data", async () => {
  assert.equal(
    (await POST(request(valid, "https://foreign.invalid"))).status,
    403,
  );
  assert.equal((await POST(request({ ...valid, consent: "no" }))).status, 400);
});
test("unconfigured preview never reports successful delivery", async () => {
  delete process.env.CONTACT_EMAIL;
  const response = await POST(request(valid));
  assert.equal(response.status, 503);
  assert.match((await response.json()).message, /nicht gespeichert/);
});
