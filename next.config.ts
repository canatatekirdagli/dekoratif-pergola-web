import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firmarehberajansi.com",
        pathname: "/img/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/hakkimizda.html", destination: "/hakkimizda", permanent: true },
      { source: "/hizmetler.html", destination: "/hizmetler", permanent: true },
      { source: "/urunler.html", destination: "/urunler", permanent: true },
      { source: "/iletisim.html", destination: "/iletisim", permanent: true },
      { source: "/gorseller.html", destination: "/", permanent: true },
      { source: "/sss.html", destination: "/sss", permanent: true },
    ];
  },
};

export default nextConfig;
