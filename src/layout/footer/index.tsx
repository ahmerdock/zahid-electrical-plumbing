import { BRAND } from "@/constants";
import type { ILocaleProps } from "@/interfaces";

export default function Footer({ locale }: ILocaleProps) {
  const brand = BRAND[locale];

  return (
    <footer className="bg-navy text-white">
      <div className="shell py-12">
        <p className="font-display text-3xl font-extrabold">
          {brand.legalName}
        </p>
        <p className="mt-2 text-white/70">{brand.tagline}</p>
      </div>
    </footer>
  );
}
