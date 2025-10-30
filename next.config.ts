/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    rules: {
      '*.svg': {
        loaders: [
          {
            loader: '@svgr/webpack',
            options: {
              // Ensure default export is used
              exportType: 'default',
            },
          },
        ],
        as: '*.js',
      },
    },
  },
};

module.exports = nextConfig;
