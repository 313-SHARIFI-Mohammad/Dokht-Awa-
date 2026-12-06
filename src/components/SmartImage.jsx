import { useState } from "react";
import { cn } from "../lib/utils";
import { useAdminStore } from "../lib/adminStore";

export default function SmartImage({
  src,
  alt,
  className,
  imgClassName,
  eager = false,
  position = "center",
  sizes,
  width,
  height,
}) {
  const { state } = useAdminStore();
  const brand = state?.settings?.brand;
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={cn("relative overflow-hidden bg-[#ece2d6]", className)}>
      {!loaded && <div className="skeleton absolute inset-0" aria-hidden="true" />}

      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#efe4d6] text-[#a98c6e]">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#702c45]/10 text-2xl font-black text-[#702c45]">
            {brand?.initial}
          </span>
          <span className="text-[11px] font-semibold">{brand?.name}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={eager ? "high" : "auto"}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setFailed(true);
            setLoaded(true);
          }}
          className={cn(
            "h-full w-full object-cover transition-opacity duration-700",
            loaded ? "opacity-100" : "opacity-0",
            imgClassName,
          )}
          style={{ objectPosition: position }}
        />
      )}
    </div>
  );
}
