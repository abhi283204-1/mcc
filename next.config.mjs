/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // Old Wix website URLs that Google still has indexed -> matching new pages (301)
  async redirects() {
    return [
      { source: "/service", destination: "/services/car-services", permanent: true },
      { source: "/services", destination: "/services/car-services", permanent: true },
      { source: "/service-page/:slug*", destination: "/services/car-services", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/book-online", destination: "/select-car", permanent: true },
      { source: "/blog", destination: "/", permanent: true },
      { source: "/blog/:path*", destination: "/", permanent: true },
      { source: "/post/:slug*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
