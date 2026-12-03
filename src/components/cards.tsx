import Link from 'next/link'
import Image from 'next/image'

/* -------------------------------------------------------------- view icon */

/**
 * The date under a headline.
 *
 * Two things used to sit here and no longer do. View counts are a newsroom
 * metric, not something a reader needs, and on a young archive they mostly
 * advertise low numbers; counting continues, and the figure is on each
 * article in the admin. The byline came next — every piece carried the same
 * "By SmartMoney Express", so it distinguished nothing and only crowded the
 * line. Returns nothing at all when there is no date, so the cards that
 * passed only a byline do not leave an empty row behind.
 */
export function Meta({
  date,
  light = false,
}: {
  date?: string
  light?: boolean
}) {
  if (!date) return null
  const tone = light ? 'text-white/80' : 'text-ink-soft'
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] ${tone}`}>
      {date && (
        <span className="flex items-center gap-1.5 whitespace-nowrap">
          <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <rect x="2.5" y="4" width="15" height="13" rx="1.5" />
            <path d="M2.5 8h15M6.5 2.5v3M13.5 2.5v3" strokeLinecap="round" />
          </svg>
          {date}
        </span>
      )}
    </div>
  )
}

// 'thumb' asks for the 480 WebP where there is one: the cropped thumb is
// the upload's own format, PNG up to 370 KB for a box 140 pixels wide, and
// object-cover crops the 480 to the same box.
const img = (m: any, size: 'thumb' | 'card' | 'wide' = 'card') =>
  m?.url
    ? {
        url: (size === 'thumb' ? m.sizes?.small?.url : null) ?? m.sizes?.[size]?.url ?? m.url,
        alt: m.alt ?? '',
      }
    : null

/**
 * The reference clips card headlines by word count, not by line, which is why
 * they read as "Small businesses adapt to new digital" — six words in the
 * rails, eight on the hero. Clamping by line instead leaves rows at uneven
 * heights whenever a long word forces an early wrap.
 */
/**
 * Headlines are no longer cut to a word count.
 *
 * They used to be, and the result was a headline that stopped mid-thought
 * with nothing to show it had: "SBI MF, Invesco, Mirae and Motilal" reads as
 * a finished sentence about four funds, when the piece is about them moving
 * into Tenneco. A word count also cannot know how wide the card is, so on a
 * phone it cut text that would have fitted and on a desktop it cut text that
 * had room to spare.
 *
 * The line-clamp already on every headline does the job properly: it measures
 * the real box, cuts at the real overflow, and leaves an ellipsis so a reader
 * can see there is more.
 */

/**
 * Category label.
 *
 * Never wraps. A two-line kicker in one rail and a one-line kicker in the
 * other throws the two columns out of alignment for the whole page, which is
 * far more visible than a truncated category name.
 */
function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span className={`kicker max-w-full ${light ? 'kicker-light' : ''}`}>
      <span className="truncate">{children}</span>
    </span>
  )
}

/* ------------------------------------------------------------------ band */

export function Band({
  tone = 'white',
  children,
  labelledBy,
}: {
  tone?: 'white' | 'tint' | 'dark'
  children: React.ReactNode
  labelledBy?: string
}) {
  const bg =
    tone === 'tint'
      ? 'bg-sunken border-y border-rule'
      : tone === 'dark'
        ? 'bg-bar text-white'
        : 'bg-white'

  return (
    <section aria-labelledby={labelledBy} className={bg}>
      <div className="mx-auto max-w-[1430px] px-[10px] py-[50px] sm:px-5">{children}</div>
    </section>
  )
}

/* ------------------------------------------------------------- list row */

/**
 * The repeating unit in both hero rails.
 *
 * Headline clamps to two lines. The reference does this and it is what keeps
 * every row the same height; without it a four-line headline makes one rail
 * far taller than the other and the whole block looks accidental.
 */
export function ListRow({
  href,
  category,
  title,
  media,
}: {
  href: string
  category: string
  title: string
  media?: any
}) {
  const image = img(media, 'thumb')
  return (
    <article className="group mb-[10px] flex items-center gap-[15px] border-b border-rule pb-[10px] last:mb-0 last:border-0 last:pb-0 2xl:gap-[25px]">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden
        className="relative block h-[87px] w-[110px] shrink-0 overflow-hidden rounded-[10px] bg-sunken 2xl:h-[117px] 2xl:w-[140px]"
      >
        {image ? (
          <Image
            src={image.url}
            alt=""
            fill
            sizes="140px"
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-110"
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center text-ink-faint/50">
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <circle cx="8.5" cy="10" r="1.5" />
              <path d="M21 15l-5-5L5 19" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        )}
      </Link>

      <div className="min-w-0 flex-1">
        <Kicker>{category}</Kicker>
        <h6 className="mb-[8px] mt-[5px] text-[16px] leading-[1.44] 2xl:text-[18px]">
          <Link href={href} className="transition-colors duration-300 group-hover:text-accent">
            {title}
          </Link>
        </h6>
        <Meta />
      </div>
    </article>
  )
}

/* ----------------------------------------------------------- hero card */

export function HeroCard({
  href,
  category,
  title,
  date,
  media,
}: {
  href: string
  category: string
  title: string
  date?: string
  media?: any
}) {
  const image = img(media, 'wide')
  return (
    <article className="group relative h-full min-h-[440px] overflow-hidden rounded-[10px] bg-bar lg:min-h-[530px]">
      <Link href={href} tabIndex={-1} aria-hidden className="absolute inset-0 block">
        {image && (
          <Image
            src={image.url}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 760px"
            priority
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
          />
        )}
      </Link>

      {/* The theme's own .thumb-overlay: transparent to #121213, starting at
          18% rather than at the top edge. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: 'linear-gradient(180deg, rgba(255,255,255,0) 18%, #121213 100%)' }}
      />

      <div className="absolute inset-x-0 bottom-0 pb-[30px] pl-[35px] pr-[30px]">
        <Kicker light>{category}</Kicker>
        <h3 className="mt-3 line-clamp-4 max-w-[20ch] text-[24px] leading-[1.3] text-white sm:text-[28px]">
          <Link href={href} className="transition-colors duration-300 hover:text-white/85">
            {title}
          </Link>
        </h3>
        <div className="mt-4">
          <Meta date={date} light />
        </div>
      </div>
    </article>
  )
}

/* ---------------------------------------------------------- stack card */

export function StackCard({
  href,
  category,
  title,
  standfirst,
  date,
  media,
  dark = false,
}: {
  href: string
  category: string
  title: string
  standfirst?: string | null
  date?: string
  media?: any
  dark?: boolean
}) {
  const image = img(media, 'card')
  return (
    <article className="group">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden
        className="relative block aspect-16/10 overflow-hidden rounded-[10px] bg-sunken"
      >
        {image ? (
          <Image
            src={image.url}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, 380px"
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-110"
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center text-ink-faint/50">
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <circle cx="8.5" cy="10" r="1.5" />
              <path d="M21 15l-5-5L5 19" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        )}
      </Link>
      <div className="pt-4">
        <Kicker light={dark}>{category}</Kicker>
        <h5 className={`mb-[7px] mt-[9px] text-[20px] leading-[1.44] ${dark ? 'text-white' : ''}`}>
          <Link href={href} className="transition-colors duration-300 group-hover:text-accent">
            {title}
          </Link>
        </h5>
        {standfirst && (
          <p
            className={`mt-2 line-clamp-2 text-[14.5px] leading-relaxed ${
              dark ? 'text-white/60' : 'text-ink-soft'
            }`}
          >
            {standfirst}
          </p>
        )}
        <div className="mt-3">
          <Meta date={date} light={dark} />
        </div>
      </div>
    </article>
  )
}
