import type { PhotoSource } from "@/lib/photos";
import { cn } from "@/lib/utils";

const Photo = ({ photo, sizes, eager = false, className }: { photo: PhotoSource; sizes: string; eager?: boolean; className?: string }) => (
  <img
    src={photo.src}
    srcSet={photo.srcSet}
    sizes={sizes}
    width={photo.width}
    height={photo.height}
    alt={photo.alt}
    loading={eager ? "eager" : "lazy"}
    decoding="async"
    className={cn("photo", className)}
  />
);

export default Photo;
