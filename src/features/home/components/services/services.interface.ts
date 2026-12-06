export interface IService {
  name: string;
  detail: string;
}

export interface IServicesCopy {
  title: string;
  lead: string;
  unlisted: string;
  ask: string;
  askMessage: string;
  groups: { title: string; items: IService[] }[];
}
