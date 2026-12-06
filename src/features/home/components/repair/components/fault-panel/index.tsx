"use client";

import { useState } from "react";
import type { ILocaleProps } from "@/interfaces";
import { whatsappUrl } from "@/lib/whatsapp";
import { FAULT_PANEL_COPY } from "./fault-panel.data";

/** A distribution board where each breaker is a symptom; the choices become the WhatsApp message. */
export default function FaultPanel({ locale }: ILocaleProps) {
  const copy = FAULT_PANEL_COPY[locale];
  const [on, setOn] = useState<ReadonlySet<number>>(new Set());

  function toggle(index: number) {
    setOn((previous) => {
      const next = new Set(previous);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  const chosen = copy.circuits.filter((_, index) => on.has(index));
  const message = [
    copy.messageIntro,
    ...chosen.map((item) => `• ${item}`),
  ].join("\n");

  return (
    <div className="enclosure">
      <h2 className="font-display text-2xl font-extrabold">{copy.title}</h2>
      <p className="mt-1 text-sm text-white/75">{copy.hint}</p>

      <ul className="mt-4 overflow-hidden rounded-md bg-white">
        {copy.circuits.map((label, index) => (
          <li key={label} className="border-b border-navy/10 last:border-b-0">
            <button
              type="button"
              role="switch"
              aria-checked={on.has(index)}
              onClick={() => toggle(index)}
              className="circuit"
            >
              <span className="breaker" aria-hidden="true">
                <span className="breaker-lever" />
              </span>
              <span>{label}</span>
            </button>
          </li>
        ))}
      </ul>

      <p className="mt-3 text-sm text-white/75" aria-live="polite">
        {chosen.length ? `${copy.selected}: ${chosen.length}` : copy.none}
      </p>
      <a
        className="btn btn-primary mt-3 w-full"
        href={whatsappUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {copy.send}
      </a>
    </div>
  );
}
