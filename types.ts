export type Category = "Ərzaq" | "Nəqliyyat" | "Əyləncə";

export type Expense = {
  id: string;
  ad: string;
  mebleg: number;
  kateqoriya: Category;
};

export const CATEGORIES: Category[] = ["Ərzaq", "Nəqliyyat", "Əyləncə"];

export const CATEGORY_META: Record<Category, { icon: string; color: string }> = {
  "Ərzaq": { icon: "🛒", color: "#18A878" },
  "Nəqliyyat": { icon: "🚌", color: "#4B7BEC" },
  "Əyləncə": { icon: "🎬", color: "#F07855" },
};
