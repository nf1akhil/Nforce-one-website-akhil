/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    // Next's default rule that turns an imported .svg into an asset URL.
    const fileLoaderRule = config.module.rules.find(
      (rule) => rule.test?.test?.(".svg")
    );

    config.module.rules.push(
      // Keep URL imports working for `import url from './x.svg?url'`.
      {
        ...fileLoaderRule,
        test: /\.svg$/i,
        resourceQuery: /url/,
      },
      // Turn every other `import Logo from './x.svg'` into a React component.
      {
        test: /\.svg$/i,
        issuer: fileLoaderRule.issuer,
        resourceQuery: { not: [...(fileLoaderRule.resourceQuery?.not ?? []), /url/] },
        use: [
          {
            loader: "@svgr/webpack",
            options: {
              // Drop fixed px width/height so CSS classes control the size,
              // and keep the viewBox so the artwork scales instead of clipping.
              dimensions: false,
              svgoConfig: {
                plugins: [
                  {
                    name: "preset-default",
                    params: { overrides: { removeViewBox: false } },
                  },
                ],
              },
            },
          },
        ],
      }
    );

    // The default rule no longer handles .svg (we do, above).
    fileLoaderRule.exclude = /\.svg$/i;

    return config;
  },
};

export default nextConfig;
