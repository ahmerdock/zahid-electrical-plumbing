import Image from "next/image";
import type { IServiceCard } from "./service-card.interface";

export default function ServiceCard({
  service,
  photo,
  href,
  askLabel,
}: IServiceCard) {
  return (
    <li data-rise>
      <a className="tile" href={href} target="_blank" rel="noopener noreferrer">
        <Image
          src={photo}
          alt=""
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <span className="tab">
          <strong>{service.name}</strong>
          <small>{service.detail}</small>
          <span className="sr-only">{askLabel}</span>
        </span>
      </a>
    </li>
  );
}
