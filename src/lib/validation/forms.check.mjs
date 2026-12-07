// Run: node --experimental-strip-types src/lib/validation/forms.check.mjs
import assert from "node:assert/strict";
import { contactSchema, partnershipSchema } from "./forms.ts";

const base = { website: "", startedAt: "1700000000000", consent: "on" };
assert.ok(contactSchema.safeParse({ ...base, name: "Ama", email: "A@B.com", message: "hello there" }).success);
assert.ok(!contactSchema.safeParse({ ...base, name: "Ama", email: "nope", message: "hello there" }).success);
assert.ok(!contactSchema.safeParse({ ...base, consent: undefined, name: "Ama", email: "a@b.com", message: "hello there" }).success);
assert.ok(!contactSchema.safeParse({ ...base, website: "http://spam", name: "Ama", email: "a@b.com", message: "hello there" }).success);
assert.ok(!partnershipSchema.safeParse({ ...base, organisation: "Org", contactName: "Kofi", email: "a@b.com", partnershipType: "bogus" }).success);
console.log("validation ok");
