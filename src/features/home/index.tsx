import { getLocale } from "@/lib/get-locale";
import {
  About,
  AdviceBanner,
  Contact,
  Hero,
  HouseWiring,
  Repair,
  Services,
  ServiceTicker,
} from "./components";

export default async function Home() {
  const locale = await getLocale();

  return (
    <>
      <Hero locale={locale} />
      <ServiceTicker locale={locale} />
      <About locale={locale} />
      <Services locale={locale} />
      <HouseWiring locale={locale} />
      <AdviceBanner locale={locale} />
      <Repair locale={locale} />
      <Contact locale={locale} />
    </>
  );
}
