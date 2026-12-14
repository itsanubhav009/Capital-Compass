import { writeFileSync } from 'fs'
import { getPayload } from 'payload'
import config from '../payload.config'
import { PAGES } from './pages-content'

/**
 * Rewrites the live About, Disclaimer, Privacy and Terms pages with the text
 * in pages-content.ts.  npm run pages:update
 *
 * Unlike seed:pages this OVERWRITES what is in the database, including edits
 * made in the admin panel, so it saves a copy of every page to backups/ first.
 * Payload also keeps the previous version under the page's Versions tab.
 *
 * Pass slugs to limit it:  npm run pages:update -- privacy terms
 */

const DEFAULT = ['about', 'disclaimer', 'privacy', 'terms']

const run = async () => {
  const payload = await getPayload({ config })
  const only = process.argv.slice(2)
  const slugs = only.length ? only : DEFAULT

  const before = await payload.find({ collection: 'pages', limit: 200, depth: 0 })
  const backup = `backups/pages-${new Date().toISOString().replace(/[:.]/g, '-')}.json`
  writeFileSync(backup, JSON.stringify(before.docs, null, 2))
  console.log(`backup ${backup}`)

  for (const slug of slugs) {
    const page = PAGES.find((p) => p.slug === slug)
    if (!page) {
      console.log(`skip   /${slug} (no text for it in pages-content.ts)`)
      continue
    }
    const existing = (before.docs as any[]).find((d) => d.slug === slug)
    const data = {
      ...page,
      lastReviewed: new Date().toISOString(),
      _status: 'published',
    } as any

    if (existing) {
      await payload.update({ collection: 'pages', id: existing.id, data })
      console.log(`update /${slug}`)
    } else {
      await payload.create({ collection: 'pages', data })
      console.log(`create /${slug}`)
    }
  }

  process.exit(0)
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
