// @vitest-environment node
import { describe, expect, it } from "vitest";

import nextConfig from "./next.config.mjs";

const EXPECTED = [
  ["/about-us", "/about"],
  ["/contact-us", "/contact"],
  ["/careers/finance-manager", "/careers"],
  ["/our-services/wholesale", "/companies"],
  ["/our-services/wholesale/paris-food-international", "/companies/paris-food-international"],
  ["/our-services/wholesale/doha-fashion-wholesale", "/companies/doha-fashion-trading"],
  ["/our-services/retail/paris-hyper-market-muntazah", "/companies/paris-hyper-market"],
  ["/our-services/retail/paris-hyper-market-al-athiya", "/companies/paris-hyper-market"],
  ["/www.parishypermarket.com", "/companies/paris-hyper-market"],
  ["/our-services/distribution/yellow-tech-trading", "/companies/yellowtech-garage"],
  ["/maharib-foods", "/companies/maharib-fresh-trading"],
  ["/our-services/retail/al-mihrab-grocery", "/companies"],
];

describe("legacy URL redirects", () => {
  it("permanently redirects every old URL to its new page", async () => {
    const redirects = await nextConfig.redirects();

    expect(redirects).toEqual(
      EXPECTED.map(([source, destination]) => ({ source, destination, permanent: true })),
    );
  });
});
