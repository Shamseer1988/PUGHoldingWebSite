/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "**.r2.cloudflarestorage.com" },
    ],
  },
  async redirects() {
    // Old site URLs -> current pages. `permanent: true` sends a 308.
    return [
      ["/about-us", "/about"],
      ["/contact-us", "/contact"],
      ["/careers/finance-manager", "/careers"],
      ["/our-services/wholesale", "/companies"],
      [
        "/our-services/wholesale/paris-food-international",
        "/companies/paris-food-international",
      ],
      [
        "/our-services/wholesale/doha-fashion-wholesale",
        "/companies/doha-fashion",
      ],
      [
        "/our-services/retail/paris-hyper-market-muntazah",
        "/companies/paris-hyper-market",
      ],
      [
        "/our-services/retail/paris-hyper-market-al-athiya",
        "/companies/paris-hyper-market",
      ],
      ["/www.parishypermarket.com", "/companies/paris-hyper-market"],
      [
        "/our-services/distribution/yellow-tech-trading",
        "/companies/yellowtech-trading",
      ],
      ["/maharib-foods", "/companies/maharib-fresh-trading"],
      ["/our-services/retail/al-mihrab-grocery", "/companies/al-mihrab-groceries"],
    ].map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  async rewrites() {
    // Admin-controlled domain-verification files (Google Search Console,
    // Bing, Pinterest, Yandex, generic *-verification.html). The backend
    // validates the filename pattern again at the API layer so this
    // rewrite is safe even if someone added a permissive pattern below.
    //
    // Admins upload the file content under
    //   Admin -> Settings -> SEO Configuration -> Domain Verification.
    //
    // Examples of supported root URLs:
    //   /google1234567890abcd.html
    //   /BingSiteAuth.xml
    //   /pinterest-abc123.html
    //   /yandex_abc123.html
    //   /my-site-verification.html
    const apiBase =
      process.env.NEXT_PUBLIC_API_BASE_URL ??
      process.env.API_BASE_URL ??
      "http://localhost:8000/api/v1";
    return [
      {
        source: "/:filename(google[a-zA-Z0-9_-]{4,64}\\.html)",
        destination: `${apiBase}/public/seo/verify/:filename`,
      },
      {
        source: "/BingSiteAuth.xml",
        destination: `${apiBase}/public/seo/verify/BingSiteAuth.xml`,
      },
      {
        source: "/:filename(pinterest-[a-zA-Z0-9_-]{4,64}\\.html)",
        destination: `${apiBase}/public/seo/verify/:filename`,
      },
      {
        source: "/:filename(yandex_[a-zA-Z0-9_-]{4,64}\\.html)",
        destination: `${apiBase}/public/seo/verify/:filename`,
      },
      {
        source: "/:filename([a-zA-Z0-9_-]{3,40}-verification\\.html)",
        destination: `${apiBase}/public/seo/verify/:filename`,
      },
      {
        source: "/:filename([a-zA-Z0-9_-]{3,40}-site-verification\\.html)",
        destination: `${apiBase}/public/seo/verify/:filename`,
      },
    ];
  },
};

export default nextConfig;
