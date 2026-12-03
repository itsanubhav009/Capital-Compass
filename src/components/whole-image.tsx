import Image from 'next/image'

/**
 * A picture shown whole, in a box of whatever shape the layout wants.
 *
 * `object-cover` fills the box by cutting off whatever does not fit, which is
 * harmless for a photograph and ruinous for the graphics most articles here
 * use as their main image: a 16:9 card with the headline and the fund's logo
 * set into it, cropped into a near-square hero, lost both edges and read as
 * "…neyExpress" and "OSKAR OIL".
 *
 * So the picture is contained, and the space it leaves is filled with a
 * blurred, darkened copy of itself — no bars, and the box still reads as one
 * image. Both layers use the same src and sizes, so the browser downloads it
 * once.
 *
 * `className` goes on the sharp layer. Pass `object-top` where a headline is
 * laid over the bottom of the box, so the picture sits above the words
 * rather than under them. `backdropClassName` goes on the blurred one — to
 * hide it where the space below the picture should read as a solid panel.
 */
export function WholeImage({
  src,
  sizes,
  priority,
  className = '',
  backdropClassName = '',
}: {
  src: string
  sizes: string
  priority?: boolean
  className?: string
  backdropClassName?: string
}) {
  return (
    <>
      <Image
        src={src}
        alt=""
        aria-hidden
        fill
        // Blurred, so the smallest copy looks the same and costs a fraction.
        sizes="200px"
        priority={priority}
        className={`scale-125 object-cover blur-2xl brightness-[0.55] ${backdropClassName}`}
      />
      <Image src={src} alt="" fill sizes={sizes} priority={priority} className={`object-contain ${className}`} />
    </>
  )
}
