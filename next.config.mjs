import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Served as stored, not through Vercel's image optimizer. Payload already
    // writes resized WebP copies of every upload (thumb, card, wide, og in
    // collections/Media.ts) and the pages pick the right one, so the
    // optimizer only re-did that work. On the Hobby plan it is metered: once
    // the month's allowance ran out it answered 402 Payment Required and
    // every image not already in its cache showed as broken.
    unoptimized: true,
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
