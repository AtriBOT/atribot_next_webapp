import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    // Simulation HTML files are uploaded through a Server Action and can be ~1-2MB.
    serverActions: {
      bodySizeLimit: "5mb",
    },
  },
  async redirects() {
    // Non-simulation modules are hidden from the active application.
    // Source files stay in place; these redirects keep the public surface
    // focused on the simulations-only experience.
    return [
      { source: "/projects/:path*", destination: "/simulations", permanent: false },
      { source: "/tutorials/:path*", destination: "/simulations", permanent: false },
      { source: "/components/:path*", destination: "/simulations", permanent: false },
      { source: "/courses/:path*", destination: "/simulations", permanent: false },
      { source: "/store/:path*", destination: "/simulations", permanent: false },
      { source: "/authors/:path*", destination: "/simulations", permanent: false },
      { source: "/become-a-maker", destination: "/simulations", permanent: false },
      { source: "/test-upload", destination: "/simulations", permanent: false },
      { source: "/dashboard/:path*", destination: "/", permanent: false },
      { source: "/student/:path*", destination: "/", permanent: false },
      { source: "/payments/:path*", destination: "/", permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ik.imagekit.io',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'img.clerk.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.clerk.dev',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
