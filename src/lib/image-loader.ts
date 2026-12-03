/**
 * Chooses which stored copy of an image a screen downloads, in place of
 * Vercel's image optimizer.
 *
 * The optimizer resized on request and was metered: on the Hobby plan, once
 * the month's allowance ran out it answered 402 Payment Required and every
 * image it had not cached showed as broken. Payload already writes each
 * upload at 480, 800, 1200 and 1600 pixels wide as "<name>-w<width>.webp"
 * (collections/Media.ts), so for those this only rewrites the width in the
 * name: a phone gets the 480 or 800 copy, a wide screen the 1600. next/image
 * builds the srcset from it, and the browser picks.
 *
 * Anything else (site icons, images from before the WebP widths existed, the
 * cropped thumb) is returned as it is.
 */

const STEPS = [480, 800, 1200, 1600] as const
const SIZED = /-w(?:480|800|1200|1600)\.webp$/

export default function imageLoader({ src, width }: { src: string; width: number }): string {
  // A space or comma would split the srcset entry; some uploads have both.
  const safe = src.replace(/ /g, '%20').replace(/,/g, '%2C')
  if (!SIZED.test(safe)) return safe
  const step = STEPS.find((s) => s >= width) ?? STEPS[STEPS.length - 1]
  return safe.replace(SIZED, `-w${step}.webp`)
}
