import { Image } from "@mantine/core";
import { cn } from "@/lib/cn";

type Props = {
  invert?: boolean;
  className?: string;
};

export function BrandLogo({ invert = false, className }: Props) {
  return (
    <Image
      src={invert ? "/brand/geotek-logo-white.png" : "/brand/geotek-logo.png"}
      alt="GeoTek"
      w="auto"
      h={36}
      fit="contain"
      className={cn("h-8 w-auto sm:h-9", className)}
    />
  );
}
