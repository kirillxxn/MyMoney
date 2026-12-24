import type { Categories } from "../types/categories";
import {
  CreditCardPlus,
  Utensils,
  Bus,
  ShoppingBasket,
  BanknoteArrowUp,
  Shirt,
} from "lucide-react";
export const categoriesList: Categories[] = [
  {
    id: 1,
    title: "Зарплата",
    icon: CreditCardPlus,
    type: "income",
  },
  {
    id: 2,
    title: "Продукты",
    icon: ShoppingBasket,
    type: "expense",
  },

  {
    id: 3,
    title: "Транспорт",
    icon: Bus,
    type: "expense",
  },
  {
    id: 4,
    title: "Одежда",
    icon: Shirt,
    type: "expense",
  },
  {
    id: 5,
    title: "Фриланс",
    icon: BanknoteArrowUp,
    type: "income",
  },
  {
    id: 6,
    title: "Ресторан",
    icon: Utensils,
    type: "expense",
  },
];
