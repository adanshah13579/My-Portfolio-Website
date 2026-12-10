import type { Img } from "@/lib/types";

/** Responsive WebP image: a 720px file for small slots, a 1600px file for large ones. */
export default function Pic({
  img,
  alt,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  className = "",
  priority = false,
}: {
  img: Img;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  const smW = Math.min(720, img.w);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={img.sm}
      srcSet={`${img.sm} ${smW}w, ${img.src} ${img.w}w`}
      sizes={sizes}
      width={img.w}
      height={img.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  );
}
