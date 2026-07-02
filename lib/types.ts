export interface Friend {
  id: string;
  name: string;
  type: "Captain" | "Bee" | "Golden Retriever" | "Fruit Fly";
  description: string;
  totalPlans: number;
  attended: number;
  cancelled: number;
  noShow: number;
  flakeRate: number; // 0–1
}

export interface TimelineEvent {
  date: string;
  headline: string;
  details: string;
}
