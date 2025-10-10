/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  // Exclure le dossier mobile du build Next.js
  pageExtensions: ['tsx', 'ts', 'jsx', 'js'],
  webpack: (config) => {
    // Exclure le dossier mobile
    config.watchOptions = {
      ...config.watchOptions,
      ignored: ['**/mobile/**']
    };
    
    // Handle three.js modules
    config.module.rules.push({
      test: /\.(glsl|vs|fs|vert|frag)$/,
      exclude: /node_modules/,
      use: 'raw-loader'
    });
    return config;
  }
}

module.exports = nextConfig
