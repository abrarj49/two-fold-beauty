import Image from "next/image";

interface ImageWrapperProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  cursorLabel?: string;
}

export default function ImageWrapper({
  src,
  alt,
  fill = true,
  width,
  height,
  priority = false,
  className = "",
  imageClassName = "",
  cursorLabel,
}: ImageWrapperProps) {
  // Ensure path starts with leading slash if not an external URL
  const normalizedSrc = src.startsWith("http") || src.startsWith("/") ? src : `/${src}`;

  return (
    <div
      className={`relative overflow-hidden photo-warm-grade ${className}`}
      data-cursor={cursorLabel}
    >
      <Image
        src={normalizedSrc}
        alt={alt}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className={`object-cover transition-transform duration-700 ease-out hover:scale-105 ${imageClassName}`}
      />
    </div>
  );
}

