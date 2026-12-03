import type { CollectionConfig } from 'payload'

/** "bus_post_04-min.jpg" -> "Bus post 04" — a usable alt text, not a filename. */
const altFromFilename = (filename?: string | null): string => {
  if (!filename) return 'Image'
  const base = filename.replace(/\.[a-z0-9]+$/i, '')
  const words = base
    .replace(/[-_]+/g, ' ')
    .replace(/\b(min|final|copy|edited|small|large|scaled|\d{3,4}x\d{3,4})\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (!words) return 'Image'
  return words.charAt(0).toUpperCase() + words.slice(1)
}

const MAX_BYTES = 8_000_000

/**
 * The widths the site shows images at, as WebP. Each is stored as
 * "<name>-w<width>.webp", a name lib/image-loader.ts can rewrite to give a
 * phone the 480 copy and a wide screen the 1600 one, now that Vercel's
 * optimizer (metered, and once exhausted, broken) no longer does that.
 * `card` and `wide` keep their names because pages ask for them.
 */
export const RESPONSIVE = [
  { name: 'small', width: 480 },
  { name: 'card', width: 800 },
  { name: 'large', width: 1200 },
  { name: 'wide', width: 1600 },
] as const
/** Twice the 536px the newsletter shows its picture at. */
export const EMAIL_WIDTH = 1072
const QUALITY = 78
export const responsiveName = (base: string, width: number) => `${base}-w${width}.webp`
export const emailName = (base: string) => `${base}-email.jpg`

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Image', plural: 'Images' },
  admin: {
    // Off the sidebar, but very much still in use: every Main image is an
    // upload pointing here. Hiding a collection removes the nav entry, not
    // the collection — the picker on an article still lists and uploads.
    hidden: true,
    group: 'Library',
    useAsTitle: 'alt',
    defaultColumns: ['filename', 'alt', 'credit', 'updatedAt'],
    description:
      'Drop in JPG, PNG or WebP up to 8MB. Every size the site needs is generated on upload — never resize by hand. To pull one in from another site, use the Add from URL link under Main image on an article.',
  },
  access: {
    // Public read so images render for visitors; write requires a logged-in
    // user. Without the last three, uploads return 403 even for the owner.
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  upload: {
    // Sharp generates these on upload, so the client never resizes anything.
    imageSizes: [
      { name: 'thumb', width: 480, height: 320, position: 'centre' },
      ...RESPONSIVE.map((r) => ({
        name: r.name,
        width: r.width,
        // A smaller original is kept at its own size rather than skipped, so
        // every width always exists and lib/image-loader can ask for any.
        withoutEnlargement: true,
        formatOptions: { format: 'webp' as const, options: { quality: QUALITY } },
        generateImageName: ({ originalName }: { originalName: string }) => responsiveName(originalName, r.width),
      })),
      { name: 'og', width: 1200, height: 630, position: 'centre' },
      {
        // JPEG, because Outlook on Windows shows no WebP: the newsletter's picture.
        name: 'email',
        width: EMAIL_WIDTH,
        withoutEnlargement: true,
        formatOptions: { format: 'jpeg' as const, options: { quality: QUALITY, mozjpeg: true } },
        generateImageName: ({ originalName }: { originalName: string }) => emailName(originalName),
      },
    ],
    formatOptions: { format: 'webp', options: { quality: 80 } },
    mimeTypes: ['image/*'],
    focalPoint: true,
  },
  endpoints: [
    {
      path: '/from-url',
      method: 'post',
      /**
       * Import an image by pasting its address.
       *
       * Payload's upload field takes a file, not a link, so an editor holding
       * a URL had no way in but "download it, then upload it". This does that
       * round trip on the server: fetch the bytes, hand them to the normal
       * create so the same resizing, WebP conversion and storage apply.
       */
      handler: async (req) => {
        if (!req.user) {
          return Response.json({ error: 'Sign in first.' }, { status: 403 })
        }

        let body: any = {}
        try {
          body = typeof req.json === 'function' ? await req.json() : {}
        } catch {
          return Response.json({ error: 'Could not read the request.' }, { status: 400 })
        }

        const raw = String(body?.url ?? '').trim()
        if (!raw) return Response.json({ error: 'Paste an image address first.' }, { status: 400 })

        let target: URL
        try {
          target = new URL(raw)
        } catch {
          return Response.json({ error: 'That is not a valid web address.' }, { status: 400 })
        }
        if (target.protocol !== 'http:' && target.protocol !== 'https:') {
          return Response.json({ error: 'Only http and https addresses work.' }, { status: 400 })
        }

        let res: globalThis.Response
        try {
          res = await fetch(target, { redirect: 'follow' })
        } catch {
          return Response.json(
            { error: 'Could not reach that address. Check the link and try again.' },
            { status: 502 },
          )
        }
        if (!res.ok) {
          return Response.json(
            { error: `That address returned ${res.status}. It may need a login, or be gone.` },
            { status: 502 },
          )
        }

        const mimeType = (res.headers.get('content-type') ?? '').split(';')[0].trim()
        if (!mimeType.startsWith('image/')) {
          return Response.json(
            { error: `That link is ${mimeType || 'not an image'}. Paste a direct link to an image file.` },
            { status: 415 },
          )
        }

        const bytes = Buffer.from(await res.arrayBuffer())
        if (bytes.byteLength === 0) {
          return Response.json({ error: 'That image came back empty.' }, { status: 502 })
        }
        if (bytes.byteLength > MAX_BYTES) {
          const mb = (bytes.byteLength / 1_000_000).toFixed(1)
          return Response.json(
            { error: `That image is ${mb}MB. The limit is 8MB.` },
            { status: 413 },
          )
        }

        const guessed = decodeURIComponent(target.pathname.split('/').pop() || 'image')
        const name = /\.[a-z0-9]+$/i.test(guessed)
          ? guessed
          : `${guessed}.${mimeType.split('/')[1] || 'jpg'}`

        try {
          const doc = await req.payload.create({
            collection: 'media',
            data: { alt: String(body?.alt ?? '').trim() || altFromFilename(name) } as any,
            file: { data: bytes, mimetype: mimeType, name, size: bytes.byteLength },
          })
          return Response.json({ doc }, { status: 201 })
        } catch (e: any) {
          return Response.json(
            { error: e?.message || 'Payload could not store that image.' },
            { status: 500 },
          )
        }
      },
    },
    {
      path: '/regenerate',
      method: 'post',
      /**
       * Writes the WebP widths and the email JPEG for images uploaded before
       * they existed, a few per call: POST {after: lastId, limit} until
       * `done`. Safe to run again; it overwrites its own files.
       *
       * Not payload.update with the file: that regenerates every size, and
       * the storage plugin then deletes the old files — which newsletters
       * already in inboxes still link to. This adds files and leaves the
       * rest alone.
       */
      handler: async (req) => {
        if (!req.user) return Response.json({ error: 'Sign in first.' }, { status: 403 })
        let body: any = {}
        try {
          body = typeof req.json === 'function' ? await req.json() : {}
        } catch {
          body = {}
        }
        const after = Number(body?.after) || 0
        const limit = Math.min(Math.max(Number(body?.limit) || 4, 1), 10)
        const bucket = process.env.S3_BUCKET
        const publicUrl = process.env.S3_PUBLIC_URL
        if (!bucket || !publicUrl) {
          return Response.json({ error: 'Object storage is not configured here.' }, { status: 400 })
        }

        const sharp = req.payload.config.sharp as any
        const { S3Client, PutObjectCommand } = await import('@aws-sdk/client-s3')
        const s3 = new S3Client({
          endpoint: process.env.S3_ENDPOINT,
          region: process.env.S3_REGION || 'auto',
          credentials: {
            accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
            secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
          },
          forcePathStyle: true,
        })
        const pool = (req.payload.db as any).pool

        const { docs } = await req.payload.find({
          collection: 'media',
          where: { id: { greater_than: after } },
          sort: 'id',
          limit,
          depth: 0,
        })

        const results: Record<string, unknown>[] = []
        for (const doc of docs as any[]) {
          try {
            if (!doc.filename || !/^image\/(jpeg|png|webp|gif|avif|tiff)/.test(String(doc.mimeType))) {
              results.push({ id: doc.id, filename: doc.filename, skipped: 'not a photo' })
              continue
            }
            const res = await fetch(`${publicUrl}/${encodeURIComponent(doc.filename)}`)
            if (!res.ok) throw new Error(`the original returned ${res.status}`)
            const input = Buffer.from(await res.arrayBuffer())
            const base = String(doc.filename).replace(/\.[^.]+$/, '')

            const outputs = [
              ...RESPONSIVE.map((r) => ({
                name: r.name as string,
                width: r.width as number,
                filename: responsiveName(base, r.width),
                mime: 'image/webp',
                encode: (s: any) => s.webp({ quality: QUALITY }),
              })),
              {
                name: 'email',
                width: EMAIL_WIDTH,
                filename: emailName(base),
                mime: 'image/jpeg',
                // JPEG has no transparency; a transparent PNG would turn black.
                encode: (s: any) => s.flatten({ background: '#ffffff' }).jpeg({ quality: QUALITY, mozjpeg: true }),
              },
            ]

            const sets: string[] = []
            const values: unknown[] = []
            const sizes: Record<string, number> = {}
            for (const o of outputs) {
              const resized = sharp(input, { failOn: 'none' }).rotate().resize({ width: o.width, withoutEnlargement: true })
              const { data, info } = await o.encode(resized).toBuffer({ resolveWithObject: true })
              await s3.send(
                new PutObjectCommand({
                  Bucket: bucket,
                  Key: [doc.prefix, o.filename].filter(Boolean).join('/'),
                  Body: data,
                  ContentType: o.mime,
                  // The name changes whenever the picture does, so browsers may keep it.
                  CacheControl: 'public, max-age=31536000, immutable',
                }),
              )
              sizes[o.name] = info.size
              const cols: Record<string, unknown> = {
                url: `${publicUrl}/${o.filename}`,
                width: info.width,
                height: info.height,
                mime_type: o.mime,
                filesize: info.size,
                filename: o.filename,
              }
              for (const [k, v] of Object.entries(cols)) {
                values.push(v)
                sets.push(`"sizes_${o.name}_${k}" = $${values.length}`)
              }
            }
            values.push(doc.id)
            await pool.query(`UPDATE "media" SET ${sets.join(', ')} WHERE "id" = $${values.length}`, values)
            results.push({
              id: doc.id,
              filename: doc.filename,
              wasWide: doc.sizes?.wide?.filesize ?? null,
              wasCard: doc.sizes?.card?.filesize ?? null,
              now: sizes,
            })
          } catch (e: any) {
            results.push({ id: doc.id, filename: doc.filename, error: e?.message || String(e) })
          }
        }

        const last = (docs as any[]).at(-1)?.id ?? after
        return Response.json({ done: docs.length < limit, next: last, results })
      },
    },
  ],
  fields: [
    {
      name: 'alt',
      type: 'text',
      /**
       * Not required.
       *
       * It was, and that quietly blocked uploads: the drawer refuses to save
       * without it, which reads as "the upload is broken" rather than "one
       * field is missing". A filename-derived value goes in instead, so the
       * image lands and the text can be improved afterwards.
       */
      admin: {
        description:
          'Describe the image in one short sentence, for screen readers and search engines. Filled in from the filename if you leave it blank — worth rewriting.',
      },
      hooks: {
        beforeValidate: [
          ({ value, data }) =>
            typeof value === 'string' && value.trim().length
              ? value
              : altFromFilename((data as any)?.filename),
        ],
      },
    },
    {
      name: 'credit',
      type: 'text',
      admin: { description: 'Photographer or source, if one needs crediting.' },
    },
  ],
}
