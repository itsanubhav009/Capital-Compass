import { getPayload } from 'payload'
import config from '../payload.config'
import { PAGES } from './pages-content'

/**
 * Creates the pages the footer links to.  npm run seed:pages
 *
 * Safe to re-run — skips any slug that already exists, so your edits in the
 * admin panel are never overwritten. To rewrite existing pages with the text
 * in pages-content.ts, use npm run pages:update instead.
 */

const run = async () => {
  const payload = await getPayload({ config })

  for (const page of PAGES) {
    const existing = await payload.find({
      collection: 'pages',
      where: { slug: { equals: page.slug } },
      limit: 1,
    })
    if (existing.docs.length) {
      console.log(`skip   /${page.slug} (already exists)`)
      continue
    }
    await payload.create({
      collection: 'pages',
      data: {
        ...page,
        lastReviewed: new Date().toISOString(),
        _status: 'published',
      } as any,
    })
    console.log(`create /${page.slug}`)
  }

  console.log('\nDone.')
  process.exit(0)
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
