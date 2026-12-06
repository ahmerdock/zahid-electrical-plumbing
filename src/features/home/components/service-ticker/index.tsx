import type { ILocaleProps } from "@/interfaces";
import { SERVICE_TICKER_COPY } from "./service-ticker.data";

/** Scrolling strip of services. The second copy only exists to make the loop seamless. */
export default function ServiceTicker({ locale }: ILocaleProps) {
  const { items } = SERVICE_TICKER_COPY[locale];

  return (
    <div className="ticker">
      {[false, true].map((copy) => (
        <ul key={String(copy)} aria-hidden={copy || undefined}>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ))}
    </div>
  );
}
