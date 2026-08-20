import Image from "next/image";
import Link from "next/link";

const HAMMER_RATIO = 743 / 896; // trimmed hammer_icon.png aspect ratio (w/h)
const LIGHT_RATIO = 1974 / 620; // logo-wordmark-light.png (hammer + dark text, for light bg)
const DARK_RATIO = 2034 / 676; // logo-wordmark-dark.png (hammer + light text, for dark bg)

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const h = size === "lg" ? 34 : size === "sm" ? 22 : 27;
  const wHammer = Math.round(h * HAMMER_RATIO);
  const wLight = Math.round(h * LIGHT_RATIO);
  const wDark = Math.round(h * DARK_RATIO);

  return (
    <Link href="/" className="flex items-center shrink-0 hover:opacity-85 transition-opacity">
      {/* Mobile: icon only (unchanged hammer glyph, no wordmark) */}
      <Image
        src="/brand/hammer_icon.png"
        alt="UstaTop"
        width={wHammer}
        height={h}
        className="md:hidden shrink-0 -rotate-[3deg] translate-y-[3px]"
        priority
      />
      {/* Desktop: full lockup (hammer + wordmark), swapped by theme so the
          wordmark stays readable on both light and dark backgrounds. The
          hammer glyph itself is identical between the two images. */}
      <Image
        src="/brand/logo-wordmark-light.png"
        alt="UstaTop"
        width={wLight}
        height={h}
        className="hidden md:block dark:md:hidden shrink-0"
        style={{ height: h, width: "auto" }}
        priority
      />
      <Image
        src="/brand/logo-wordmark-dark.png"
        alt="UstaTop"
        width={wDark}
        height={h}
        className="hidden dark:md:block shrink-0"
        style={{ height: h, width: "auto" }}
        priority
      />
    </Link>
  );
}
