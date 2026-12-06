import type { StaticImageData } from "next/image";
import type { IService } from "../../services.interface";

export interface IServiceCard {
  service: IService;
  photo: StaticImageData;
  /** WhatsApp link that asks about this service. */
  href: string;
  askLabel: string;
}
