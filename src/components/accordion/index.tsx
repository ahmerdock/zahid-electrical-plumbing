"use client";

import { useId, useState } from "react";
import type { IAccordionItem } from "./accordion.interface";

/** One panel open at a time. Height animates in CSS through a grid row going from 0fr to 1fr. */
export default function Accordion({ items }: { items: IAccordionItem[] }) {
  const id = useId();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div>
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.title} className="accordion" data-open={expanded}>
            <h4>
              <button
                type="button"
                id={`${id}-button-${index}`}
                aria-expanded={expanded}
                aria-controls={`${id}-panel-${index}`}
                onClick={() => setOpen(expanded ? null : index)}
              >
                {item.title}
                <span className="accordion-icon" aria-hidden="true" />
              </button>
            </h4>
            <div
              id={`${id}-panel-${index}`}
              role="region"
              aria-labelledby={`${id}-button-${index}`}
              className="accordion-panel"
            >
              <div>
                <p>{item.body}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
