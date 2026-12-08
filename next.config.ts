import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/contact",
        destination: "/contact-us",
        permanent: true,
      },
      {
        source: "/applications/surface-marine-water",
        destination: "/applications/groundwater-exploration",
        permanent: true,
      },
      {
        source: "/applications/wastewater",
        destination: "/applications/infrastructure-monitoring",
        permanent: true,
      },
      {
        source: "/applications/groundwater-drinking-water",
        destination: "/applications/community-governance",
        permanent: true,
      },
      {
        source: "/products/booi",
        destination: "/products/aquifer-intelligence",
        permanent: true,
      },
      {
        source: "/products/emma",
        destination: "/products/sensor-kits",
        permanent: true,
      },
      {
        source: "/products/jmar",
        destination: "/products/predictive-maintenance",
        permanent: true,
      },
      {
        source: "/products/sal1",
        destination: "/products/community-app",
        permanent: true,
      },
      {
        source: "/products/nutri-crt",
        destination: "/products/field-water-systems",
        permanent: true,
      },
      {
        source: "/case-studies/fjord-monitoring",
        destination: "/case-studies/nigerian-community-pilots",
        permanent: true,
      },
      {
        source: "/case-studies/groundwater-nitrate-profiling",
        destination: "/case-studies/bbc-storyworks-documentary",
        permanent: true,
      },
      {
        source: "/case-studies/sewer-overflow-hotspot-detection",
        destination: "/case-studies/subeb-education-wash",
        permanent: true,
      },
      {
        source: "/case-studies/jmar-in-action",
        destination: "/case-studies/global-citizen-plateau",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
