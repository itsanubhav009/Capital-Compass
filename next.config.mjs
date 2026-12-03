import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Not through Vercel's image optimizer: on the Hobby plan it is metered,
    // and once the month's allowance ran out it answered 402 Payment Required
    // and every image it had not cached showed as broken. Payload writes each
    // upload at four WebP widths instead, and this loader picks one per
    // screen.
    loader: 'custom',
    loaderFile: './src/lib/image-loader.ts',
    remotePatterns: [{ protocol: 'https', hostname: 'pub-78cd2f72feb743b7bc8c1f93d93b0446.r2.dev' },],
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    }]
  },
}

export default withPayload(nextConfig)
