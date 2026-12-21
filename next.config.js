module.exports = {
  reactStrictMode: true,
  // The PDF reader library mentions an optional Node-only package; the browser never needs it.
  webpack: (config) => {
    config.resolve.alias.canvas = false;
    return config;
  },
};
