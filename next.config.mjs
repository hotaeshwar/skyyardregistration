import os from "os";

function getLocalNetworkIps() {
  const ips = [];
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name] || []) {
      if (iface.family === "IPv4" && !iface.internal) {
        ips.push(iface.address);
      }
    }
  }
  return ips;
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: false,
  allowedDevOrigins: ["192.168.1.15", "localhost", "127.0.0.1", ...getLocalNetworkIps()],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
