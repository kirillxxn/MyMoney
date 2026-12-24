import type { LucideIcon } from "lucide-react";
export type Categories = {
  title: string;
  icon: LucideIcon;
  id: number;
  type: "income" | "expense";
};
