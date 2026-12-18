/**
 * The hero's sculpted SVG surface. Owns the SVG element and places the
 * backdrop image inside it as a pattern fill, clipped to the frame path.
 * The stable public URL lets index.html preload the LCP image.
 * Pass a different `image` to swap the artwork.
 */
export function HeroBackdrop({
  pathD,
  width,
  height,
  image = "/brand/hero-bg.webp",
}) {
  return (
    <svg
      className="hero__shape"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="new-hero-surface"
          width="1"
          height="1"
          patternContentUnits="objectBoundingBox"
        >
          <image
            href={image}
            width="1"
            height="1"
            preserveAspectRatio="xMidYMax slice"
          />
        </pattern>
      </defs>

      <path
        d={pathD}
        fill="url(#new-hero-surface)"
        stroke="#ffffff"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
