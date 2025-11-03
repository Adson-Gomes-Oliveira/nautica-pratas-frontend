import withSvgr from "next-svgr"

const nextConfig = withSvgr({
  /* config options here */
  images: {
    remotePatterns: [{
      protocol: "https",
      hostname: "i.ibb.co",
      port: "",       // opcional
      pathname: "/**",
    }]
  }
});

export default nextConfig;
