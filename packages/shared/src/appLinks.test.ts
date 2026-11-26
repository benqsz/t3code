import { describe, expect, it } from "vite-plus/test";

import { appLinkUrl, textAppLinkUrl } from "./appLinks.ts";

describe("textAppLinkUrl", () => {
  it("accepts links to other apps", () => {
    expect(textAppLinkUrl("slack://channel?team=T1&id=C1")).toBe("slack://channel?team=T1&id=C1");
    expect(textAppLinkUrl("zoommtg://zoom.us/join?confno=1")).toBe(
      "zoommtg://zoom.us/join?confno=1",
    );
  });

  it("rejects Windows drives, mail and phone links, and browser schemes", () => {
    for (const url of [
      "C:/Users/me/file.ts",
      "d:alert(1)",
      "mailto:a@example.com",
      "tel:+15550100",
      "https://example.com",
      "javascript:alert(1)",
    ]) {
      expect(textAppLinkUrl(url), url).toBeNull();
    }
  });
});

describe("appLinkUrl", () => {
  it("accepts schemes another app opens", () => {
    expect(appLinkUrl("obsidian://open?vault=vault&file=Note")).toBe(
      "obsidian://open?vault=vault&file=Note",
    );
    expect(appLinkUrl("t3-thread://v2/env/thread")).toBe("t3-thread://v2/env/thread");
    expect(appLinkUrl("mailto:a@example.com")).toBe("mailto:a@example.com");
  });

  it("rejects schemes the browser loads itself, and non-URLs", () => {
    for (const url of [
      "https://example.com",
      "http://example.com",
      "javascript:alert(1)",
      "JavaScript:alert(1)",
      "data:text/html,x",
      "file:///etc/passwd",
      "blob:https://example.com/id",
      "about:blank",
      "view-source:https://example.com",
      "chrome://settings",
      "filesystem:https://example.com/temporary/a",
      "not a url",
    ]) {
      expect(appLinkUrl(url), url).toBeNull();
    }
  });
});
