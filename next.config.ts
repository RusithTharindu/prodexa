const NextFederationPlugin = require("@module-federation/nextjs-mf");

process.env.NEXT_PRIVATE_LOCAL_WEBPACK = "true";

const remotes = (isServer: boolean | string) => {
  const location = isServer ? "ssr" : "chunks";
  return {
    product: `product@http://localhost:3001/_next/static/${location}/remoteEntry.js`,
  };
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config: any, { isServer }: { isServer: boolean }) {
    config.plugins.push(
      new NextFederationPlugin({
        name: "main",
        remotes: remotes(isServer),
        filename: "static/chunks/remoteEntry.js",
        shared: {
          react: { singleton: true, requiredVersion: false },
          "react-dom": { singleton: true, requiredVersion: false },
        },
      })
    );

    return config;
  },
};

module.exports = nextConfig;
