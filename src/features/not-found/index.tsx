import Link from "next/link";
import { getLocale } from "@/lib/get-locale";
import { localeHref } from "@/lib/i18n";
import { NOT_FOUND_COPY } from "./not-found.data";

export default async function NotFound() {
  const locale = await getLocale();
  const copy = NOT_FOUND_COPY[locale];

  return (
    <div className="shell py-24">
      <h1 className="h2">{copy.title}</h1>
      <Link href={localeHref(locale)} className="btn btn-primary mt-6">
        {copy.back}
      </Link>
    </div>
  );
}
