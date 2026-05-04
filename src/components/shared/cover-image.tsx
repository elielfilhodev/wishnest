import Image from "next/image";
import { ImageIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type CoverImageProps = {
  src?: string | null;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function CoverImage({ src, alt, className, priority }: CoverImageProps) {
  if (!src) {
    return (
      <div
        className={cn(
          "flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-black text-zinc-600",
          className
        )}
      >
        <ImageIcon className="size-8" />
      </div>
    );
  }

  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
