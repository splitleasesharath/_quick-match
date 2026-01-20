/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['imgix.net', 'split-lease.imgix.net'],
    loader: 'imgix',
    path: '',
  },
}

module.exports = nextConfig
