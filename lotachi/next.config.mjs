/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // `all-the-cities` reads its data file from disk via a `__dirname`-relative
  // path at require time. Letting webpack bundle it (the default for route
  // handlers) rewrites that path and breaks the read, so it's kept as a
  // plain external `require()` from node_modules instead — see the cities
  // API route at src/app/api/locations/cities/route.ts.
  experimental: {
    serverComponentsExternalPackages: ["all-the-cities"],
  },
};

export default nextConfig;
