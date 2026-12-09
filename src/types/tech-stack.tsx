export type TechCategory =
  | "frontend"
  | "backend"
  | "database"
  | "ai-ml"
  | "data"
  | "tools";

export interface TechItem {
  id: string;
  name: string;
  category: TechCategory;
  icon: string;
}