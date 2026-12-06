"use client";

import { CTA_COPY, PHONE_NUMBER } from "@/constants";
import type { ILocaleProps } from "@/interfaces";
import { whatsappUrl } from "@/lib/whatsapp";
import { HEADER_COPY } from "../../header.data";
import useMobileDrawer from "./use-mobile-drawer";

/** Menu button and the panel it opens, for screens below the desktop breakpoint. */
export default function MobileDrawer({ locale }: ILocaleProps) {
  const { drawerRef, open, close } = useMobileDrawer();
  const copy = HEADER_COPY[locale];
  const cta = CTA_COPY[locale];

  return (
    <>
      <button
        type="button"
        className="nav-link border border-navy/20 text-sm lg:hidden"
        aria-haspopup="dialog"
        onClick={open}
      >
        {copy.menu}
      </button>

      {/* A click whose target is the dialog itself landed on the backdrop. */}
      <dialog
        ref={drawerRef}
        data-lenis-prevent
        className="drawer"
        aria-label={copy.menu}
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        <div className="flex h-full flex-col overflow-y-auto p-5">
          <button
            type="button"
            className="self-end rounded-lg border border-white/30 px-3 py-2 text-sm"
            onClick={close}
          >
            {copy.close}
          </button>
          <nav className="mt-4">
            {copy.links.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className="drawer-link"
                onClick={close}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="mt-auto grid gap-3 pt-6">
            <a
              className="btn btn-primary"
              href={whatsappUrl(cta.greeting)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {cta.whatsapp}
            </a>
            {PHONE_NUMBER ? (
              <a className="btn btn-ghost" href={`tel:${PHONE_NUMBER}`}>
                {cta.call}
              </a>
            ) : null}
          </div>
        </div>
      </dialog>
    </>
  );
}
