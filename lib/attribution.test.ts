import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  attributionLeadFields,
  attributionParamKeys,
  captureAttribution,
  emptyAttribution,
  parseAttributionSearch,
  readAttributionLeadFields,
  readStoredAttribution,
} from "./attribution.ts";

function memoryStorage(initial: Record<string, string> = {}) {
  const data = { ...initial };
  return {
    getItem(key: string) {
      return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null;
    },
    setItem(key: string, value: string) {
      data[key] = value;
    },
  };
}

describe("parseAttributionSearch", () => {
  it("reads UTM parameters and click IDs from the landing query string", () => {
    const parsed = parseAttributionSearch(
      "?utm_source=google&utm_medium=cpc&utm_campaign=spring&utm_term=bond+clean&utm_content=ad1&gclid=g-1&gbraid=gb-1&wbraid=wb-1&fbclid=fb-1&msclkid=ms-1",
    );

    assert.deepEqual(parsed, {
      utm_source: "google",
      utm_medium: "cpc",
      utm_campaign: "spring",
      utm_term: "bond clean",
      utm_content: "ad1",
      gclid: "g-1",
      gbraid: "gb-1",
      wbraid: "wb-1",
      fbclid: "fb-1",
      msclkid: "ms-1",
    });
  });

  it("returns empty strings when the query string has none of the tracked keys", () => {
    assert.deepEqual(parseAttributionSearch("?service=housekeeping"), emptyAttribution());
  });
});

describe("captureAttribution", () => {
  it("stores first-landing params and returns them after later pages drop the query string", () => {
    const storage = memoryStorage();
    const first = captureAttribution({
      search: "?utm_source=google&gclid=abc123&fbclid=fb999",
      storage,
    });

    assert.equal(first.utm_source, "google");
    assert.equal(first.gclid, "abc123");
    assert.equal(first.fbclid, "fb999");

    const later = captureAttribution({ search: "", storage });
    assert.equal(later.utm_source, "google");
    assert.equal(later.gclid, "abc123");
    assert.equal(later.fbclid, "fb999");
    assert.deepEqual(readStoredAttribution(storage), first);
  });

  it("keeps the first landing values when a later URL has different campaign params", () => {
    const storage = memoryStorage();
    captureAttribution({ search: "?utm_source=google&utm_campaign=first&gclid=one", storage });
    const later = captureAttribution({
      search: "?utm_source=facebook&utm_campaign=second&fbclid=two",
      storage,
    });

    assert.equal(later.utm_source, "google");
    assert.equal(later.utm_campaign, "first");
    assert.equal(later.gclid, "one");
    assert.equal(later.fbclid, "");
  });

  it("captures params from a later page when the first landing had none", () => {
    const storage = memoryStorage();
    captureAttribution({ search: "", storage });
    const later = captureAttribution({ search: "?msclkid=bing-1&utm_medium=cpc", storage });

    assert.equal(later.msclkid, "bing-1");
    assert.equal(later.utm_medium, "cpc");
  });

  it("maps stored keys onto the lead API payload field names", () => {
    const fields = attributionLeadFields({
      ...emptyAttribution(),
      utm_source: "google",
      utm_medium: "cpc",
      gclid: "abc",
      fbclid: "fb",
    });
    assert.equal(fields.utmSource, "google");
    assert.equal(fields.utmMedium, "cpc");
    assert.equal(fields.gclid, "abc");
    assert.equal(fields.fbclid, "fb");
    assert.deepEqual(readAttributionLeadFields(fields), fields);
  });

  it("exposes every tracked key", () => {
    assert.deepEqual([...attributionParamKeys], [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
      "gclid",
      "gbraid",
      "wbraid",
      "fbclid",
      "msclkid",
    ]);
  });
});
