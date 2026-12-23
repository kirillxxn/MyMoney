import styles from "./Sidebar.module.css";
import type { SidebarNavigation } from "../../types/sidebarNavigation";
import { House, TableOfContents, ChartPie, Tag } from "lucide-react";

const navigationItem: SidebarNavigation[] = [
  { id: 1, title: "Главная", icon: House, path: "/" },
  { id: 2, title: "Операции", icon: TableOfContents, path: "/operation" },
  { id: 3, title: "Аналитика", icon: ChartPie, path: "/analytic" },
  { id: 4, title: "Категории", icon: Tag, path: "/category" },
];
export const Sidebar = () => {
  return (
    <>
      <aside className={styles["sidebar"]}>
        <div className={styles["sidebar__container"]}>
          <h1 className={styles["sidebar__logo"]}>MyMoney</h1>
          <nav aria-label="Навигационная панель">
            <ul className={styles["sidebar__list"]}>
              {navigationItem.map((item) => {
                const Icon = item.icon;
                return (
                  <li className={styles["item_list"]} key={item.id}>
                    <Icon className={styles["icon"]} />
                    <a href={item.path}>{item.title}</a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
};
